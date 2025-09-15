import React, { useState } from 'react';
import { Text, View, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Modal, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { 
  LotusKolam, 
  SikkuKolam, 
  PulliKolam, 
  GeometricStarKolam, 
  SimpleKolam, 
  FestivalKolam 
} from '../components/KolamSVGs';
import ClickableMathTerm from '../components/ClickableMathTerm';

const { width: screenWidth } = Dimensions.get('window');

interface KolamData {
  id: number;
  name: string;
  type: string;
  Component: React.ComponentType<any>;
  description: string;
  mathematicalPrinciples: string[];
  culturalSignificance: string;
  region: string;
  difficulty: string;
}

const KOLAM_DATA: KolamData[] = [
  {
    id: 1,
    name: 'Lotus Kolam',
    type: 'Radial Pattern',
    Component: LotusKolam,
    description: 'Sacred lotus design representing purity and spiritual awakening',
    mathematicalPrinciples: ['8-fold Radial Symmetry', 'Fractal Properties', 'Golden Ratio'],
    culturalSignificance: 'Symbol of divine beauty and spiritual transcendence in Hindu tradition',
    region: 'Tamil Nadu',
    difficulty: 'Complex'
  },
  {
    id: 2,
    name: 'Sikku Kolam',
    type: 'Continuous Line',
    Component: SikkuKolam,
    description: 'Unbroken line pattern following Eulerian path principles',
    mathematicalPrinciples: ['Eulerian Path', '4-fold Rotational Symmetry', 'Topological Continuity'],
    culturalSignificance: 'Represents life\'s continuity and cosmic order',
    region: 'Tamil Nadu',
    difficulty: 'Medium'
  },
  {
    id: 3,
    name: 'Pulli Kolam',
    type: 'Dot Grid',
    Component: PulliKolam,
    description: 'Dot-based pattern with flowing curves around grid points',
    mathematicalPrinciples: ['Grid Mathematics', 'Coordinate Geometry', 'Symmetrical Patterns'],
    culturalSignificance: 'Each dot represents prosperity and abundance',
    region: 'Tamil Nadu',
    difficulty: 'Easy'
  },
  {
    id: 4,
    name: 'Geometric Star',
    type: 'Star Pattern',
    Component: GeometricStarKolam,
    description: 'Geometric star formation with angular symmetry',
    mathematicalPrinciples: ['Polygonal Geometry', 'Angular Symmetry', 'Tessellation'],
    culturalSignificance: 'Star represents divine guidance and cosmic navigation',
    region: 'Karnataka',
    difficulty: 'Medium'
  },
  {
    id: 5,
    name: 'Festival Pattern',
    type: 'Decorative',
    Component: FestivalKolam,
    description: 'Elaborate festival design for special occasions',
    mathematicalPrinciples: ['Complex Symmetry', 'Nested Patterns', 'Proportional Scaling'],
    culturalSignificance: 'Used during celebrations to invite divine blessings',
    region: 'Tamil Nadu',
    difficulty: 'Complex'
  },
  {
    id: 6,
    name: 'Daily Kolam',
    type: 'Simple',
    Component: SimpleKolam,
    description: 'Simple daily pattern for morning ritual',
    mathematicalPrinciples: ['Basic Symmetry', 'Simple Curves', 'Minimal Grid'],
    culturalSignificance: 'Daily practice for meditation and spiritual connection',
    region: 'Tamil Nadu',
    difficulty: 'Easy'
  }
];

export default function Index() {
  const [selectedKolam, setSelectedKolam] = useState<KolamData | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const navigateToCamera = () => {
    router.push('/camera');
  };

  const navigateToGallery = () => {
    router.push('/gallery');
  };

  const navigateToAbout = () => {
    router.push('/about');
  };

  const navigateToGenerator = () => {
    router.push('/generator');
  };

  const navigateToLearn = () => {
    router.push('/learn');
  };

  const openKolamModal = (kolam: KolamData) => {
    setSelectedKolam(kolam);
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
    setSelectedKolam(null);
  };

  const renderKolamModal = () => {
    if (!selectedKolam) return null;

    return (
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedKolam.name}</Text>
              <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
                <Ionicons name="close" size={24} color="#8B0000" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.modalKolamContainer}>
              <selectedKolam.Component width={200} height={200} />
            </View>
            
            <ScrollView style={styles.modalScrollContent} showsVerticalScrollIndicator={false}>
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>Description</Text>
                <Text style={styles.modalText}>{selectedKolam.description}</Text>
              </View>
              
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>Mathematical Principles</Text>
                <View style={styles.principlesList}>
                  {selectedKolam.mathematicalPrinciples.map((principle, index) => (
                    <ClickableMathTerm key={index} term={principle} />
                  ))}
                </View>
              </View>
              
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>Cultural Significance</Text>
                <Text style={styles.modalText}>{selectedKolam.culturalSignificance}</Text>
              </View>
              
              <View style={styles.modalDetailsRow}>
                <View style={styles.modalDetail}>
                  <Text style={styles.modalDetailLabel}>Region</Text>
                  <Text style={styles.modalDetailValue}>{selectedKolam.region}</Text>
                </View>
                <View style={styles.modalDetail}>
                  <Text style={styles.modalDetailLabel}>Difficulty</Text>
                  <Text style={styles.modalDetailValue}>{selectedKolam.difficulty}</Text>
                </View>
              </View>
            </ScrollView>
            
            <TouchableOpacity style={styles.learnMoreButton} onPress={navigateToLearn}>
              <Ionicons name="school" size={20} color="white" />
              <Text style={styles.learnMoreButtonText}>Learn to Draw This</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#8B0000" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>आकृति</Text>
        <Text style={styles.appSubtitle}>Akriti</Text>
        <Text style={styles.tagline}>Discover the Mathematics in Kolam Art</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Featured Kolam Designs Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Traditional Kolam Designs</Text>
          <Text style={styles.sectionSubtitle}>Explore the mathematical beauty of Indian art</Text>
          
          <View style={styles.kolamGrid}>
            {KOLAM_DATA.map((kolam) => (
              <TouchableOpacity 
                key={kolam.id} 
                style={styles.kolamCard}
                onPress={() => openKolamModal(kolam)}
              >
                <View style={styles.kolamImageContainer}>
                  <kolam.Component width={80} height={80} />
                </View>
                <Text style={styles.kolamName}>{kolam.name}</Text>
                <Text style={styles.kolamDescription}>{kolam.type}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Main Action Buttons */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.primaryButton} onPress={navigateToCamera}>
            <View style={styles.buttonContent}>
              <Ionicons name="camera" size={28} color="white" />
              <View style={styles.buttonTextContainer}>
                <Text style={styles.buttonTitle}>Analyze Kolam</Text>
                <Text style={styles.buttonSubtitle}>Scan or upload Kolam images</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.primaryButton} onPress={navigateToGenerator}>
            <View style={styles.buttonContent}>
              <Ionicons name="construct" size={28} color="white" />
              <View style={styles.buttonTextContainer}>
                <Text style={styles.buttonTitle}>Generate Kolam</Text>
                <Text style={styles.buttonSubtitle}>Create custom designs with AI</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.primaryButton} onPress={navigateToLearn}>
            <View style={styles.buttonContent}>
              <Ionicons name="school" size={28} color="white" />
              <View style={styles.buttonTextContainer}>
                <Text style={styles.buttonTitle}>Learn to Draw</Text>
                <Text style={styles.buttonSubtitle}>Step-by-step Kolam tutorials</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={navigateToGallery}>
            <View style={styles.buttonContent}>
              <Ionicons name="library" size={28} color="#8B0000" />
              <View style={styles.buttonTextContainer}>
                <Text style={[styles.buttonTitle, {color: '#8B0000'}]}>Kolam Gallery</Text>
                <Text style={[styles.buttonSubtitle, {color: '#8B0000'}]}>Browse traditional designs</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={navigateToAbout}>
            <View style={styles.buttonContent}>
              <Ionicons name="book" size={28} color="#8B0000" />
              <View style={styles.buttonTextContainer}>
                <Text style={[styles.buttonTitle, {color: '#8B0000'}]}>About Kolam</Text>
                <Text style={[styles.buttonSubtitle, {color: '#8B0000'}]}>History and cultural significance</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Features Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>New Features</Text>
          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <Ionicons name="construct" size={24} color="#D4AF37" />
              <Text style={styles.featureText}>AI-powered Kolam generator with mathematical parameters</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="analytics" size={24} color="#D4AF37" />
              <Text style={styles.featureText}>Advanced pattern recognition and cultural analysis</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="list" size={24} color="#D4AF37" />
              <Text style={styles.featureText}>Step-by-step construction guidance</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="color-palette" size={24} color="#D4AF37" />
              <Text style={styles.featureText}>Digital recreation with color customization</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="shapes" size={24} color="#D4AF37" />
              <Text style={styles.featureText}>Mathematical principle visualization</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="school" size={24} color="#D4AF37" />
              <Text style={styles.featureText}>Educational content for learning</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      
      {renderKolamModal()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8DC', // Cream background
  },
  header: {
    backgroundColor: '#8B0000', // Maroon
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  appTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#D4AF37', // Golden
    textAlign: 'center',
  },
  appSubtitle: {
    fontSize: 24,
    fontWeight: '600',
    color: 'white',
    marginTop: 4,
  },
  tagline: {
    fontSize: 14,
    color: '#FFE4B5',
    fontStyle: 'italic',
    marginTop: 8,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#8B4513',
    marginBottom: 16,
  },
  kolamGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  kolamCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
    borderColor: '#D4AF37',
    borderWidth: 1,
  },
  kolamImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 8,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  kolamImage: {
    width: '100%',
    height: '100%',
  },
  kolamImagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FFF8DC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  kolamName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B0000',
    textAlign: 'center',
  },
  kolamDescription: {
    fontSize: 12,
    color: '#8B4513',
    textAlign: 'center',
    marginTop: 2,
  },
  primaryButton: {
    backgroundColor: '#8B0000',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  secondaryButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
    borderColor: '#8B0000',
    borderWidth: 1,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonTextContainer: {
    marginLeft: 16,
    flex: 1,
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
  buttonSubtitle: {
    fontSize: 14,
    color: '#FFE4B5',
    marginTop: 2,
  },
  featuresList: {
    marginTop: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#8B4513',
    marginLeft: 12,
    flex: 1,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '85%',
    backgroundColor: 'white',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#8B0000',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  closeButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    padding: 8,
  },
  modalKolamContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    backgroundColor: '#FFF8DC',
  },
  modalScrollContent: {
    maxHeight: 300,
    paddingHorizontal: 20,
  },
  modalSection: {
    marginBottom: 16,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 8,
  },
  modalText: {
    fontSize: 14,
    color: '#8B4513',
    lineHeight: 20,
    textAlign: 'justify',
  },
  principlesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  modalDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  modalDetail: {
    flex: 1,
    backgroundColor: '#F5F5DC',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  modalDetailLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8B4513',
    marginBottom: 4,
  },
  modalDetailValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8B0000',
  },
  learnMoreButton: {
    backgroundColor: '#8B0000',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  learnMoreButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginLeft: 8,
  },
});
