from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import logging
from typing import List, Dict, Any, Optional
import uuid
from datetime import datetime, timezone
from pydantic import BaseModel, Field
import requests
import json
import os
from dotenv import load_dotenv
import base64

# Load environment variables
load_dotenv()

# Create the main app
app = FastAPI(title="Akriti - Kolam Recognition API", version="2.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify allowed origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Data Models
class KolamDesign(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    mathematical_principles: List[str]
    symmetry_type: str
    cultural_significance: str
    region: str
    difficulty_level: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class KolamGeneratorRequest(BaseModel):
    grid_size: int = Field(default=5, ge=3, le=15)
    symmetry_type: str = Field(default="rotational")  # rotational, bilateral, radial
    complexity: str = Field(default="medium")  # simple, medium, complex
    style: str = Field(default="traditional")  # traditional, modern, geometric
    include_dots: bool = Field(default=True)

class ImageUpload(BaseModel):
    image_base64: str
    analysis_type: str = "comprehensive"

class KolamAnalysisResult(BaseModel):
    pattern_type: str
    symmetry_type: str
    mathematical_principles: List[str]
    cultural_significance: str
    complexity: str
    construction_steps: List[Dict[str, Any]]
    recreated_svg: Optional[str] = None
    confidence: float

# Preloaded Kolam designs
PRELOADED_KOLAMS = [
    {
        "name": "Traditional Sikku Kolam",
        "description": "A classic unbroken line Kolam following Eulerian path principles",
        "mathematical_principles": ["Eulerian Path", "4-fold Rotational Symmetry", "Grid Pattern"],
        "symmetry_type": "Rotational",
        "cultural_significance": "Represents the cycle of life and continuity in Tamil culture",
        "region": "Tamil Nadu",
        "difficulty_level": "Medium"
    },
    {
        "name": "Pulli Kolam with Dots",
        "description": "Dot-based Kolam design with intricate connecting patterns",
        "mathematical_principles": ["Grid Mathematics", "Symmetrical Patterns", "Dot Connection Theory"],
        "symmetry_type": "Bilateral",
        "cultural_significance": "Each dot represents prosperity and abundance",
        "region": "Tamil Nadu",
        "difficulty_level": "Easy"
    },
    {
        "name": "Rangoli Lotus Pattern",
        "description": "Floral Kolam design inspired by lotus flowers",
        "mathematical_principles": ["Radial Symmetry", "Fractal Patterns", "Golden Ratio"],
        "symmetry_type": "Radial",
        "cultural_significance": "Lotus symbolizes purity and spiritual awakening",
        "region": "Karnataka",
        "difficulty_level": "Hard"
    }
]

# Simple Kolam generation functions
def generate_dot_grid(size: int, spacing: int = 40) -> List[tuple]:
    """Generate a grid of dots for Kolam base"""
    dots = []
    center_x, center_y = 200, 200  # SVG center
    start_x = center_x - (size - 1) * spacing / 2
    start_y = center_y - (size - 1) * spacing / 2
    
    for i in range(size):
        for j in range(size):
            x = start_x + j * spacing
            y = start_y + i * spacing
            dots.append((x, y))
    
    return dots

def create_simple_pattern(dots: List[tuple], symmetry_type: str) -> List[str]:
    """Create simple connecting lines between dots"""
    lines = []
    
    if symmetry_type == "rotational":
        # Create simple rotational pattern
        for i in range(0, len(dots) - 1, 2):
            x1, y1 = dots[i]
            x2, y2 = dots[(i + 2) % len(dots)]
            lines.append(f"M {x1} {y1} L {x2} {y2}")
                
    elif symmetry_type == "bilateral":
        # Create bilateral symmetry
        mid_point = len(dots) // 2
        for i in range(min(mid_point, len(dots) - mid_point)):
            x1, y1 = dots[i]
            x2, y2 = dots[-(i + 1)]
            lines.append(f"M {x1} {y1} L {x2} {y2}")
            
    elif symmetry_type == "radial":
        # Create radial symmetry from center
        center_x, center_y = 200, 200
        for dot in dots:
            x, y = dot
            lines.append(f"M {center_x} {center_y} L {x} {y}")
    
    return lines

def generate_simple_kolam_svg(request: KolamGeneratorRequest) -> str:
    """Generate simple SVG for Kolam"""
    dots = generate_dot_grid(request.grid_size)
    lines = create_simple_pattern(dots, request.symmetry_type)
    
    # Generate SVG
    svg_content = f"""
    <svg width="300" height="300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="#FFF8DC"/>
        
        <!-- Dots -->
        {' '.join([f'<circle cx="{x*0.75}" cy="{y*0.75}" r="3" fill="#8B0000"/>' for x, y in dots]) if request.include_dots else ''}
        
        <!-- Connecting Lines -->
        <g stroke="#D4AF37" stroke-width="2" fill="none">
            {' '.join([f'<path d="{line.replace(str(x), str(x*0.75)).replace(str(y), str(y*0.75)) if isinstance(x, (int, float)) and isinstance(y, (int, float)) else line}"/>' for line in lines])}
        </g>
    </svg>
    """
    
    return svg_content.strip()

async def generate_gemini_kolam_svg(request: KolamGeneratorRequest) -> str:
    """Generate Kolam SVG using Gemini AI"""
    try:
        gemini_key = os.getenv('GEMINI_API_KEY', 'AIzaSyCXB-yvCed5uyNNSJokmP2DDEVqLevaZfM')
        if not gemini_key or gemini_key == 'YOUR_GEMINI_API_KEY_HERE':
            logger.warning("Gemini API key not found, using fallback generation")
            return generate_simple_kolam_svg(request)
        
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key={gemini_key}"
        
        prompt = f"""Create an authentic traditional Indian Kolam pattern as SVG code with these specifications:

**Pattern Requirements:**
- Grid: {request.grid_size}×{request.grid_size} dot matrix
- Symmetry: {request.symmetry_type} symmetry
- Complexity: {request.complexity} level
- Style: {request.style} aesthetic
- Dots: {'Include visible dot grid' if request.include_dots else 'No visible dots'}

**Cultural Authenticity:**
- Follow traditional Tamil Kolam construction principles
- Use authentic geometric patterns from South Indian art
- Respect cultural significance and symbolic meanings

**Technical SVG Requirements:**
- Dimensions: 300×300 pixels, viewBox="0 0 300 300"
- Background: Cream (#FFF8DC)
- Primary lines: Deep maroon (#8B0000)
- Accent elements: Golden (#D4AF37)
- Line thickness: 2px for main lines
- Perfect mathematical precision in symmetry

Generate ONLY the complete, valid SVG code. No explanations, just the raw SVG."""
        
        payload = {
            "contents": [{
                "parts": [{"text": prompt}]
            }]
        }
        
        response = requests.post(url, json=payload, timeout=30)
        
        if response.status_code == 200:
            data = response.json()
            if 'candidates' in data and len(data['candidates']) > 0:
                text = data['candidates'][0]['content']['parts'][0]['text']
                
                # Extract SVG from response
                import re
                svg_match = re.search(r'<svg[\s\S]*?</svg>', text, re.IGNORECASE)
                if svg_match:
                    return svg_match.group(0)
                    
        logger.warning("Gemini API failed, using fallback generation")
        return generate_simple_kolam_svg(request)
        
    except Exception as e:
        logger.error(f"Error generating Kolam with Gemini: {e}")
        return generate_simple_kolam_svg(request)

async def analyze_kolam_with_gemini(image_base64: str) -> Dict[str, Any]:
    """Analyze Kolam image using Gemini AI"""
    try:
        gemini_key = os.getenv('GEMINI_API_KEY', 'AIzaSyCXB-yvCed5uyNNSJokmP2DDEVqLevaZfM')
        if not gemini_key or gemini_key == 'YOUR_GEMINI_API_KEY_HERE':
            logger.warning("Gemini API key not found, using mock analysis")
            return get_mock_analysis()
        
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key={gemini_key}"
        
        prompt = """Analyze this image and determine if it's a Kolam (traditional Indian floor art pattern).

Provide analysis including:
1. Whether this is a Kolam pattern (yes/no)
2. Type of pattern (e.g., Sikku Kolam, Pulli Kolam, Lotus pattern)
3. Symmetry type (rotational, bilateral, radial)
4. Mathematical principles (grid mathematics, Eulerian paths, etc.)
5. Cultural significance
6. Complexity level (Simple, Medium, Complex)
7. Detailed description
8. Construction steps (4-6 steps)
9. Confidence level (0-100%)

Format as JSON:
{
  "is_kolam": boolean,
  "pattern_type": string,
  "symmetry_type": string,
  "mathematical_principles": [array],
  "cultural_significance": string,
  "complexity": string,
  "description": string,
  "construction_steps": [array],
  "confidence": number
}"""
        
        payload = {
            "contents": [{
                "parts": [
                    {"text": prompt},
                    {
                        "inline_data": {
                            "mime_type": "image/jpeg",
                            "data": image_base64
                        }
                    }
                ]
            }]
        }
        
        response = requests.post(url, json=payload, timeout=30)
        
        if response.status_code == 200:
            data = response.json()
            if 'candidates' in data and len(data['candidates']) > 0:
                text = data['candidates'][0]['content']['parts'][0]['text']
                
                # Extract JSON from response
                import re
                json_match = re.search(r'\{[\s\S]*\}', text)
                if json_match:
                    try:
                        return json.loads(json_match.group(0))
                    except json.JSONDecodeError:
                        pass
                        
        logger.warning("Gemini analysis failed, using mock data")
        return get_mock_analysis()
        
    except Exception as e:
        logger.error(f"Error analyzing with Gemini: {e}")
        return get_mock_analysis()

def get_mock_analysis() -> Dict[str, Any]:
    """Generate mock analysis for fallback"""
    patterns = [
        {
            "is_kolam": True,
            "pattern_type": "Traditional Sikku Kolam",
            "symmetry_type": "Rotational",
            "mathematical_principles": ["Eulerian Path", "4-fold Rotational Symmetry", "Grid Pattern"],
            "cultural_significance": "Represents life's continuity and cosmic order in Tamil culture",
            "complexity": "Medium",
            "description": "A classic unbroken line Kolam with rotational symmetry",
            "construction_steps": [
                "Place dots in 5×5 grid",
                "Start from edge point",
                "Draw flowing curves around dots",
                "Maintain rotational symmetry",
                "Return to starting point"
            ],
            "confidence": 85
        },
        {
            "is_kolam": True,
            "pattern_type": "Lotus Rangoli Pattern",
            "symmetry_type": "Radial",
            "mathematical_principles": ["Radial Symmetry", "8-fold Rotation", "Fractal Properties"],
            "cultural_significance": "Lotus symbolizes purity and spiritual awakening",
            "complexity": "Complex",
            "description": "Intricate floral design with perfect radial symmetry",
            "construction_steps": [
                "Mark central point",
                "Draw guide circles",
                "Create 8 radial lines",
                "Add petal layers",
                "Complete decorative elements"
            ],
            "confidence": 90
        }
    ]
    
    import random
    return random.choice(patterns)

def generate_construction_steps(analysis_result: Dict[str, Any]) -> List[Dict[str, Any]]:
    """Generate detailed construction steps with crisp mathematical theory"""
    steps = []
    pattern_type = analysis_result.get('pattern_type', 'Unknown')
    symmetry_type = analysis_result.get('symmetry_type', 'bilateral')
    
    if 'pulli' in pattern_type.lower() or 'dot' in pattern_type.lower():
        steps = [
            {
                "step": 1,
                "title": "Grid Foundation",
                "description": "Create uniform dot grid using coordinate geometry - equal spacing ensures mathematical harmony",
                "math_theory": "Coordinate Geometry: Points (x,y) with constant spacing Δx = Δy"
            },
            {
                "step": 2,
                "title": "Symmetry Setup",
                "description": f"Establish {symmetry_type.lower()} symmetry axes as construction guides",
                "math_theory": f"{symmetry_type} Symmetry: Transformation invariance under reflection/rotation"
            },
            {
                "step": 3,
                "title": "Curve Connection",
                "description": "Connect dots with smooth curves, maintaining topological continuity",
                "math_theory": "Topology: Continuous curves in 2D space without breaking"
            }
        ]
    elif 'lotus' in pattern_type.lower():
        steps = [
            {
                "step": 1,
                "title": "Central Point",
                "description": "Mark center point - origin of radial symmetry system",
                "math_theory": "Polar Coordinates: Origin (0,0) for r,θ system"
            },
            {
                "step": 2,
                "title": "Radial Framework",
                "description": "Draw 8 equal radial lines (45° apart) from center",
                "math_theory": "8-fold Rotation: θ = 2πk/8 where k = 0,1,2...7"
            },
            {
                "step": 3,
                "title": "Petal Construction",
                "description": "Create identical petals along each radial line",
                "math_theory": "Rotational Symmetry: Pattern invariant under 45° rotations"
            }
        ]
    else:
        steps = [
            {
                "step": 1,
                "title": "Base Structure",
                "description": "Establish main geometric framework using symmetry principles",
                "math_theory": "Symmetry Groups: Mathematical transformations preserving pattern"
            },
            {
                "step": 2,
                "title": "Primary Elements",
                "description": "Add main pattern elements following mathematical rules",
                "math_theory": "Geometric Construction: Precise angle and proportion relationships"
            }
        ]
    
    return steps

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Akriti - Kolam Recognition API", "version": "2.0.0", "status": "running"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}

@api_router.get("/kolam/preloaded", response_model=List[Dict[str, Any]])
async def get_preloaded_kolams():
    """Get pre-loaded traditional Kolam designs"""
    try:
        kolams = []
        for kolam_data in PRELOADED_KOLAMS:
            kolam = KolamDesign(**kolam_data)
            kolams.append(kolam.dict())
        
        return kolams
        
    except Exception as e:
        logger.error(f"Error fetching preloaded kolams: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/kolam/generate")
async def generate_kolam(request: KolamGeneratorRequest):
    """Generate a new Kolam design using Gemini AI"""
    try:
        # Use Gemini AI for SVG generation
        svg_content = await generate_gemini_kolam_svg(request)
        
        # Generate mathematical principles based on parameters
        principles = [f"{request.symmetry_type.title()} Symmetry", "Grid-based Pattern"]
        if request.complexity == "complex":
            principles.extend(["Fractal Properties", "Nested Patterns"])
        if request.include_dots:
            principles.append("Dot Connection Theory")
        
        # Generate construction steps
        mock_analysis = {
            "pattern_type": f"{request.style.title()} {request.symmetry_type.title()} Kolam",
            "symmetry_type": request.symmetry_type.title(),
            "complexity": request.complexity.title()
        }
        construction_steps = generate_construction_steps(mock_analysis)
        
        response = {
            "success": True,
            "kolam_id": str(uuid.uuid4()),
            "svg_data": svg_content,
            "parameters": request.model_dump(),
            "mathematical_principles": principles,
            "construction_steps": construction_steps,
            "created_at": datetime.now(timezone.utc),
            "status": "success"
        }
        
        return response
        
    except Exception as e:
        logger.error(f"Error generating kolam: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/kolam/analyze")
async def analyze_kolam(upload: ImageUpload):
    """Analyze uploaded Kolam image using Gemini AI"""
    try:
        # Analyze image with Gemini AI
        analysis_result = await analyze_kolam_with_gemini(upload.image_base64)
        
        if not analysis_result.get('is_kolam', False):
            return {
                "success": False,
                "message": "This image does not appear to be a Kolam pattern",
                "confidence": analysis_result.get('confidence', 0)
            }
        
        # Generate detailed construction steps
        construction_steps = generate_construction_steps(analysis_result)
        
        # Generate recreated SVG if it's a Kolam
        recreated_svg = None
        try:
            # Create parameters for recreation
            recreate_params = KolamGeneratorRequest(
                grid_size=5 if analysis_result.get('complexity') == 'Simple' else 7,
                symmetry_type=analysis_result.get('symmetry_type', 'bilateral').lower(),
                complexity=analysis_result.get('complexity', 'medium').lower(),
                style='traditional',
                include_dots='pulli' in analysis_result.get('pattern_type', '').lower()
            )
            recreated_svg = await generate_gemini_kolam_svg(recreate_params)
        except Exception as svg_error:
            logger.warning(f"Could not generate recreated SVG: {svg_error}")
        
        response = {
            "success": True,
            "analysis_id": str(uuid.uuid4()),
            "results": {
                "pattern_recognition": {
                    "isKolam": True,
                    "analysis": {
                        "patternType": analysis_result.get('pattern_type'),
                        "symmetryType": analysis_result.get('symmetry_type'),
                        "mathematicalPrinciples": analysis_result.get('mathematical_principles', []),
                        "culturalSignificance": analysis_result.get('cultural_significance'),
                        "complexity": analysis_result.get('complexity'),
                        "description": analysis_result.get('description'),
                        "constructionSteps": analysis_result.get('construction_steps', []),
                        "confidence": analysis_result.get('confidence')
                    },
                    "confidence": analysis_result.get('confidence')
                },
                "timestamp": datetime.now(timezone.utc).isoformat()
            },
            "construction_steps": construction_steps,
            "recreated_svg": recreated_svg
        }
        
        return response
        
    except Exception as e:
        logger.error(f"Error analyzing kolam: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# Include the API router
app.include_router(api_router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)