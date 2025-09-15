import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Svg, { Circle, Path, Rect, G, Line } from 'react-native-svg';

const { width: screenWidth } = Dimensions.get('window');

// SVG Components for Learning Steps
const Step1SVG = () => (
  <Svg width={200} height={200} viewBox="0 0 200 200">
    <Rect width={200} height={200} fill="#FFF8DC"/>
    <Circle cx={50} cy={50} r={4} fill="#8B0000"/>
    <Circle cx={100} cy={50} r={4} fill="#8B0000"/>
    <Circle cx={150} cy={50} r={4} fill="#8B0000"/>
    <Circle cx={50} cy={100} r={4} fill="#8B0000"/>
    <Circle cx={100} cy={100} r={4} fill="#8B0000"/>
    <Circle cx={150} cy={100} r={4} fill="#8B0000"/>
    <Circle cx={50} cy={150} r={4} fill="#8B0000"/>
    <Circle cx={100} cy={150} r={4} fill="#8B0000"/>
    <Circle cx={150} cy={150} r={4} fill="#8B0000"/>
  </Svg>
);

const Step2SVG = () => (
  <Svg width={200} height={200} viewBox="0 0 200 200">
    <Rect width={200} height={200} fill="#FFF8DC"/>
    <Circle cx={50} cy={50} r={4} fill="#8B0000"/>
    <Circle cx={100} cy={50} r={4} fill="#8B0000"/>
    <Circle cx={150} cy={50} r={4} fill="#8B0000"/>
    <Circle cx={50} cy={100} r={4} fill="#8B0000"/>
    <Circle cx={100} cy={100} r={4} fill="#8B0000"/>
    <Circle cx={150} cy={100} r={4} fill="#8B0000"/>
    <Circle cx={50} cy={150} r={4} fill="#8B0000"/>
    <Circle cx={100} cy={150} r={4} fill="#8B0000"/>
    <Circle cx={150} cy={150} r={4} fill="#8B0000"/>
    <Path d="M 25 75 Q 50 25 75 75 Q 100 25 125 75 Q 150 25 175 75" stroke="#D4AF37" strokeWidth={3} fill="none"/>
    <Path d="M 25 125 Q 50 175 75 125 Q 100 175 125 125 Q 150 175 175 125" stroke="#D4AF37" strokeWidth={3} fill="none"/>
  </Svg>
);

const Step3SVG = () => (
  <Svg width={200} height={200} viewBox="0 0 200 200">
    <Rect width={200} height={200} fill="#FFF8DC"/>
    <Circle cx={50} cy={50} r={4} fill="#8B0000"/>
    <Circle cx={100} cy={50} r={4} fill="#8B0000"/>
    <Circle cx={150} cy={50} r={4} fill="#8B0000"/>
    <Circle cx={50} cy={100} r={4} fill="#8B0000"/>
    <Circle cx={100} cy={100} r={4} fill="#8B0000"/>
    <Circle cx={150} cy={100} r={4} fill="#8B0000"/>
    <Circle cx={50} cy={150} r={4} fill="#8B0000"/>
    <Circle cx={100} cy={150} r={4} fill="#8B0000"/>
    <Circle cx={150} cy={150} r={4} fill="#8B0000"/>
    <Path d="M 25 75 Q 50 25 75 75 Q 100 25 125 75 Q 150 25 175 75" stroke="#D4AF37" strokeWidth={3} fill="none"/>
    <Path d="M 25 125 Q 50 175 75 125 Q 100 175 125 125 Q 150 175 175 125" stroke="#D4AF37" strokeWidth={3} fill="none"/>
    <Path d="M 75 25 Q 25 50 75 75 Q 25 100 75 125 Q 25 150 75 175" stroke="#D4AF37" strokeWidth={3} fill="none"/>
    <Path d="M 125 25 Q 175 50 125 75 Q 175 100 125 125 Q 175 150 125 175" stroke="#D4AF37" strokeWidth={3} fill="none"/>
  </Svg>
);

