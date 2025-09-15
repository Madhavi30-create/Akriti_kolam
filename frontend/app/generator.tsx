import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { generateKolamSVG, generateStepByStepInstructions, generateCulturalInsights } from '../services/geminiAI';
import ClickableMathTerm from '../components/ClickableMathTerm';
import SvgDisplay from '../components/SvgDisplay';

const EXPO_PUBLIC_BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

interface GeneratorParameters {
  grid_size: number;
  symmetry_type: string;
  complexity: string;
  style: string;
  include_dots: boolean;
}

interface GeneratedKolam {
  kolam_id: string;
  svg_data: string;
  png_base64: string;
  mathematical_principles: string[];
  construction_steps: any[];
  cultural_insights?: string;
  parameters: GeneratorParameters;
}

// Helper functions for offline mode
const generateSampleKolamSVG = (params: GeneratorParameters): string => {
  const size = 300;
  const center = size / 2;
  const gridSpacing = size / (params.grid_size + 1);
  
  let svgContent = `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">`;
  svgContent += `<rect width="${size}" height="${size}" fill="#FFF8DC"/>`;
  
  // Add dot grid if requested
  if (params.include_dots) {
    svgContent += '<g fill="#8B0000">';
    for (let i = 1; i <= params.grid_size; i++) {
      for (let j = 1; j <= params.grid_size; j++) {
        const x = i * gridSpacing;
        const y = j * gridSpacing;
        svgContent += `<circle cx="${x}" cy="${y}" r="3"/>`;
      }
    }
    svgContent += '</g>';
  }
  
  // Add pattern based on symmetry type
  svgContent += '<g stroke="#D4AF37" stroke-width="2" fill="none">';
  if (params.symmetry_type === 'rotational') {
    svgContent += `<path d="M ${center} ${center-50} Q ${center-35} ${center-35} ${center-50} ${center} Q ${center-35} ${center+35} ${center} ${center+50} Q ${center+35} ${center+35} ${center+50} ${center} Q ${center+35} ${center-35} ${center} ${center-50}"/>`;
  } else if (params.symmetry_type === 'radial') {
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

const getMathPrinciples = (params: GeneratorParameters): string[] => {
  const principles = ['Grid Mathematics', 'Symmetrical Patterns'];
  
  if (params.symmetry_type === 'rotational') {
    principles.push('Rotational Symmetry', '4-fold Rotation');
  } else if (params.symmetry_type === 'radial') {
    principles.push('Radial Symmetry', '8-fold Symmetry', 'Central Point Mapping');
  } else {
    principles.push('Bilateral Symmetry', 'Mirror Reflection');
  }
  
  if (params.complexity === 'complex') {
    principles.push('Fractal Properties', 'Nested Patterns');
  } else if (params.complexity === 'medium') {
    principles.push('Curved Geometry', 'Proportional Scaling');
  }
  
  if (params.include_dots) {
    principles.push('Dot Connection Theory', 'Coordinate Geometry');
  }
  
  return principles;
};

const getConstructionSteps = (params: GeneratorParameters): any[] => {
  const steps = [
    {
      step: 1,
      title: 'Create Base Grid',
      description: `Draw a ${params.grid_size}x${params.grid_size} grid of ${params.include_dots ? 'dots' : 'reference points'}`
    },
    {
      step: 2,
      title: 'Plan Symmetry',
      description: `Establish ${params.symmetry_type} symmetry axes for the design`
    }
  ];
  
  if (params.complexity === 'simple') {
    steps.push({
      step: 3,
      title: 'Draw Basic Lines',
      description: 'Connect points with simple straight or curved lines'
    });
  } else if (params.complexity === 'medium') {
    steps.push(
      {
        step: 3,
        title: 'Add Curved Elements',
        description: 'Create flowing curves that connect around the grid points'
      },
      {
        step: 4,
        title: 'Balance the Design',
        description: 'Ensure symmetrical placement of all elements'
      }
    );
  } else {
    steps.push(
      {
        step: 3,
        title: 'Create Base Pattern',
        description: 'Establish the fundamental geometric structure'
      },
      {
        step: 4,
        title: 'Add Decorative Elements',
        description: 'Include intricate details and ornamental features'
      },
      {
        step: 5,
        title: 'Refine and Perfect',
        description: 'Adjust proportions and add finishing touches'
      }
    );
  }
  
  return steps;
};

export default function Generator() {
  const [parameters, setParameters] = useState<GeneratorParameters>({
    grid_size: 5,
    symmetry_type: 'rotational',
    complexity: 'medium',
    style: 'traditional',
    include_dots: true,
  });

  const [generatedKolam, setGeneratedKolam] = useState<GeneratedKolam | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSteps, setShowSteps] = useState(false);

  const symmetryTypes = [
    { value: 'rotational', label: 'Rotational', icon: 'refresh', description: '4-fold rotation symmetry' },
    { value: 'bilateral', label: 'Bilateral', icon: 'swap-horizontal', description: 'Mirror symmetry' },
    { value: 'radial', label: 'Radial', icon: 'radio-button-on', description: 'Center outward symmetry' },
  ];

  const complexityLevels = [
    { value: 'simple', label: 'Simple', icon: 'remove', description: 'Basic patterns only' },
    { value: 'medium', label: 'Medium', icon: 'remove-circle', description: 'With curved elements' },
    { value: 'complex', label: 'Complex', icon: 'flower', description: 'Intricate decorative motifs' },
  ];

  const styleOptions = [
    { value: 'traditional', label: 'Traditional', icon: 'flower-outline' },
    { value: 'modern', label: 'Modern', icon: 'diamond-outline' },
    { value: 'geometric', label: 'Geometric', icon: 'triangle-outline' },
  ];

  const generateKolam = async () => {
    setIsGenerating(true);
    setGeneratedKolam(null);

    try {
      console.log('Starting Kolam generation with parameters:', parameters);
      
      // Check if backend is available
      if (!EXPO_PUBLIC_BACKEND_URL || EXPO_PUBLIC_BACKEND_URL.includes('localhost')) {
        console.log('Generating Kolam in offline mode');
        
        // Use AI-powered generation
        try {
          // Map parameters to match the expected format
          const mappedParams = {
            gridSize: parameters.grid_size,
            symmetryType: parameters.symmetry_type,
            complexity: parameters.complexity,
            style: parameters.style,
            includeDots: parameters.include_dots
          };
          const aiGeneratedSVG = await generateKolamSVG(mappedParams);
          
          // Generate AI-powered step instructions
          const aiStepInstructions = await generateStepByStepInstructions(mappedParams);
          const aiSteps = aiStepInstructions.map((instruction, index) => ({
            step: index + 1,
            title: `Step ${index + 1}`,
            description: instruction
          }));
          
          // Generate AI cultural insights
          const culturalInsights = await generateCulturalInsights(mappedParams);
          
          const mockResult: GeneratedKolam = {
            kolam_id: 'ai-generated-' + Date.now(),
            svg_data: aiGeneratedSVG,
            png_base64: '',
            mathematical_principles: getMathPrinciples(parameters),
            construction_steps: aiSteps,
            cultural_insights: culturalInsights,
            parameters: parameters,
          };
          console.log('Successfully generated AI Kolam');
          setGeneratedKolam(mockResult);
        } catch (error) {
          console.error('AI generation failed, using fallback:', error);
          // Fallback to sample generation
          const sampleSVG = generateSampleKolamSVG(parameters);
          const mockResult: GeneratedKolam = {
            kolam_id: 'sample-' + Date.now(),
            svg_data: sampleSVG,
            png_base64: '',
            mathematical_principles: getMathPrinciples(parameters),
            construction_steps: getConstructionSteps(parameters),
            parameters: parameters,
          };
          console.log('Successfully generated fallback Kolam');
          setGeneratedKolam(mockResult);
        }
        setIsGenerating(false);
        return;
      }
      
      const response = await fetch(`${EXPO_PUBLIC_BACKEND_URL}/api/kolam/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(parameters),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        setGeneratedKolam({
          kolam_id: data.kolam_id,
          svg_data: data.svg_data,
          png_base64: data.png_base64,
          mathematical_principles: data.mathematical_principles,
          construction_steps: data.construction_steps,
          parameters: data.parameters,
        });
      } else {
        throw new Error('Generation failed');
      }
    } catch (error) {
      console.error('Generation error:', error);
      Alert.alert(
        'Generation Error',
        `Failed to generate Kolam: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again or check your connection.`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const resetGenerator = () => {
    setGeneratedKolam(null);
    setShowSteps(false);
  };

  const renderParameterSection = (title: string, children: React.ReactNode) => (
    <View style={styles.parameterSection}>
      <Text style={styles.parameterTitle}>{title}</Text>
      {children}
    </View>
  );

  const renderGridSizeSelector = () => (
    <View style={styles.gridSizeContainer}>
      {[3, 4, 5, 6, 7, 8].map((size) => (
        <TouchableOpacity
          key={size}
          style={[
            styles.gridSizeButton,
            parameters.grid_size === size && styles.gridSizeButtonActive,
          ]}
          onPress={() => setParameters({ ...parameters, grid_size: size })}
        >
          <Text
            style={[
              styles.gridSizeText,
              parameters.grid_size === size && styles.gridSizeTextActive,
            ]}
          >
            {size}×{size}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderOptionSelector = (
    options: any[],
    currentValue: string,
    onSelect: (value: string) => void
  ) => (
    <View style={styles.optionsContainer}>
      {options.map((option) => (
        <TouchableOpacity
          key={option.value}
          style={[
            styles.optionButton,
            currentValue === option.value && styles.optionButtonActive,
          ]}
          onPress={() => onSelect(option.value)}
        >
          <Ionicons
            name={option.icon}
            size={24}
            color={currentValue === option.value ? 'white' : '#8B0000'}
          />
          <Text
            style={[
              styles.optionText,
              currentValue === option.value && styles.optionTextActive,
            ]}
          >
            {option.label}
          </Text>
          {option.description && (
            <Text
              style={[
                styles.optionDescription,
                currentValue === option.value && styles.optionDescriptionActive,
              ]}
            >
              {option.description}
            </Text>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderStepsView = () => {
    if (!generatedKolam?.construction_steps || !showSteps) return null;

    return (
      <View style={styles.stepsContainer}>
        <Text style={styles.stepsTitle}>Construction Steps</Text>
        {generatedKolam.construction_steps.map((step, index) => (
          <View key={index} style={styles.stepCard}>
            <View style={styles.stepHeader}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{step.step}</Text>
              </View>
              <View style={styles.stepInfo}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDescription}>{step.description}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kolam Generator</Text>
        <TouchableOpacity onPress={resetGenerator} style={styles.resetButton}>
          <Ionicons name="refresh" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {!generatedKolam ? (
          // Parameter Selection UI
          <View style={styles.parametersContainer}>
            <View style={styles.introCard}>
              <Ionicons name="construct" size={32} color="#D4AF37" />
              <Text style={styles.introTitle}>Create Your Kolam</Text>
              <Text style={styles.introText}>
                Design custom Kolam patterns using mathematical principles and traditional aesthetics.
              </Text>
            </View>

            {renderParameterSection(
              'Grid Size',
              renderGridSizeSelector()
            )}

            {renderParameterSection(
              'Symmetry Type',
              renderOptionSelector(
                symmetryTypes,
                parameters.symmetry_type,
                (value) => setParameters({ ...parameters, symmetry_type: value })
              )
            )}

            {renderParameterSection(
              'Complexity Level',
              renderOptionSelector(
                complexityLevels,
                parameters.complexity,
                (value) => setParameters({ ...parameters, complexity: value })
              )
            )}

            {renderParameterSection(
              'Style',
              renderOptionSelector(
                styleOptions,
                parameters.style,
                (value) => setParameters({ ...parameters, style: value })
              )
            )}

            <View style={styles.parameterSection}>
              <TouchableOpacity
                style={styles.toggleButton}
                onPress={() =>
                  setParameters({ ...parameters, include_dots: !parameters.include_dots })
                }
              >
                <Ionicons
                  name={parameters.include_dots ? 'checkbox' : 'square-outline'}
                  size={24}
                  color="#8B0000"
                />
                <Text style={styles.toggleText}>Include Dot Grid</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.generateButton}
              onPress={generateKolam}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <ActivityIndicator size="small" color="white" />
              ) : (
                <Ionicons name="create" size={24} color="white" />
              )}
              <Text style={styles.generateButtonText}>
                {isGenerating ? 'Generating...' : 'Generate Kolam'}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          // Generated Kolam Display
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Your Generated Kolam</Text>
            
            <View style={styles.kolamDisplayContainer}>
              <SvgDisplay 
                svgData={generatedKolam.svg_data} 
                width={280} 
                height={280}
                style={styles.svgDisplay}
              />
            </View>

            <View style={styles.principlesCard}>
              <Text style={styles.principlesTitle}>Mathematical Principles</Text>
              <Text style={styles.principlesSubtitle}>Tap any concept to explore its mathematical beauty:</Text>
              <View style={styles.clickablePrinciplesList}>
                {generatedKolam.mathematical_principles.map((principle, index) => (
                  <ClickableMathTerm key={index} term={principle} />
                ))}
              </View>
            </View>

            {/* Cultural Insights Section */}
            {generatedKolam.cultural_insights && (
              <View style={styles.culturalInsightsCard}>
                <Text style={styles.culturalInsightsTitle}>
                  <Ionicons name="library" size={18} color="#D4AF37" /> Cultural Significance
                </Text>
                <Text style={styles.culturalInsightsText}>
                  {generatedKolam.cultural_insights}
                </Text>
              </View>
            )}

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.stepsButton}
                onPress={() => setShowSteps(!showSteps)}
              >
                <Ionicons name="list" size={20} color="#8B0000" />
                <Text style={styles.stepsButtonText}>
                  {showSteps ? 'Hide Steps' : 'Show Steps'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.customizeButton}>
                <Ionicons name="color-palette" size={20} color="white" />
                <Text style={styles.customizeButtonText}>Customize</Text>
              </TouchableOpacity>
            </View>

            {renderStepsView()}

            <TouchableOpacity
              style={styles.generateAnotherButton}
              onPress={resetGenerator}
            >
              <Ionicons name="add" size={20} color="white" />
              <Text style={styles.generateAnotherButtonText}>Generate Another</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8DC',
  },
  header: {
    backgroundColor: '#8B0000',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 8,
  },
  resetButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
  },
  content: {
    flex: 1,
  },
  parametersContainer: {
    padding: 20,
  },
  introCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderColor: '#D4AF37',
    borderWidth: 1,
  },
  introTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B0000',
    marginTop: 12,
    marginBottom: 8,
  },
  introText: {
    fontSize: 16,
    color: '#8B4513',
    textAlign: 'center',
    lineHeight: 22,
  },
  parameterSection: {
    marginBottom: 24,
  },
  parameterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 12,
  },
  gridSizeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridSizeButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    minWidth: 80,
    alignItems: 'center',
    borderColor: '#8B0000',
    borderWidth: 1,
  },
  gridSizeButtonActive: {
    backgroundColor: '#8B0000',
  },
  gridSizeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B0000',
  },
  gridSizeTextActive: {
    color: 'white',
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#8B0000',
    borderWidth: 1,
  },
  optionButtonActive: {
    backgroundColor: '#8B0000',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B0000',
    marginLeft: 12,
    flex: 1,
  },
  optionTextActive: {
    color: 'white',
  },
  optionDescription: {
    fontSize: 12,
    color: '#8B4513',
    fontStyle: 'italic',
    position: 'absolute',
    bottom: 4,
    left: 52,
  },
  optionDescriptionActive: {
    color: '#FFE4B5',
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    borderColor: '#8B0000',
    borderWidth: 1,
  },
  toggleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B0000',
    marginLeft: 12,
  },
  generateButton: {
    backgroundColor: '#8B0000',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  generateButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginLeft: 12,
  },
  resultContainer: {
    padding: 20,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B0000',
    textAlign: 'center',
    marginBottom: 20,
  },
  kolamDisplayContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  svgDisplay: {
    alignSelf: 'center',
  },
  principlesCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  principlesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 12,
  },
  principlesList: {
    gap: 8,
  },
  principleItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  principleText: {
    fontSize: 14,
    color: '#8B4513',
    marginLeft: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  stepsButton: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#8B0000',
    borderWidth: 1,
  },
  stepsButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B0000',
    marginLeft: 8,
  },
  customizeButton: {
    flex: 1,
    backgroundColor: '#D4AF37',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  customizeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginLeft: 8,
  },
  stepsContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  stepsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 16,
  },
  stepCard: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#8B0000',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  stepInfo: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B0000',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 14,
    color: '#8B4513',
    lineHeight: 20,
  },
  generateAnotherButton: {
    backgroundColor: '#8B0000',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  generateAnotherButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginLeft: 8,
  },
  principlesSubtitle: {
    fontSize: 14,
    color: '#8B4513',
    fontStyle: 'italic',
    marginBottom: 12,
  },
  clickablePrinciplesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  culturalInsightsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
  },
  culturalInsightsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  culturalInsightsText: {
    fontSize: 15,
    color: '#8B4513',
    lineHeight: 24,
    textAlign: 'justify',
  },
});
