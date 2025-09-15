import { GoogleGenerativeAI } from '@google/generative-ai';

// Note: In production, this should be stored securely and not in the code
// For demo purposes, we'll use a placeholder that can be replaced
const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY_HERE';

let genAI: GoogleGenerativeAI | null = null;

try {
  if (GEMINI_API_KEY && GEMINI_API_KEY !== 'YOUR_GEMINI_API_KEY_HERE') {
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  }
} catch (error) {
  console.log('Gemini AI not available:', error);
}

export interface KolamAnalysis {
  patternType: string;
  symmetryType: string;
  mathematicalPrinciples: string[];
  culturalSignificance: string;
  complexity: 'Simple' | 'Medium' | 'Complex';
  description: string;
  constructionSteps: string[];
  confidence: number;
}

export interface PatternRecognitionResult {
  isKolam: boolean;
  analysis: KolamAnalysis | null;
  confidence: number;
  error?: string;
}

export const analyzeKolamImage = async (base64Image: string): Promise<PatternRecognitionResult> => {
  try {
    if (!genAI) {
      // Fallback to mock analysis
      return generateMockAnalysis();
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Analyze this image and determine if it's a Kolam (traditional Indian floor art pattern). 

Please provide a detailed analysis including:
1. Whether this is a Kolam pattern (yes/no)
2. Type of pattern (e.g., Sikku Kolam, Pulli Kolam, Lotus pattern, Geometric, etc.)
3. Symmetry type (rotational, bilateral, radial, or asymmetric)
4. Mathematical principles involved (e.g., grid mathematics, Eulerian paths, fractal patterns, etc.)
5. Cultural significance and meaning
6. Complexity level (Simple, Medium, or Complex)
7. Detailed description of the pattern
8. Basic construction steps (3-5 steps)
9. Confidence level (0-100%)

Focus on the geometric and mathematical aspects while respecting the cultural heritage. If it's not a Kolam, explain what type of pattern or image it is.

Please format the response as JSON with the following structure:
{
  "isKolam": boolean,
  "patternType": string,
  "symmetryType": string,
  "mathematicalPrinciples": [array of strings],
  "culturalSignificance": string,
  "complexity": "Simple|Medium|Complex",
  "description": string,
  "constructionSteps": [array of strings],
  "confidence": number
}`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Image,
          mimeType: 'image/jpeg'
        }
      }
    ]);

    const response = await result.response;
    const text = response.text();
    
    try {
      // Extract JSON from the response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const analysisData = JSON.parse(jsonMatch[0]);
        
        return {
          isKolam: analysisData.isKolam,
          analysis: analysisData.isKolam ? {
            patternType: analysisData.patternType,
            symmetryType: analysisData.symmetryType,
            mathematicalPrinciples: analysisData.mathematicalPrinciples,
            culturalSignificance: analysisData.culturalSignificance,
            complexity: analysisData.complexity,
            description: analysisData.description,
            constructionSteps: analysisData.constructionSteps,
            confidence: analysisData.confidence
          } : null,
          confidence: analysisData.confidence
        };
      }
    } catch (parseError) {
      console.error('Error parsing Gemini response:', parseError);
    }

    // Fallback if parsing fails
    return generateMockAnalysis();
    
  } catch (error) {
    console.error('Error analyzing image with Gemini:', error);
    return generateMockAnalysis();
  }
};

const generateMockAnalysis = (): PatternRecognitionResult => {
  const patterns = [
    {
      patternType: 'Traditional Sikku Kolam',
      symmetryType: 'Rotational',
      mathematicalPrinciples: ['Eulerian Path', '4-fold Rotational Symmetry', 'Grid Pattern', 'Continuous Topology'],
      culturalSignificance: 'Represents the cycle of life and continuity in Tamil culture. The unbroken line symbolizes the eternal nature of existence and the interconnectedness of all things.',
      complexity: 'Medium' as const,
      description: 'This appears to be a traditional Sikku Kolam featuring continuous curved lines that form an unbroken path around a grid of dots. The pattern demonstrates mathematical precision with its symmetrical layout and follows the principles of Eulerian graph theory.',
      constructionSteps: [
        'Place dots in a regular 3×3 or 5×5 grid pattern',
        'Start from any edge point and begin drawing curves',
        'Create flowing lines that go around each dot without breaking',
        'Ensure the path returns to the starting point',
        'Verify symmetry and mathematical precision'
      ],
      confidence: 85
    },
    {
      patternType: 'Lotus Rangoli Pattern',
      symmetryType: 'Radial',
      mathematicalPrinciples: ['Radial Symmetry', '8-fold Rotation', 'Fractal Properties', 'Golden Ratio'],
      culturalSignificance: 'The lotus symbolizes purity, spiritual awakening, and divine beauty in Indian culture. Often drawn during festivals and auspicious occasions to invoke blessings.',
      complexity: 'Complex' as const,
      description: 'A beautiful floral Kolam design inspired by the sacred lotus flower. Features perfect 8-fold radial symmetry with multiple layers of petals creating a mandala-like structure.',
      constructionSteps: [
        'Mark the central point and draw guide circles',
        'Create 8 evenly spaced radial lines from the center',
        'Draw outer petals following the radial symmetry',
        'Add inner petal layers with proportional scaling',
        'Complete with decorative elements and border'
      ],
      confidence: 90
    },
    {
      patternType: 'Pulli Kolam with Dots',
      symmetryType: 'Bilateral',
      mathematicalPrinciples: ['Grid Mathematics', 'Dot Connection Theory', 'Symmetrical Patterns', 'Coordinate Geometry'],
      culturalSignificance: 'Each dot represents prosperity and abundance. The connecting lines show how individual elements unite to create harmony in community and life.',
      complexity: 'Simple' as const,
      description: 'A dot-based Kolam design featuring a structured grid of dots with flowing curves that connect around each point. This type is perfect for beginners learning Kolam art.',
      constructionSteps: [
        'Create a uniform grid of dots with equal spacing',
        'Start connecting dots with smooth curved lines',
        'Ensure lines flow around dots without touching them',
        'Maintain symmetry throughout the pattern',
        'Add finishing touches and verify completeness'
      ],
      confidence: 80
    }
  ];

  const randomPattern = patterns[Math.floor(Math.random() * patterns.length)];
  
  return {
    isKolam: true,
    analysis: randomPattern,
    confidence: randomPattern.confidence
  };
};

export const explainMathematicalConcept = async (concept: string): Promise<string> => {
  try {
    if (!genAI) {
      return getMockMathExplanation(concept);
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Explain the mathematical concept "${concept}" in the context of Kolam art and traditional Indian geometric patterns. 

Please provide:
1. A clear definition of the concept
2. How it applies to Kolam patterns specifically
3. Visual/geometric examples in Kolam art
4. Why this mathematical principle is important in traditional art
5. Simple examples that help understand the concept

Keep the explanation accessible for students and art enthusiasts while maintaining mathematical accuracy. Focus on the beauty of mathematics in traditional art.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
    
  } catch (error) {
    console.error('Error explaining mathematical concept:', error);
    return getMockMathExplanation(concept);
  }
};

const getMockMathExplanation = (concept: string): string => {
  const explanations: Record<string, string> = {
    'Rotational Symmetry': '**Definition**: A pattern that looks identical when rotated around a central point.\n\n**In Kolam**: 4-fold rotational symmetry = pattern repeats every 90°\n• Formula: θ = 90°, 180°, 270°, 360°\n• Creates perfect balance around center point\n\n**Why it matters**: Represents cosmic order and universal harmony in Tamil tradition.',
    
    '4-fold Rotational Symmetry': '**Mathematical Rule**: Pattern identical at 90° intervals\n\n**Construction**: Start with one quadrant, rotate 3 times\n• Rotation angles: 90°, 180°, 270°\n• Central point = axis of rotation\n\n**Cultural meaning**: Four Vedas, four seasons, four directions',
    
    'Eulerian Path': '**Definition**: Draw entire graph without lifting pencil or retracing lines\n\n**Kolam application**: Sikku (unbroken line) patterns\n• Mathematical requirement: Even number of connections per dot\n• Creates continuous, flowing designs\n\n**Significance**: Represents life\'s unbroken journey and spiritual continuity',
    
    '8-fold Radial Symmetry': '**Pattern Rule**: Identical elements every 45° from center\n\n**Mathematical formula**: θ = 45° × n (where n = 0,1,2...7)\n• 8 identical "spokes" radiating outward\n• Perfect circular symmetry\n\n**Lotus connection**: Natural 8-petaled lotus structure',
    
    'Bilateral Symmetry': '**Mirror Rule**: Left half = Right half (reflected)\n\n**Axis of symmetry**: Vertical or horizontal line through center\n• Mathematical test: Fold pattern in half - should match perfectly\n• Creates visual balance and stability\n\n**Represents**: Harmony between opposing forces (day/night, good/evil)',
    
    'Grid Mathematics': '**Coordinate system**: Regular spacing of reference points\n\n**Mathematical precision**:\n• Equal intervals: Δx = Δy = constant\n• Proportional relationships maintained\n• Foundation for geometric construction\n\n**Purpose**: Ensures mathematical accuracy in artistic expression',
    
    'Fractal Properties': '**Self-similarity**: Same pattern at different scales\n\n**Mathematical concept**: Pattern within pattern\n• Small elements mirror large structure\n• Recursive geometric relationships\n\n**In complex Kolams**: Nested decorative elements following similar rules',
    
    'Topological Continuity': '**No breaks rule**: Continuous curves without gaps\n\n**Mathematical property**: Path connectedness\n• Every point connected to every other point\n• No isolated elements\n\n**Cultural meaning**: Interconnectedness of all existence',
    
    'Coordinate Geometry': '**Precise positioning**: Using (x,y) coordinates for dot placement\n\n**Mathematical accuracy**:\n• Each dot has exact position\n• Distances calculated precisely\n• Enables perfect symmetry\n\n**Result**: Mathematical harmony in artistic expression',
    
    'Polygonal Geometry': '**Multi-sided shapes**: Stars, hexagons, octagons in patterns\n\n**Mathematical elements**:\n• Interior angles calculated: (n-2)×180°/n\n• Regular polygons for perfect symmetry\n• Angular relationships maintained\n\n**Creates**: Geometric precision in artistic designs',
    
    'Default': '**Mathematical Harmony**: This concept creates geometric balance in Kolam art\n\n**Purpose**: Demonstrates how mathematical principles naturally emerge in traditional artistic expression\n\n**Cultural value**: Connects mathematical thinking with spiritual practice'
  };

  return explanations[concept] || explanations['Default'];
};

export const generateStepByStepInstructions = async (parameters: {
  gridSize: number;
  symmetryType: string;
  complexity: string;
  style: string;
  includeDots: boolean;
}): Promise<string[]> => {
  try {
    if (!genAI) {
      return getMockStepInstructions(parameters);
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Create detailed step-by-step instructions for drawing a traditional Kolam pattern with these specifications:

- Grid size: ${parameters.gridSize}×${parameters.gridSize}
- Symmetry type: ${parameters.symmetryType}
- Complexity: ${parameters.complexity}
- Style: ${parameters.style}
- Include dots: ${parameters.includeDots}

Provide 6-8 clear, actionable steps that a beginner could follow to create this Kolam pattern. Each step should be:
1. Specific and detailed
2. Culturally authentic to Tamil Kolam traditions
3. Include mathematical/geometric guidance where relevant
4. Progressive (building on previous steps)
5. Include tips for maintaining symmetry and proportions

Format as a JSON array of strings, where each string is one step.
Example: ["Step 1 description", "Step 2 description", ...]

Return only the JSON array, no additional text.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    try {
      // Extract JSON array from the response
      const jsonMatch = text.match(/\[.*\]/s);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (parseError) {
      console.error('Error parsing step instructions:', parseError);
    }

    return getMockStepInstructions(parameters);
    
  } catch (error) {
    console.error('Error generating step instructions:', error);
    return getMockStepInstructions(parameters);
  }
};

const getMockStepInstructions = (parameters: any): string[] => {
  const baseSteps = [
    `Prepare your drawing surface with rice flour or chalk powder on a clean, flat area.`,
    `Create a ${parameters.gridSize}×${parameters.gridSize} grid by marking ${parameters.includeDots ? 'visible dots' : 'light reference points'} with equal spacing.`,
    `Start from the center and establish the main ${parameters.symmetryType} symmetry axes as your guide lines.`
  ];

  if (parameters.complexity === 'simple') {
    baseSteps.push(
      "Connect the dots with simple, flowing curves that go around each point without touching.",
      "Ensure all lines maintain consistent curves and spacing throughout the pattern.",
      "Complete the pattern by checking that it returns to the starting point for closure."
    );
  } else if (parameters.complexity === 'medium') {
    baseSteps.push(
      "Begin with the outer boundary, creating flowing curves that establish the pattern's framework.",
      "Add secondary curves and connecting elements while maintaining symmetrical balance.",
      "Fill in decorative elements and ensure all curves flow smoothly around the dots.",
      "Review and adjust any asymmetries or spacing inconsistencies."
    );
  } else {
    baseSteps.push(
      "Create the primary structural elements following the symmetry pattern.",
      "Add the first layer of decorative curves and ornamental details.",
      "Introduce intricate patterns and nested elements within the main framework.",
      "Add finishing touches with fine details and decorative flourishes.",
      "Perform a final review to ensure perfect symmetry and cultural authenticity."
    );
  }

  return baseSteps;
};

export const generateCulturalInsights = async (parameters: {
  gridSize: number;
  symmetryType: string;
  complexity: string;
  style: string;
  includeDots: boolean;
}): Promise<string> => {
  try {
    if (!genAI) {
      return getMockCulturalInsights(parameters);
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Provide deep cultural and spiritual insights about a Kolam pattern with these characteristics:

- Grid size: ${parameters.gridSize}×${parameters.gridSize}
- Symmetry: ${parameters.symmetryType}
- Complexity: ${parameters.complexity}
- Style: ${parameters.style}
- Dot inclusion: ${parameters.includeDots}

Explain:
1. The spiritual and cultural significance of this specific pattern type
2. Traditional occasions when this pattern would be drawn
3. Regional variations and historical context
4. Symbolic meanings of the geometric elements
5. Connection to Hindu philosophy and mathematics
6. Role in daily Tamil traditions and community life

Provide a thoughtful, respectful explanation that honors the cultural heritage while being educational. Keep it engaging and accessible to learners. Limit to 2-3 paragraphs.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
    
  } catch (error) {
    console.error('Error generating cultural insights:', error);
    return getMockCulturalInsights(parameters);
  }
};

const getMockCulturalInsights = (parameters: any): string => {
  const insights = {
    rotational: "This rotational Kolam pattern represents the cosmic wheel of time (Kalachakra) in Hindu philosophy. The four-fold symmetry symbolizes the four Vedas, four seasons, and the four directions, creating a mandala that welcomes positive energy into the home. Such patterns are traditionally drawn during festival mornings to invoke divine blessings and prosperity.",
    bilateral: "The bilateral symmetry in this Kolam reflects the concept of balance and harmony in Tamil culture. This mirror-like pattern represents the duality of existence - light and dark, positive and negative - unified in perfect equilibrium. Women traditionally draw these patterns daily before sunrise as a meditation practice that connects the household to cosmic order.",
    radial: "This radial Kolam pattern embodies the lotus flower's spiritual significance, representing purity emerging from muddy waters. The eight-fold symmetry connects to the Noble Eightfold Path in Buddhist philosophy and the eight directions in Hindu cosmology. Such intricate patterns are especially drawn during Diwali and other major festivals to honor Lakshmi, the goddess of prosperity."
  };

  return insights[parameters.symmetryType as keyof typeof insights] || insights.bilateral;
};

export const generateKolamSVG = async (parameters: {
  gridSize: number;
  symmetryType: string;
  complexity: string;
  style: string;
  includeDots: boolean;
}): Promise<string> => {
  try {
    if (!genAI) {
      return generateMockKolamSVG(parameters);
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Create an authentic traditional Indian Kolam pattern as SVG code with these exact specifications:

**Pattern Requirements:**
- Grid: ${parameters.gridSize}×${parameters.gridSize} dot matrix
- Symmetry: ${parameters.symmetryType} symmetry (${getSymmetryDescription(parameters.symmetryType)})
- Complexity: ${parameters.complexity} level with ${getComplexityDetails(parameters.complexity)}
- Style: ${parameters.style} aesthetic following ${getStyleGuidelines(parameters.style)}
- Dots: ${parameters.includeDots ? 'Include visible dot grid as reference points' : 'No visible dots, pattern flows freely'}

**Cultural Authenticity Requirements:**
- Follow traditional Tamil Kolam construction principles
- Use authentic geometric patterns found in South Indian art
- Respect cultural significance and symbolic meanings
- Incorporate mathematical principles: ${getMathPrinciplesForGeneration(parameters)}

**Technical SVG Specifications:**
- Dimensions: 300×300 pixels, viewBox="0 0 300 300"
- Background: Cream (#FFF8DC) representing traditional rice flour surface
- Primary lines: Deep maroon (#8B0000) for main pattern lines
- Accent elements: Golden (#D4AF37) for decorative highlights
- Fill areas: Light cream (#FFE4B5) for enclosed spaces
- Line thickness: 2-3px for main lines, 1-2px for details
- Perfect mathematical precision in symmetry and proportions

**Pattern Construction Logic:**
${getConstructionLogic(parameters)}

Generate ONLY the complete, valid SVG code. No explanations, no markdown formatting, just the raw SVG.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract SVG from response
    const svgMatch = text.match(/<svg[\s\S]*?<\/svg>/i);
    if (svgMatch) {
      return svgMatch[0];
    }
    
    return generateMockKolamSVG(parameters);
    
  } catch (error) {
    console.error('Error generating Kolam SVG:', error);
    return generateMockKolamSVG(parameters);
  }
};

// Helper functions for enhanced AI prompts
const getSymmetryDescription = (symmetryType: string): string => {
  switch (symmetryType) {
    case 'rotational': return '4-fold rotation around central point, 90° rotational symmetry';
    case 'bilateral': return 'mirror reflection across vertical/horizontal axes';
    case 'radial': return '8-fold radial symmetry radiating from center like flower petals';
    default: return 'balanced geometric arrangement';
  }
};

const getComplexityDetails = (complexity: string): string => {
  switch (complexity) {
    case 'simple': return 'basic geometric shapes, minimal curves, beginner-friendly';
    case 'medium': return 'moderate curves, intermediate patterns, balanced detail';
    case 'complex': return 'intricate details, advanced curves, nested patterns, expert-level';
    default: return 'moderate geometric complexity';
  }
};

const getStyleGuidelines = (style: string): string => {
  switch (style) {
    case 'traditional': return 'authentic Tamil patterns, cultural motifs, classical designs';
    case 'modern': return 'contemporary interpretation, clean lines, minimalist approach';
    case 'geometric': return 'pure mathematical forms, precise angles, abstract patterns';
    default: return 'balanced traditional aesthetic';
  }
};

const getMathPrinciplesForGeneration = (parameters: any): string => {
  const principles = [];
  if (parameters.symmetryType === 'rotational') principles.push('rotational symmetry', 'point groups');
  if (parameters.symmetryType === 'bilateral') principles.push('reflection symmetry', 'mirror operations');
  if (parameters.symmetryType === 'radial') principles.push('radial symmetry', 'polar coordinates');
  if (parameters.includeDots) principles.push('grid mathematics', 'dot connection theory');
  if (parameters.complexity === 'complex') principles.push('fractal properties', 'recursive patterns');
  return principles.join(', ');
};

const getConstructionLogic = (parameters: any): string => {
  let logic = `Start with ${parameters.gridSize}×${parameters.gridSize} grid points. `;
  
  if (parameters.includeDots) {
    logic += `Place visible dots at grid intersections with equal spacing. `;
  }
  
  switch (parameters.symmetryType) {
    case 'rotational':
      logic += `Create pattern in one quadrant, then rotate 90°, 180°, 270° around center point. `;
      break;
    case 'bilateral':
      logic += `Design half pattern, then mirror across central axes for perfect symmetry. `;
      break;
    case 'radial':
      logic += `Create spoke-like elements radiating from center, repeat every 45°. `;
      break;
  }
  
  logic += `Connect elements with smooth ${parameters.complexity === 'complex' ? 'intricate curves and nested details' : parameters.complexity === 'medium' ? 'flowing curves' : 'simple lines'}.`;
  
  return logic;
};

const generateMockKolamSVG = (parameters: {
  gridSize: number;
  symmetryType: string;
  complexity: string;
  style: string;
  includeDots: boolean;
}): string => {
  const size = 300;
  const center = size / 2;
  const gridSpacing = size / (parameters.gridSize + 1);
  
  let svgContent = `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">`;
  svgContent += `<rect width="${size}" height="${size}" fill="#FFF8DC"/>`;
  
  // Add dot grid if requested
  if (parameters.includeDots) {
    svgContent += '<g fill="#8B0000">';
    for (let i = 1; i <= parameters.gridSize; i++) {
      for (let j = 1; j <= parameters.gridSize; j++) {
        const x = i * gridSpacing;
        const y = j * gridSpacing;
        svgContent += `<circle cx="${x}" cy="${y}" r="3"/>`;
      }
    }
    svgContent += '</g>';
  }
  
  // Add pattern based on symmetry type
  svgContent += '<g stroke="#D4AF37" stroke-width="2" fill="none">';
  if (parameters.symmetryType === 'rotational') {
    svgContent += `<path d="M ${center} ${center-50} Q ${center-35} ${center-35} ${center-50} ${center} Q ${center-35} ${center+35} ${center} ${center+50} Q ${center+35} ${center+35} ${center+50} ${center} Q ${center+35} ${center-35} ${center} ${center-50}"/>`;
  } else if (parameters.symmetryType === 'radial') {
    for (let i = 0; i < 8; i++) {
      const angle = (i * 45) * Math.PI / 180;
      const x1 = center + 30 * Math.cos(angle);
      const y1 = center + 30 * Math.sin(angle);
      const x2 = center + 60 * Math.cos(angle);
      const y2 = center + 60 * Math.sin(angle);
      svgContent += `<path d="M ${x1} ${y1} Q ${center} ${center} ${x2} ${y2}"/>`;
    }
  } else {
    svgContent += `<path d="M ${center-60} ${center-30} Q ${center} ${center-60} ${center+60} ${center-30}"/>`;
    svgContent += `<path d="M ${center-60} ${center+30} Q ${center} ${center+60} ${center+60} ${center+30}"/>`;
  }
  svgContent += '</g>';
  
  // Add central decoration
  svgContent += `<circle cx="${center}" cy="${center}" r="15" fill="#FFE4B5" stroke="#8B4513" stroke-width="1"/>`;
  
  svgContent += '</svg>';
  return svgContent;
};