const Step4SVG = () => (
  <Svg width={200} height={200} viewBox="0 0 200 200">
    <Rect width={200} height={200} fill="#FFF8DC"/>
    <Circle cx={50} cy={50} r={4} fill="#8B0000"/>
    <Circle cx={100} cy={50} r={4} fill="#8B0000"/>
    <Circle cx={150} cy={50} r={4} fill="#8B0000"/>
    <Circle cx={50} cy={100} r={4} fill="#8B0000"/>
    <Circle cx={100} cy={100} r={4} fill="#8B0000"/>
    <Circle cx={150} cy={100} r={4} fill="#8B0000"/>
    <Circle cx={50} cy={150} r={4} fill="#8B0000"/>
    <Circle cx={100} cy={150} r={4} fill="#8B0000"/>
    <Circle cx={150} cy={150} r={4} fill="#8B0000"/>
    <Path d="M 25 75 Q 50 25 75 75 Q 100 25 125 75 Q 150 25 175 75" stroke="#D4AF37" strokeWidth={3} fill="none"/>
    <Path d="M 25 125 Q 50 175 75 125 Q 100 175 125 125 Q 150 175 175 125" stroke="#D4AF37" strokeWidth={3} fill="none"/>
    <Path d="M 75 25 Q 25 50 75 75 Q 25 100 75 125 Q 25 150 75 175" stroke="#D4AF37" strokeWidth={3} fill="none"/>
    <Path d="M 125 25 Q 175 50 125 75 Q 175 100 125 125 Q 175 150 125 175" stroke="#D4AF37" strokeWidth={3} fill="none"/>
    <Path d="M 100 100 Q 85 85 100 70 Q 115 85 100 100 Q 115 115 100 130 Q 85 115 100 100 Z" fill="#FFE4B5" stroke="#8B4513" strokeWidth={2}/>
  </Svg>
);

interface LearningStep {
  id: number;
  title: string;
  description: string;
  instruction: string;
  SvgComponent: React.ComponentType<{}>;
  tips: string[];
}

const kolamLessons: LearningStep[] = [
  {
    id: 1,
    title: "Start with the Dot Grid",
    description: "Every Kolam begins with a grid of dots",
    instruction: "Place dots in a regular grid pattern. Start with a 3×3 grid for beginners.",
    SvgComponent: Step1SVG,
    tips: [
      "Keep equal spacing between dots",
      "Use rice flour or chalk powder traditionally",
      "The grid size determines the complexity"
    ]
  },
  {
    id: 2,
    title: "Connect the Dots",
    description: "Draw continuous lines around the dots",
    instruction: "Start from any point and draw smooth curves that go around the dots without breaking.",
    SvgComponent: Step2SVG,
    tips: [
      "Lines should flow smoothly around dots",
      "Maintain consistent curve shapes",
      "Don't lift your drawing tool"
    ]
  },
  {
    id: 3,
    title: "Create Symmetry",
    description: "Ensure your pattern is balanced",
    instruction: "Mirror your lines to create symmetrical patterns. Most Kolams have rotational or bilateral symmetry.",
    SvgComponent: Step3SVG,
    tips: [
      "Check symmetry by folding the pattern",
      "Use mirror lines as guides",
      "Perfect symmetry creates visual harmony"
    ]
  },
  {
    id: 4,
    title: "Complete the Pattern",
    description: "Fill in remaining spaces with decorative elements",
    instruction: "Add petals, curves, or geometric shapes to complete your Kolam design.",
    SvgComponent: Step4SVG,
    tips: [
      "Add decorative elements in empty spaces",
      "Maintain overall balance",
      "Traditional colors are white, red, and yellow"
    ]
  }
];

