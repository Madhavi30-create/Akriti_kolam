import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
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

const EXPO_PUBLIC_BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

interface KolamDesign {
  id: string;
  name: string;
  description: string;
  mathematical_principles: string[];
  symmetry_type: string;
  cultural_significance: string;
  region: string;
  difficulty_level: string;
  image_base64: string;
  SvgComponent?: React.ComponentType<{width: number, height: number, style?: any}>;
}

export default function Gallery() {
  const [kolamDesigns, setKolamDesigns] = useState<KolamDesign[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedKolam, setSelectedKolam] = useState<KolamDesign | null>(null);

  useEffect(() => {
    fetchPreloadedKolams();
  }, []);

  const fetchPreloadedKolams = async () => {
    try {
      setLoading(true);
      
      // Check if backend URL is configured
      if (!EXPO_PUBLIC_BACKEND_URL || EXPO_PUBLIC_BACKEND_URL.includes('localhost')) {
        console.log('Using offline mode with sample data');
        loadSampleData();
        return;
      }
      
      const response = await fetch(`${EXPO_PUBLIC_BACKEND_URL}/api/kolam/preloaded`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch kolam designs');
      }
      
      const data = await response.json();
      setKolamDesigns(data);
    } catch (error) {
      console.error('Error fetching kolams:', error);
      console.log('Falling back to sample data');
      loadSampleData();
    } finally {
      setLoading(false);
    }
  };

  const loadSampleData = () => {
    // Enhanced sample data with better descriptions
      setKolamDesigns([
        {
          id: '1',
          name: 'Traditional Sikku Kolam',
          description: 'A classic unbroken line Kolam following Eulerian path principles. The continuous curve creates an intricate pattern without lifting the drawing tool.',
          mathematical_principles: ['Eulerian Path', '4-fold Rotational Symmetry', 'Grid Pattern', 'Continuous Topology'],
          symmetry_type: 'Rotational',
          cultural_significance: 'Represents the cycle of life and continuity in Tamil culture. The unbroken line symbolizes the eternal nature of existence.',
          region: 'Tamil Nadu',
          difficulty_level: 'Medium',
          image_base64: '',
          SvgComponent: SikkuKolam
        },
        {
          id: '2',
          name: 'Pulli Kolam with Dots',
          description: 'Dot-based Kolam design with intricate connecting patterns. Features a 5x5 grid of dots with flowing curves that connect around each dot.',
          mathematical_principles: ['Grid Mathematics', 'Symmetrical Patterns', 'Dot Connection Theory', 'Coordinate Geometry'],
          symmetry_type: 'Bilateral',
          cultural_significance: 'Each dot represents prosperity and abundance. The connecting lines show how individual elements unite to create harmony.',
          region: 'Tamil Nadu',
          difficulty_level: 'Easy',
          image_base64: '',
          SvgComponent: PulliKolam
        },
        {
          id: '3',
          name: 'Lotus Rangoli Pattern',
          description: 'Floral Kolam design inspired by the sacred lotus flower. Features 8-fold radial symmetry with multiple petal layers.',
          mathematical_principles: ['Radial Symmetry', 'Fractal Patterns', 'Golden Ratio', '8-fold Rotation'],
          symmetry_type: 'Radial',
          cultural_significance: 'Lotus symbolizes purity, spiritual awakening, and divine beauty. Often drawn during festivals and auspicious occasions.',
          region: 'South India',
          difficulty_level: 'Hard',
          image_base64: '',
          SvgComponent: LotusKolam
        },
        {
          id: '4',
          name: 'Geometric Star Kolam',
          description: 'Mathematical star pattern based on polygonal geometry with intricate interlocking elements.',
          mathematical_principles: ['Polygonal Geometry', 'Star Polygons', 'Tessellation', 'Angular Mathematics'],
          symmetry_type: 'Rotational',
          cultural_significance: 'Star patterns represent cosmic harmony and the connection between earth and sky.',
          region: 'Karnataka',
          difficulty_level: 'Hard',
          image_base64: '',
          SvgComponent: GeometricStarKolam
        },
        {
          id: '5',
          name: 'Simple Daily Kolam',
          description: 'Basic everyday Kolam design perfect for beginners. Features simple curves around a minimal dot grid.',
          mathematical_principles: ['Basic Symmetry', 'Simple Curves', 'Grid Pattern'],
          symmetry_type: 'Bilateral',
          cultural_significance: 'Daily Kolams are drawn every morning to welcome positive energy and mark the start of the day.',
          region: 'Tamil Nadu',
          difficulty_level: 'Easy',
          image_base64: '',
          SvgComponent: SimpleKolam
        },
        {
          id: '6',
          name: 'Festival Decorative Kolam',
          description: 'Elaborate Kolam design traditionally drawn during Diwali and other major festivals with complex geometric patterns.',
          mathematical_principles: ['Complex Symmetry', 'Multiple Rotation Centers', 'Nested Patterns', 'Proportional Scaling'],
          symmetry_type: 'Rotational',
          cultural_significance: 'Festival Kolams celebrate abundance and invoke blessings for prosperity and happiness.',
          region: 'South India',
          difficulty_level: 'Hard',
          image_base64: '',
          SvgComponent: FestivalKolam
        }
      ]);
  };

  const getDifficultyColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'easy': return '#4CAF50';
      case 'medium': return '#FF9800';
      case 'hard': return '#F44336';
      default: return '#8B0000';
    }
  };

  const renderKolamCard = (kolam: KolamDesign) => (
    <TouchableOpacity
      key={kolam.id}
      style={styles.kolamCard}
      onPress={() => setSelectedKolam(kolam)}
    >
      <View style={styles.imageContainer}>
        {kolam.SvgComponent ? (
          <kolam.SvgComponent width={200} height={200} style={styles.kolamImage} />
        ) : kolam.image_base64 ? (
          <Image
            source={{ uri: `data:image/png;base64,${kolam.image_base64}` }}
            style={styles.kolamImage}
          />
        ) : (
          <View style={styles.placeholderImage}>
            <Ionicons name="flower-outline" size={40} color="#D4AF37" />
          </View>
        )}
        <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(kolam.difficulty_level) }]}>
          <Text style={styles.difficultyText}>{kolam.difficulty_level}</Text>
        </View>
      </View>
      
      <View style={styles.cardContent}>
        <Text style={styles.kolamName}>{kolam.name}</Text>
        <Text style={styles.kolamRegion}>{kolam.region}</Text>
        <Text style={styles.kolamDescription} numberOfLines={2}>
          {kolam.description}
        </Text>
        
        <View style={styles.symmetryContainer}>
          <Ionicons name="shapes" size={16} color="#8B0000" />
          <Text style={styles.symmetryText}>{kolam.symmetry_type} Symmetry</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderDetailModal = () => {
    if (!selectedKolam) return null;

    return (
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSelectedKolam(null)}
          >
            <Ionicons name="close" size={24} color="#8B0000" />
          </TouchableOpacity>
          
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.modalTitle}>{selectedKolam.name}</Text>
            
            <View style={styles.modalImageContainer}>
              {selectedKolam.SvgComponent ? (
                <selectedKolam.SvgComponent width={300} height={300} style={styles.modalImage} />
              ) : selectedKolam.image_base64 ? (
                <Image
                  source={{ uri: `data:image/png;base64,${selectedKolam.image_base64}` }}
                  style={styles.modalImage}
                />
              ) : (
                <View style={styles.modalPlaceholderImage}>
                  <Ionicons name="flower-outline" size={80} color="#D4AF37" />
                </View>
              )}
            </View>
            
            <Text style={styles.modalDescription}>{selectedKolam.description}</Text>
            
            <View style={styles.detailSection}>
              <Text style={styles.sectionTitle}>Mathematical Principles</Text>
              {selectedKolam.mathematical_principles.map((principle, index) => (
                <View key={index} style={styles.principleItem}>
                  <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                  <Text style={styles.principleText}>{principle}</Text>
                </View>
              ))}
            </View>
            
            <View style={styles.detailSection}>
              <Text style={styles.sectionTitle}>Cultural Significance</Text>
              <Text style={styles.culturalText}>{selectedKolam.cultural_significance}</Text>
            </View>
            
            <View style={styles.infoGrid}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Region</Text>
                <Text style={styles.infoValue}>{selectedKolam.region}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Symmetry</Text>
                <Text style={styles.infoValue}>{selectedKolam.symmetry_type}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Difficulty</Text>
                <Text style={[styles.infoValue, { color: getDifficultyColor(selectedKolam.difficulty_level) }]}>
                  {selectedKolam.difficulty_level}
                </Text>
              </View>
            </View>
          </ScrollView>
        </View>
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
        <Text style={styles.headerTitle}>Kolam Gallery</Text>
        <TouchableOpacity onPress={fetchPreloadedKolams} style={styles.refreshButton}>
          <Ionicons name="refresh" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.introSection}>
          <Text style={styles.introTitle}>Traditional Kolam Designs</Text>
          <Text style={styles.introText}>
            Explore the mathematical beauty and cultural significance of traditional Indian Kolam patterns.
          </Text>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#8B0000" />
            <Text style={styles.loadingText}>Loading Kolam designs...</Text>
          </View>
        ) : (
          <View style={styles.galleryContainer}>
            {kolamDesigns.map(renderKolamCard)}
          </View>
        )}
      </ScrollView>

      {renderDetailModal()}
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
  refreshButton: {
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
  introSection: {
    padding: 20,
    backgroundColor: 'white',
    marginBottom: 16,
  },
  introTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 8,
  },
  introText: {
    fontSize: 16,
    color: '#8B4513',
    lineHeight: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    fontSize: 16,
    color: '#8B0000',
    marginTop: 16,
  },
  galleryContainer: {
    padding: 16,
  },
  kolamCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderColor: '#D4AF37',
    borderWidth: 1,
  },
  imageContainer: {
    position: 'relative',
    height: 200,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  kolamImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FFF8DC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  difficultyBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#8B0000',
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
  },
  cardContent: {
    padding: 16,
  },
  kolamName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 4,
  },
  kolamRegion: {
    fontSize: 14,
    color: '#D4AF37',
    fontWeight: '600',
    marginBottom: 8,
  },
  kolamDescription: {
    fontSize: 14,
    color: '#8B4513',
    lineHeight: 20,
    marginBottom: 12,
  },
  symmetryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  symmetryText: {
    fontSize: 14,
    color: '#8B0000',
    marginLeft: 6,
    fontWeight: '500',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    margin: 20,
    maxHeight: '80%',
    width: '90%',
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: 8,
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B0000',
    textAlign: 'center',
    marginBottom: 16,
  },
  modalImageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  modalImage: {
    width: 250,
    height: 250,
    borderRadius: 16,
    borderColor: '#D4AF37',
    borderWidth: 2,
  },
  modalPlaceholderImage: {
    width: 250,
    height: 250,
    backgroundColor: '#FFF8DC',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#D4AF37',
    borderWidth: 2,
  },
  modalDescription: {
    fontSize: 16,
    color: '#8B4513',
    lineHeight: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  detailSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 12,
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
  },
  culturalText: {
    fontSize: 14,
    color: '#8B4513',
    lineHeight: 20,
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  infoItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: '#8B4513',
    fontWeight: '600',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    color: '#8B0000',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});