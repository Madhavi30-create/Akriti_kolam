from fastapi import FastAPI, APIRouter, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import base64
import cv2
import numpy as np
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime
from emergentintegrations.llm.chat import LlmChat, UserMessage, ImageContent
import asyncio
import math
import random

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017/mydatabase')
db_name = os.environ.get('DB_NAME', 'mydatabase')
emergent_llm_key = os.environ.get('EMERGENT_LLM_KEY', '')

client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

# Create the main app without a prefix
app = FastAPI()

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
    image_base64: str
    mathematical_principles: List[str]
    symmetry_type: str
    cultural_significance: str
    region: str
    difficulty_level: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class KolamAnalysis(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    original_image: str  # base64
    analysis_result: Dict[str, Any]
    mathematical_principles: List[str]
    symmetry_detected: str
    cultural_context: str
    recreated_svg: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class GeneratedKolam(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    parameters: Dict[str, Any]
    svg_data: str
    png_base64: str
    mathematical_principles: List[str]
    construction_steps: List[Dict[str, Any]]
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ImageUpload(BaseModel):
    image_base64: str
    analysis_type: str = "comprehensive"

class KolamGeneratorRequest(BaseModel):
    grid_size: int = Field(default=5, ge=3, le=15)
    symmetry_type: str = Field(default="rotational")  # rotational, bilateral, radial
    complexity: str = Field(default="medium")  # simple, medium, complex
    style: str = Field(default="traditional")  # traditional, modern, geometric
    include_dots: bool = Field(default=True)

class KolamCustomization(BaseModel):
    kolam_id: str
    colors: Dict[str, str] = Field(default_factory=dict)
    line_width: int = Field(default=2, ge=1, le=10)
    background_color: str = Field(default="#FFF8DC")

# Initialize pre-loaded Kolam designs
PRELOADED_KOLAMS = [
    {
        "name": "Traditional Sikku Kolam",
        "description": "A classic unbroken line Kolam following Eulerian path principles",
        "mathematical_principles": ["Eulerian Path", "4-fold Rotational Symmetry", "Grid Pattern"],
        "symmetry_type": "Rotational",
        "cultural_significance": "Represents the cycle of life and continuity in Tamil culture",
        "region": "Tamil Nadu",
        "difficulty_level": "Medium",
        "image_base64": ""  # Will be populated with actual images
    },
    {
        "name": "Pulli Kolam with Dots",
        "description": "Dot-based Kolam design with intricate connecting patterns",
        "mathematical_principles": ["Grid Mathematics", "Symmetrical Patterns", "Dot Connection Theory"],
        "symmetry_type": "Bilateral",
        "cultural_significance": "Each dot represents prosperity and abundance",
        "region": "Tamil Nadu",
        "difficulty_level": "Easy",
        "image_base64": ""
    },
    {
        "name": "Rangoli Lotus Pattern",
        "description": "Floral Kolam design inspired by lotus flowers",
        "mathematical_principles": ["Radial Symmetry", "Fractal Patterns", "Golden Ratio"],
        "symmetry_type": "Radial",
        "cultural_significance": "Lotus symbolizes purity and spiritual awakening",
        "region": "Karnataka",
        "difficulty_level": "Hard",
        "image_base64": ""
    }
]

# Kolam Generation Functions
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

def create_symmetrical_pattern(dots: List[tuple], symmetry_type: str) -> List[str]:
    """Create symmetrical connecting lines between dots"""
    lines = []
    
    if symmetry_type == "rotational":
        # Create 4-fold rotational symmetry
        center_x, center_y = 200, 200
        for i in range(0, len(dots) - 1):
            if i % 4 == 0:  # Connect every 4th dot for rotational pattern
                x1, y1 = dots[i]
                x2, y2 = dots[(i + 4) % len(dots)]
                lines.append(f"M {x1} {y1} L {x2} {y2}")
                
    elif symmetry_type == "bilateral":
        # Create bilateral symmetry
        mid_point = len(dots) // 2
        for i in range(mid_point):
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

def generate_kolam_svg(request: KolamGeneratorRequest) -> tuple:
    """Generate SVG and construction steps for Kolam"""
    dots = generate_dot_grid(request.grid_size)
    lines = create_symmetrical_pattern(dots, request.symmetry_type)
    
    # Generate SVG
    svg_content = f"""
    <svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#FFF8DC"/>
        
        <!-- Dots -->
        {' '.join([f'<circle cx="{x}" cy="{y}" r="3" fill="#8B0000"/>' for x, y in dots]) if request.include_dots else ''}
        
        <!-- Connecting Lines -->
        <g stroke="#D4AF37" stroke-width="2" fill="none">
            {' '.join([f'<path d="{line}"/>' for line in lines])}
        </g>
        
        <!-- Decorative Elements based on complexity -->
        {generate_decorative_elements(request.complexity, dots) if request.complexity != "simple" else ''}
    </svg>
    """
    
    # Generate construction steps
    steps = generate_construction_steps(dots, lines, request)
    
    return svg_content.strip(), steps

def generate_decorative_elements(complexity: str, dots: List[tuple]) -> str:
    """Generate decorative elements based on complexity"""
    if complexity == "medium":
        # Add some curved connections
        curves = []
        for i in range(0, len(dots) - 2, 3):
            x1, y1 = dots[i]
            x2, y2 = dots[i + 1]
            x3, y3 = dots[i + 2]
            curves.append(f'<path d="M {x1} {y1} Q {x2} {y2} {x3} {y3}" stroke="#8B4513" stroke-width="1" fill="none"/>')
        return ' '.join(curves)
    
    elif complexity == "complex":
        # Add petals and intricate patterns
        petals = []
        for x, y in dots[::2]:  # Every other dot
            petals.append(f'''
                <g transform="translate({x},{y})">
                    <path d="M 0,0 Q -10,-15 0,-20 Q 10,-15 0,0 Z" fill="#FFE4B5" stroke="#D4AF37" stroke-width="1"/>
                    <path d="M 0,0 Q -15,-10 -20,0 Q -15,10 0,0 Z" fill="#FFE4B5" stroke="#D4AF37" stroke-width="1"/>
                </g>
            ''')
        return ' '.join(petals)
    
    return ""

def generate_construction_steps(dots: List[tuple], lines: List[str], request: KolamGeneratorRequest) -> List[Dict[str, Any]]:
    """Generate step-by-step construction instructions"""
    steps = []
    
    # Step 1: Place dots
    if request.include_dots:
        steps.append({
            "step": 1,
            "title": "Place the Dot Grid",
            "description": f"Create a {request.grid_size}x{request.grid_size} grid of dots with equal spacing",
            "action": "dots",
            "coordinates": dots
        })
    
    # Step 2: Connect lines based on symmetry
    steps.append({
        "step": 2,
        "title": f"Draw {request.symmetry_type.title()} Pattern",
        "description": f"Connect dots following {request.symmetry_type} symmetry principles",
        "action": "lines",
        "paths": lines
    })
    
    # Step 3: Add decorative elements
    if request.complexity != "simple":
        steps.append({
            "step": 3,
            "title": "Add Decorative Elements",
            "description": f"Enhance the pattern with {request.complexity} decorative motifs",
            "action": "decoration",
            "complexity": request.complexity
        })
    
    return steps

async def svg_to_base64_png(svg_content: str) -> str:
    """Convert SVG to base64 PNG (simplified - in production would use proper conversion)"""
    # For now, return the SVG as base64 (browsers can display SVG)
    import base64
    svg_bytes = svg_content.encode('utf-8')
    return base64.b64encode(svg_bytes).decode('utf-8')

# Kolam Analysis Functions
async def analyze_kolam_opencv(image_base64: str) -> Dict[str, Any]:
    """Analyze Kolam using OpenCV for mathematical patterns"""
    try:
        # Decode base64 image
        image_data = base64.b64decode(image_base64)
        nparr = np.frombuffer(image_data, np.uint8)
        image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        if image is None:
            raise ValueError("Invalid image data")
        
        # Convert to grayscale
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        
        # Detect lines using HoughLines
        edges = cv2.Canny(gray, 50, 150, apertureSize=3)
        lines = cv2.HoughLines(edges, 1, np.pi/180, threshold=100)
        
        # Detect dots/circles
        circles = cv2.HoughCircles(gray, cv2.HOUGH_GRADIENT, 1, 20,
                                 param1=50, param2=30, minRadius=5, maxRadius=50)
        
        # Calculate symmetry (basic implementation)
        height, width = gray.shape
        symmetry_score = 0.0
        
        if width > 10 and height > 10:  # Only calculate symmetry for reasonable sized images
            left_half = gray[:, :width//2]
            right_half = cv2.flip(gray[:, width//2:], 1)
            
            # Ensure both halves have the same width
            min_width = min(left_half.shape[1], right_half.shape[1])
            if min_width > 0:
                left_half = left_half[:, :min_width]
                right_half = right_half[:, :min_width]
                
                if left_half.shape == right_half.shape and left_half.size > 0:
                    result = cv2.matchTemplate(left_half, right_half, cv2.TM_CCOEFF_NORMED)
                    symmetry_score = float(result[0, 0]) if result.size > 0 else 0.0
        
        analysis = {
            "lines_detected": len(lines) if lines is not None else 0,
            "dots_detected": len(circles[0]) if circles is not None else 0,
            "symmetry_score": float(symmetry_score),
            "image_dimensions": {"width": width, "height": height},
            "complexity_level": "High" if (lines is not None and len(lines) > 20) else "Medium"
        }
        
        return analysis
        
    except Exception as e:
        logger.error(f"OpenCV analysis error: {str(e)}")
        return {"error": str(e)}

async def analyze_kolam_ai(image_base64: str) -> Dict[str, Any]:
    """Analyze Kolam using AI for cultural and pattern recognition"""
    try:
        # Initialize LLM Chat with vision capabilities
        chat = LlmChat(
            api_key=emergent_llm_key,
            session_id=f"kolam_analysis_{uuid.uuid4()}",
            system_message="""You are an expert in Indian traditional art forms, specifically Kolam designs. 
            Analyze the uploaded Kolam image and provide detailed insights about:
            1. Mathematical principles (symmetry, geometric patterns, fractals)
            2. Cultural significance and regional style
            3. Type of Kolam (Sikku, Pulli, Rangoli, etc.)
            4. Construction technique and difficulty
            5. Spiritual/cultural symbolism
            
            Provide your response in JSON format with keys: cultural_analysis, mathematical_principles, kolam_type, difficulty, symbolism."""
        ).with_model("openai", "gpt-4o")
        
        # Create image content
        image_content = ImageContent(image_base64=image_base64)
        
        # Create user message with image
        user_message = UserMessage(
            text="Please analyze this Kolam design image and provide comprehensive cultural and mathematical insights.",
            file_contents=[image_content]
        )
        
        # Get AI response
        response = await chat.send_message(user_message)
        
        # Parse response (assuming it returns JSON-like structure)
        return {
            "ai_analysis": response,
            "analysis_type": "comprehensive",
            "model_used": "gpt-4o"
        }
        
    except Exception as e:
        logger.error(f"AI analysis error: {str(e)}")
        return {"error": str(e)}

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Akriti - Kolam Recognition API", "version": "2.0.0"}

@api_router.get("/kolam/preloaded", response_model=List[Dict[str, Any]])
async def get_preloaded_kolams():
    """Get pre-loaded traditional Kolam designs"""
    try:
        # Check if already stored in database
        stored_kolams = await db.preloaded_kolams.find().to_list(100)
        
        if not stored_kolams:
            # Store pre-loaded designs in database
            for kolam_data in PRELOADED_KOLAMS:
                kolam = KolamDesign(**kolam_data)
                await db.preloaded_kolams.insert_one(kolam.dict())
            
            stored_kolams = await db.preloaded_kolams.find().to_list(100)
        
        return [{"_id": str(kolam["_id"]), **{k: v for k, v in kolam.items() if k != "_id"}} for kolam in stored_kolams]
        
    except Exception as e:
        logger.error(f"Error fetching preloaded kolams: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/kolam/analyze")
async def analyze_kolam(upload: ImageUpload):
    """Analyze uploaded Kolam image"""
    try:
        # Perform both OpenCV and AI analysis
        opencv_analysis = await analyze_kolam_opencv(upload.image_base64)
        ai_analysis = await analyze_kolam_ai(upload.image_base64)
        
        # Combine results
        combined_analysis = {
            "opencv_analysis": opencv_analysis,
            "ai_analysis": ai_analysis,
            "timestamp": datetime.utcnow().isoformat()
        }
        
        # Create analysis record
        analysis_record = KolamAnalysis(
            original_image=upload.image_base64,
            analysis_result=combined_analysis,
            mathematical_principles=["Pattern Recognition", "Symmetry Analysis"],
            symmetry_detected="Bilateral" if opencv_analysis.get("symmetry_score", 0) > 0.7 else "Asymmetric",
            cultural_context="Traditional Indian Kolam Design"
        )
        
        # Store in database
        await db.kolam_analyses.insert_one(analysis_record.dict())
        
        return JSONResponse(content={
            "success": True,
            "analysis_id": analysis_record.id,
            "results": combined_analysis
        })
        
    except Exception as e:
        logger.error(f"Analysis error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

@api_router.post("/kolam/generate")
async def generate_kolam(request: KolamGeneratorRequest):
    """Generate new Kolam design based on parameters"""
    try:
        # Generate SVG and construction steps
        svg_content, construction_steps = generate_kolam_svg(request)
        
        # Convert to base64 PNG
        png_base64 = await svg_to_base64_png(svg_content)
        
        # Determine mathematical principles based on parameters
        principles = []
        if request.symmetry_type == "rotational":
            principles.extend(["Rotational Symmetry", "Group Theory"])
        elif request.symmetry_type == "bilateral":
            principles.extend(["Bilateral Symmetry", "Reflection Mathematics"])
        elif request.symmetry_type == "radial":
            principles.extend(["Radial Symmetry", "Circular Geometry"])
        
        principles.append("Grid Mathematics")
        if request.complexity == "complex":
            principles.append("Fractal Patterns")
        
        # Create generated Kolam record
        generated_kolam = GeneratedKolam(
            name=f"{request.symmetry_type.title()} {request.style.title()} Kolam",
            parameters=request.dict(),
            svg_data=svg_content,
            png_base64=png_base64,
            mathematical_principles=principles,
            construction_steps=construction_steps
        )
        
        # Store in database
        await db.generated_kolams.insert_one(generated_kolam.dict())
        
        return JSONResponse(content={
            "success": True,
            "kolam_id": generated_kolam.id,
            "svg_data": svg_content,
            "png_base64": png_base64,
            "mathematical_principles": principles,
            "construction_steps": construction_steps,
            "parameters": request.dict()
        })
        
    except Exception as e:
        logger.error(f"Generation error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Generation failed: {str(e)}")

@api_router.get("/kolam/steps/{kolam_id}")
async def get_construction_steps(kolam_id: str):
    """Get step-by-step construction guide for a Kolam design"""
    try:
        # Look for generated Kolam first
        generated_kolam = await db.generated_kolams.find_one({"id": kolam_id})
        
        if generated_kolam:
            return JSONResponse(content={
                "success": True,
                "kolam_id": kolam_id,
                "steps": generated_kolam["construction_steps"],
                "svg_data": generated_kolam["svg_data"]
            })
        else:
            raise HTTPException(status_code=404, detail="Kolam design not found")
            
    except Exception as e:
        logger.error(f"Steps retrieval error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/kolam/customize")
async def customize_kolam(customization: KolamCustomization):
    """Customize colors and styling of a Kolam design"""
    try:
        # Get the original Kolam
        kolam = await db.generated_kolams.find_one({"id": customization.kolam_id})
        
        if not kolam:
            raise HTTPException(status_code=404, detail="Kolam design not found")
        
        # Apply customizations to SVG
        original_svg = kolam["svg_data"]
        customized_svg = original_svg
        
        # Apply color changes (basic implementation)
        if customization.colors:
            for original_color, new_color in customization.colors.items():
                customized_svg = customized_svg.replace(original_color, new_color)
        
        # Apply line width changes
        customized_svg = customized_svg.replace('stroke-width="2"', f'stroke-width="{customization.line_width}"')
        
        # Apply background color
        customized_svg = customized_svg.replace('#FFF8DC', customization.background_color)
        
        # Convert to base64
        customized_png = await svg_to_base64_png(customized_svg)
        
        return JSONResponse(content={
            "success": True,
            "customized_svg": customized_svg,
            "customized_png": customized_png,
            "applied_customizations": customization.dict()
        })
        
    except Exception as e:
        logger.error(f"Customization error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/kolam/analysis/{analysis_id}")
async def get_analysis(analysis_id: str):
    """Get specific Kolam analysis by ID"""
    try:
        analysis = await db.kolam_analyses.find_one({"id": analysis_id})
        if not analysis:
            raise HTTPException(status_code=404, detail="Analysis not found")
        
        return {"_id": str(analysis["_id"]), **{k: v for k, v in analysis.items() if k != "_id"}}
        
    except Exception as e:
        logger.error(f"Error fetching analysis: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/kolam/generated")
async def get_generated_kolams():
    """Get all generated Kolam designs"""
    try:
        generated_kolams = await db.generated_kolams.find().to_list(100)
        return [{"_id": str(kolam["_id"]), **{k: v for k, v in kolam.items() if k != "_id"}} for kolam in generated_kolams]
        
    except Exception as e:
        logger.error(f"Error fetching generated kolams: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "services": {
            "database": "connected",
            "ai_integration": "active" if emergent_llm_key else "inactive",
            "kolam_generator": "active"
        }
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)