export default function Learn() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const progressAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: (currentStep + 1) / kolamLessons.length,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [currentStep]);

  const nextStep = () => {
    if (currentStep < kolamLessons.length - 1) {
      setCurrentStep(currentStep + 1);
      animateStepChange();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      animateStepChange();
    }
  };

  const animateStepChange = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const playAnimation = () => {
    setIsPlaying(true);
    // Simulate step-by-step animation
    setTimeout(() => setIsPlaying(false), 3000);
  };

  const lesson = kolamLessons[currentStep];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Learn Kolam</Text>
        <TouchableOpacity onPress={playAnimation} style={styles.playButton}>
          <Ionicons name={isPlaying ? "pause" : "play"} size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          Step {currentStep + 1} of {kolamLessons.length}
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Current Step */}
        <Animated.View style={[styles.stepContainer, { transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.stepTitle}>{lesson.title}</Text>
          <Text style={styles.stepDescription}>{lesson.description}</Text>

          {/* SVG Display */}
          <View style={[styles.svgContainer, isPlaying && styles.pulsingAnimation]}>
            <lesson.SvgComponent />
          </View>

          {/* Instruction */}
          <View style={styles.instructionCard}>
            <Ionicons name="bulb" size={24} color="#D4AF37" />
            <Text style={styles.instructionText}>{lesson.instruction}</Text>
          </View>

          {/* Tips */}
          <View style={styles.tipsContainer}>
            <Text style={styles.tipsTitle}>Tips & Tricks</Text>
            {lesson.tips.map((tip, index) => (
              <View key={index} style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                <Text style={styles.tipText}>{tip}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Mathematical Insights */}
        <View style={styles.mathCard}>
          <Text style={styles.mathTitle}>Mathematical Insight</Text>
          <Text style={styles.mathText}>
            {currentStep === 0 && "Grid patterns follow coordinate geometry principles with equal spacing creating mathematical precision."}
            {currentStep === 1 && "Continuous curves demonstrate Eulerian path theory - visiting every point exactly once without lifting the pen."}
            {currentStep === 2 && "Symmetry operations in Kolam follow group theory mathematics, creating balanced and harmonious patterns."}
            {currentStep === 3 && "The final pattern demonstrates fractal properties where smaller elements mirror the overall design structure."}
          </Text>
        </View>
      </ScrollView>

      {/* Navigation */}
      <View style={styles.navigationContainer}>
        <TouchableOpacity
          style={[styles.navButton, currentStep === 0 && styles.navButtonDisabled]}
          onPress={prevStep}
          disabled={currentStep === 0}
        >
          <Ionicons name="chevron-back" size={24} color={currentStep === 0 ? "#ccc" : "#8B0000"} />
          <Text style={[styles.navButtonText, currentStep === 0 && styles.navButtonTextDisabled]}>
            Previous
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.practiceButton} onPress={() => router.push('/generator')}>
          <Ionicons name="construct" size={20} color="white" />
          <Text style={styles.practiceButtonText}>Practice</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navButton, currentStep === kolamLessons.length - 1 && styles.navButtonDisabled]}
          onPress={nextStep}
          disabled={currentStep === kolamLessons.length - 1}
        >
          <Text style={[
            styles.navButtonText, 
            currentStep === kolamLessons.length - 1 && styles.navButtonTextDisabled
          ]}>
            Next
          </Text>
          <Ionicons 
            name="chevron-forward" 
            size={24} 
            color={currentStep === kolamLessons.length - 1 ? "#ccc" : "#8B0000"} 
          />
        </TouchableOpacity>
      </View>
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
  playButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
  },
  progressContainer: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 4,
    marginRight: 16,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B0000',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  stepContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B0000',
    textAlign: 'center',
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 16,
    color: '#8B4513',
    textAlign: 'center',
    marginBottom: 20,
  },
  svgContainer: {
    height: 220,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  pulsingAnimation: {
    opacity: 0.8,
  },
  instructionCard: {
    backgroundColor: '#FFF8DC',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    borderColor: '#D4AF37',
    borderWidth: 1,
  },
  instructionText: {
    fontSize: 16,
    color: '#8B0000',
    marginLeft: 12,
    flex: 1,
    lineHeight: 22,
  },
  tipsContainer: {
    marginTop: 8,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 12,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#8B4513',
    marginLeft: 8,
    flex: 1,
    lineHeight: 20,
  },
  mathCard: {
    backgroundColor: '#8B0000',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  mathTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 8,
  },
  mathText: {
    fontSize: 14,
    color: 'white',
    lineHeight: 20,
  },
  navigationContainer: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  navButtonDisabled: {
    opacity: 0.3,
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B0000',
    marginHorizontal: 4,
  },
  navButtonTextDisabled: {
    color: '#ccc',
  },
  practiceButton: {
    backgroundColor: '#D4AF37',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  practiceButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginLeft: 8,
  },
});