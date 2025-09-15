import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { analyzeKolamImage, PatternRecognitionResult, generateKolamSVG } from '../services/geminiAI';
import { WebView } from 'react-native-webview';
import ClickableMathTerm from '../components/ClickableMathTerm';

const EXPO_PUBLIC_BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

interface AnalysisResult {
  analysis_id: string;
  results: {
    pattern_recognition: PatternRecognitionResult;
    timestamp: string;
  };
}

export default function Camera() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [recreatedSVG, setRecreatedSVG] = useState<string | null>(null);
  const [isRecreating, setIsRecreating] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [constructionSteps, setConstructionSteps] = useState<any[]>([]);

  const pickImageFromGallery = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Sorry, we need camera roll permissions to make this work!');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
        base64: true,
      });

      if (!result.canceled && result.assets[0]) {
        const imageUri = result.assets[0].uri;
        const base64 = result.assets[0].base64;
        
        setSelectedImage(imageUri);
        if (base64) {
          await analyzeImage(base64);
        }
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image from gallery');
    }
  };

  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Sorry, we need camera permissions to make this work!');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
        base64: true,
      });

      if (!result.canceled && result.assets[0]) {
        const imageUri = result.assets[0].uri;
        const base64 = result.assets[0].base64;
        
        setSelectedImage(imageUri);
        if (base64) {
          await analyzeImage(base64);
        }
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  const analyzeImage = async (base64Image: string) => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      console.log('Starting AI-powered Kolam analysis...');
      
      // Use Gemini AI for analysis
      const recognitionResult = await analyzeKolamImage(base64Image);
      
      const analysisResult: AnalysisResult = {
        analysis_id: 'ai-analysis-' + Date.now(),
        results: {
          pattern_recognition: recognitionResult,
          timestamp: new Date().toISOString()
        }
      };
      
      setAnalysisResult(analysisResult);
      
      // If it's a Kolam, also fetch construction steps from backend
      if (recognitionResult.isKolam) {
        try {
          const stepsResponse = await fetch(`${EXPO_PUBLIC_BACKEND_URL}/api/kolam/analyze`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              image_base64: base64Image,
              analysis_type: 'comprehensive'
            }),
          });
          
          if (stepsResponse.ok) {
            const stepsData = await stepsResponse.json();
            if (stepsData.construction_steps) {
              setConstructionSteps(stepsData.construction_steps);
            }
            if (stepsData.recreated_svg) {
              setRecreatedSVG(stepsData.recreated_svg);
            }
          }
        } catch (error) {
          console.log('Could not fetch construction steps from backend');
        }
      }
      
      setIsAnalyzing(false);
      return;
      
      const response = await fetch(`${EXPO_PUBLIC_BACKEND_URL}/api/kolam/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image_base64: base64Image,
          analysis_type: 'comprehensive'
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        setAnalysisResult(data);
      } else {
        throw new Error('Analysis failed');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      Alert.alert(
        'Analysis Unavailable', 
        'Kolam analysis requires an active internet connection. The app is currently running in offline mode with sample data.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setSelectedImage(null);
    setAnalysisResult(null);
    setIsAnalyzing(false);
    setRecreatedSVG(null);
    setIsRecreating(false);
    setShowSteps(false);
    setConstructionSteps([]);
  };

  const recreatePattern = async () => {
    if (!analysisResult?.results.pattern_recognition.analysis) return;
    
    setIsRecreating(true);
    
    try {
      const analysis = analysisResult.results.pattern_recognition.analysis;
      
      // Create parameters for SVG generation based on analysis
      const parameters = {
        gridSize: analysis.complexity === 'Simple' ? 3 : analysis.complexity === 'Medium' ? 5 : 7,
        symmetryType: analysis.symmetryType.toLowerCase(),
        complexity: analysis.complexity.toLowerCase(),
        style: analysis.patternType.includes('Lotus') ? 'floral' : 
               analysis.patternType.includes('Geometric') ? 'geometric' : 'traditional',
        includeDots: analysis.patternType.includes('Pulli') || analysis.mathematicalPrinciples.includes('Grid Mathematics')
      };
      
      const svgCode = await generateKolamSVG(parameters);
      setRecreatedSVG(svgCode);
      
    } catch (error) {
      console.error('Error recreating pattern:', error);
      Alert.alert('Recreation Failed', 'Unable to recreate the pattern. Please try again.');
    } finally {
      setIsRecreating(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kolam Analysis</Text>
        <TouchableOpacity onPress={resetAnalysis} style={styles.resetButton}>
          <Ionicons name="refresh" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {!selectedImage ? (
          // Image Selection UI
          <View style={styles.selectionContainer}>
            <View style={styles.instructionsCard}>
              <Ionicons name="information-circle" size={32} color="#D4AF37" />
              <Text style={styles.instructionsTitle}>Analyze Your Kolam</Text>
              <Text style={styles.instructionsText}>
                Take a photo or select an image of a Kolam design to discover its mathematical principles and cultural significance.
              </Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.cameraButton} onPress={takePhoto}>
                <Ionicons name="camera" size={32} color="white" />
                <Text style={styles.buttonText}>Take Photo</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.galleryButton} onPress={pickImageFromGallery}>
                <Ionicons name="images" size={32} color="#8B0000" />
                <Text style={[styles.buttonText, { color: '#8B0000' }]}>Choose from Gallery</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          // Analysis Results UI
          <View style={styles.analysisContainer}>
            {/* Selected Image */}
            <View style={styles.imageContainer}>
              <Image source={{ uri: selectedImage }} style={styles.selectedImage} />
            </View>

            {/* Analysis Loading */}
            {isAnalyzing && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#8B0000" />
                <Text style={styles.loadingText}>Analyzing Kolam patterns...</Text>
                <Text style={styles.loadingSubtext}>This may take a few moments</Text>
              </View>
            )}

            {/* Analysis Results */}
            {analysisResult && !isAnalyzing && (
              <View style={styles.resultsContainer}>
                <Text style={styles.resultsTitle}>
                  {analysisResult.results.pattern_recognition.isKolam ? 
                    '🎨 Kolam Pattern Identified!' : 
                    '📷 Image Analysis Complete'}
                </Text>
                
                {analysisResult.results.pattern_recognition.isKolam && analysisResult.results.pattern_recognition.analysis && (
                  <>
                    {/* Pattern Information */}
                    <View style={styles.analysisCard}>
                      <Text style={styles.cardTitle}>Pattern Details</Text>
                      <View style={styles.analysisItem}>
                        <Text style={styles.analysisLabel}>Pattern Type:</Text>
                        <Text style={styles.analysisValue}>
                          {analysisResult.results.pattern_recognition.analysis.patternType}
                        </Text>
                      </View>
                      <View style={styles.analysisItem}>
                        <Text style={styles.analysisLabel}>Symmetry:</Text>
                        <Text style={styles.analysisValue}>
                          {analysisResult.results.pattern_recognition.analysis.symmetryType}
                        </Text>
                      </View>
                      <View style={styles.analysisItem}>
                        <Text style={styles.analysisLabel}>Complexity:</Text>
                        <Text style={styles.analysisValue}>
                          {analysisResult.results.pattern_recognition.analysis.complexity}
                        </Text>
                      </View>
                      <View style={styles.analysisItem}>
                        <Text style={styles.analysisLabel}>Confidence:</Text>
                        <Text style={styles.analysisValue}>
                          {analysisResult.results.pattern_recognition.analysis.confidence}%
                        </Text>
                      </View>
                    </View>

                    {/* Mathematical Principles */}
                    <View style={styles.analysisCard}>
                      <Text style={styles.cardTitle}>Mathematical Principles</Text>
                      <Text style={styles.principleSubtitle}>Tap on any mathematical concept to learn more:</Text>
                      <View style={styles.principlesContainer}>
                        {analysisResult.results.pattern_recognition.analysis.mathematicalPrinciples.map((principle, index) => (
                          <ClickableMathTerm key={index} term={principle} />
                        ))}
                      </View>
                    </View>

                    {/* Cultural Significance */}
                    <View style={styles.analysisCard}>
                      <Text style={styles.cardTitle}>Cultural Significance</Text>
                      <Text style={styles.aiAnalysisText}>
                        {analysisResult.results.pattern_recognition.analysis.culturalSignificance}
                      </Text>
                    </View>

                    {/* Description */}
                    <View style={styles.analysisCard}>
                      <Text style={styles.cardTitle}>Pattern Description</Text>
                      <Text style={styles.aiAnalysisText}>
                        {analysisResult.results.pattern_recognition.analysis.description}
                      </Text>
                    </View>
                  </>
                )}
                
                {!analysisResult.results.pattern_recognition.isKolam && (
                  <View style={styles.analysisCard}>
                    <Text style={styles.cardTitle}>Analysis Result</Text>
                    <Text style={styles.aiAnalysisText}>
                      This image doesn't appear to be a traditional Kolam pattern. Kolam is a traditional South Indian art form featuring geometric patterns, continuous lines, and mathematical symmetry.
                    </Text>
                  </View>
                )}

                {/* Recreated Pattern Display */}
                {recreatedSVG && (
                  <View style={styles.recreatedContainer}>
                    <Text style={styles.cardTitle}>🎨 Digitally Recreated Pattern</Text>
                    <View style={styles.svgContainer}>
                      <WebView
                        source={{
                          html: `
                            <html>
                              <head>
                                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                                <style>
                                  body { 
                                    margin: 0; 
                                    padding: 20px; 
                                    display: flex; 
                                    justify-content: center; 
                                    align-items: center; 
                                    min-height: 100vh; 
                                    background: #FFF8DC;
                                  }
                                  svg { 
                                    max-width: 100%; 
                                    height: auto; 
                                    border: 2px solid #D4AF37; 
                                    border-radius: 12px; 
                                    background: white;
                                  }
                                </style>
                              </head>
                              <body>
                                ${recreatedSVG}
                              </body>
                            </html>
                          `,
                        }}
                        style={styles.svgWebView}
                        scrollEnabled={false}
                      />
                    </View>
                    <Text style={styles.recreatedNote}>
                      This is a digital recreation based on the mathematical principles identified in your Kolam.
                    </Text>
                  </View>
                )}

                {/* Construction Steps */}
                {constructionSteps.length > 0 && (
                  <View style={styles.analysisCard}>
                    <TouchableOpacity 
                      style={styles.stepsToggle}
                      onPress={() => setShowSteps(!showSteps)}
                    >
                      <Text style={styles.cardTitle}>📐 Construction Steps</Text>
                      <Ionicons 
                        name={showSteps ? "chevron-up" : "chevron-down"} 
                        size={20} 
                        color="#8B0000" 
                      />
                    </TouchableOpacity>
                    
                    {showSteps && (
                      <View style={styles.stepsContainer}>
                        <Text style={styles.stepsSubtitle}>
                          Learn how to recreate this Kolam pattern step by step:
                        </Text>
                        {constructionSteps.map((step, index) => (
                          <View key={index} style={styles.stepItem}>
                            <View style={styles.stepNumber}>
                              <Text style={styles.stepNumberText}>{step.step}</Text>
                            </View>
                            <View style={styles.stepContent}>
                              <Text style={styles.stepTitle}>{step.title}</Text>
                              <Text style={styles.stepDescription}>{step.description}</Text>
                              {step.math_theory && (
                                <View style={styles.mathTheoryContainer}>
                                  <Ionicons name="calculator" size={14} color="#D4AF37" />
                                  <Text style={styles.mathTheory}>{step.math_theory}</Text>
                                </View>
                              )}
                            </View>
                          </View>
                        ))}
                        
                        <View style={styles.stepsFooter}>
                          <Ionicons name="information-circle" size={16} color="#8B4513" />
                          <Text style={styles.stepsFooterText}>
                            Practice these steps to master the mathematical precision of Kolam art
                          </Text>
                        </View>
                      </View>
                    )}
                  </View>
                )}

                {/* Action Buttons */}
                <View style={styles.actionButtonsBottom}>
                  <TouchableOpacity style={styles.primaryActionButton} onPress={resetAnalysis}>
                    <Ionicons name="add" size={20} color="white" />
                    <Text style={styles.actionButtonText}>Analyze Another</Text>
                  </TouchableOpacity>
                  
                  {analysisResult.results.pattern_recognition.isKolam && (
                    <TouchableOpacity 
                      style={[styles.secondaryActionButton, isRecreating && styles.buttonDisabled]} 
                      onPress={recreatePattern}
                      disabled={isRecreating}
                    >
                      {isRecreating ? (
                        <ActivityIndicator size="small" color="#8B0000" />
                      ) : (
                        <Ionicons name="create" size={20} color="#8B0000" />
                      )}
                      <Text style={[styles.actionButtonText, { color: '#8B0000' }]}>
                        {isRecreating ? 'Creating...' : 'Recreate Design'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            )}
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
  selectionContainer: {
    padding: 20,
  },
  instructionsCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
    borderColor: '#D4AF37',
    borderWidth: 1,
  },
  instructionsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B0000',
    marginTop: 16,
    marginBottom: 12,
  },
  instructionsText: {
    fontSize: 16,
    color: '#8B4513',
    textAlign: 'center',
    lineHeight: 24,
  },
  actionButtons: {
    gap: 16,
  },
  cameraButton: {
    backgroundColor: '#8B0000',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  galleryButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#8B0000',
    borderWidth: 2,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginLeft: 12,
  },
  analysisContainer: {
    padding: 20,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  selectedImage: {
    width: 300,
    height: 300,
    borderRadius: 16,
    borderColor: '#D4AF37',
    borderWidth: 2,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8B0000',
    marginTop: 16,
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#8B4513',
    marginTop: 8,
  },
  resultsContainer: {
    marginTop: 16,
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B0000',
    textAlign: 'center',
    marginBottom: 24,
  },
  analysisCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8B0000',
    marginBottom: 12,
  },
  analysisItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  analysisLabel: {
    fontSize: 16,
    color: '#8B4513',
  },
  analysisValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B0000',
  },
  aiAnalysisText: {
    fontSize: 14,
    color: '#8B4513',
    lineHeight: 20,
  },
  actionButtonsBottom: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  primaryActionButton: {
    flex: 1,
    backgroundColor: '#8B0000',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryActionButton: {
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
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginLeft: 8,
  },
  principleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  principleText: {
    fontSize: 14,
    color: '#8B4513',
    marginLeft: 8,
    flex: 1,
    lineHeight: 20,
  },
  recreatedContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
    borderColor: '#D4AF37',
    borderWidth: 2,
  },
  svgContainer: {
    height: 220,
    marginVertical: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  svgWebView: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  recreatedNote: {
    fontSize: 12,
    color: '#8B4513',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  // Construction Steps Styles
  stepsToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  stepsContainer: {
    marginTop: 16,
  },
  stepsSubtitle: {
    fontSize: 14,
    color: '#8B4513',
    fontStyle: 'italic',
    marginBottom: 16,
  },
  stepItem: {
    flexDirection: 'row',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#8B0000',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    marginTop: 2,
  },
  stepNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  stepContent: {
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
    marginBottom: 8,
  },
  mathTheoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8DC',
    borderLeftWidth: 3,
    borderLeftColor: '#D4AF37',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  mathTheory: {
    fontSize: 12,
    color: '#8B4513',
    fontStyle: 'italic',
    marginLeft: 6,
    flex: 1,
  },
  stepsFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5DC',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  stepsFooterText: {
    fontSize: 12,
    color: '#8B4513',
    fontStyle: 'italic',
    marginLeft: 6,
    flex: 1,
  },
});
