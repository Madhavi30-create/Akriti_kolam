import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function About() {
  const kolamTypes = [
    {
      name: 'Sikku Kolam',
      description: 'Unbroken line patterns that follow Eulerian paths',
      characteristics: ['Continuous lines', 'No beginning or end', 'Mathematical precision'],
      region: 'Tamil Nadu',
      icon: 'infinite-outline'
    },
    {
      name: 'Pulli Kolam',
      description: 'Dot-based designs with connecting patterns',
      characteristics: ['Grid of dots', 'Connecting lines', 'Symmetrical patterns'],
      region: 'Tamil Nadu',
      icon: 'ellipse-outline'
    },
    {
      name: 'Rangoli',
      description: 'Colorful floor art with geometric and floral motifs',
      characteristics: ['Vibrant colors', 'Floral motifs', 'Festival decorations'],
      region: 'North India',
      icon: 'flower-outline'
    },
    {
      name: 'Muggu',
      description: 'Traditional floor art from Andhra Pradesh',
      characteristics: ['Rice flour medium', 'Daily ritual', 'Regional variations'],
      region: 'Andhra Pradesh',
      icon: 'diamond-outline'
    }
  ];

  const mathematicalConcepts = [
    {
      concept: 'Symmetry',
      description: 'Rotational, bilateral, and radial symmetries in design',
      examples: ['4-fold rotation', 'Mirror symmetry', 'Point symmetry'],
      icon: 'shapes'
    },
    {
      concept: 'Graph Theory',
      description: 'Eulerian paths and graph traversal principles',
      examples: ['Unbroken paths', 'Vertex connections', 'Network theory'],
      icon: 'git-network'
    },
    {
      concept: 'Fractals',
      description: 'Self-similar patterns at different scales',
      examples: ['Recursive structures', 'Scale invariance', 'Complex geometry'],
      icon: 'cellular'
    },
    {
      concept: 'Topology',
      description: 'Spatial relationships and geometric properties',
      examples: ['Connectivity', 'Boundary analysis', 'Spatial mapping'],
      icon: 'map'
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About Kolam</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Introduction Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>The Art of Kolam</Text>
          <Text style={styles.introText}>
            Kolam is a traditional form of decorative art that is drawn by using rice powder/chalk powder/chalk by 
            the women folk in front of their house, every morning in Tamil Nadu, India. It is also known by different 
            names in different regions such as Muggu in Andhra Pradesh, Rangoli in North India, and Rangavalli in Karnataka.
          </Text>
          
          <View style={styles.highlightBox}>
            <Ionicons name="star" size={24} color="#D4AF37" />
            <Text style={styles.highlightText}>
              Kolam represents the perfect blend of art, mathematics, and cultural heritage, 
              showcasing complex mathematical principles through beautiful geometric patterns.
            </Text>
          </View>
        </View>

        {/* History Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Historical Significance</Text>
          <Text style={styles.bodyText}>
            The tradition of drawing Kolam dates back over 5,000 years and has deep spiritual and cultural significance. 
            Originally, these patterns were believed to bring prosperity, ward off evil spirits, and welcome guests.
          </Text>
          
          <View style={styles.timelineContainer}>
            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>Ancient Origins</Text>
                <Text style={styles.timelineText}>Indus Valley Civilization (3000 BCE)</Text>
              </View>
            </View>
            
            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>Cultural Integration</Text>
                <Text style={styles.timelineText}>Integration into daily Hindu rituals</Text>
              </View>
            </View>
            
            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>Regional Variations</Text>
                <Text style={styles.timelineText}>Spread across different Indian states</Text>
              </View>
            </View>
            
            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>Modern Recognition</Text>
                <Text style={styles.timelineText}>Mathematical and artistic studies</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Types Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Types of Kolam</Text>
          <Text style={styles.bodyText}>
            Different regions of India have developed unique styles and variations of Kolam, 
            each with distinct characteristics and cultural significance.
          </Text>
          
          {kolamTypes.map((type, index) => (
            <View key={index} style={styles.typeCard}>
              <View style={styles.typeHeader}>
                <Ionicons name={type.icon as any} size={32} color="#D4AF37" />
                <View style={styles.typeInfo}>
                  <Text style={styles.typeName}>{type.name}</Text>
                  <Text style={styles.typeRegion}>{type.region}</Text>
                </View>
              </View>
              
              <Text style={styles.typeDescription}>{type.description}</Text>
              
              <View style={styles.characteristicsContainer}>
                <Text style={styles.characteristicsTitle}>Key Characteristics:</Text>
                {type.characteristics.map((char, charIndex) => (
                  <View key={charIndex} style={styles.characteristicItem}>
                    <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                    <Text style={styles.characteristicText}>{char}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Mathematical Concepts Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mathematical Principles</Text>
          <Text style={styles.bodyText}>
            Kolam designs incorporate sophisticated mathematical concepts, making them subjects of academic study 
            in fields ranging from geometry to computer science.
          </Text>
          
          {mathematicalConcepts.map((concept, index) => (
            <View key={index} style={styles.conceptCard}>
              <View style={styles.conceptHeader}>
                <Ionicons name={concept.icon as any} size={28} color="#8B0000" />
                <Text style={styles.conceptName}>{concept.concept}</Text>
              </View>
              
              <Text style={styles.conceptDescription}>{concept.description}</Text>
              
              <View style={styles.examplesContainer}>
                {concept.examples.map((example, exIndex) => (
                  <View key={exIndex} style={styles.exampleTag}>
                    <Text style={styles.exampleText}>{example}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Cultural Impact Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cultural Impact</Text>
          <Text style={styles.bodyText}>
            Beyond their aesthetic appeal, Kolam patterns serve important social and cultural functions:
          </Text>
          
          <View style={styles.impactList}>
            <View style={styles.impactItem}>
              <Ionicons name="home" size={20} color="#D4AF37" />
              <Text style={styles.impactText}>Daily ritual connecting generations</Text>
            </View>
            
            <View style={styles.impactItem}>
              <Ionicons name="people" size={20} color="#D4AF37" />
              <Text style={styles.impactText}>Community bonding through shared traditions</Text>
            </View>
            
            <View style={styles.impactItem}>
              <Ionicons name="school" size={20} color="#D4AF37" />
              <Text style={styles.impactText}>Teaching tool for mathematical concepts</Text>
            </View>
            
            <View style={styles.impactItem}>
              <Ionicons name="earth" size={20} color="#D4AF37" />
              <Text style={styles.impactText}>Environmental consciousness through natural materials</Text>
            </View>
          </View>
        </View>

        {/* App Mission Section */}
        <View style={[styles.section, styles.missionSection]}>
          <Text style={styles.sectionTitle}>Our Mission</Text>
          <Text style={styles.bodyText}>
            Akriti aims to preserve and promote this rich cultural heritage by combining traditional knowledge 
            with modern technology. Through AI-powered analysis and digital recreation, we hope to make 
            Kolam art accessible to a global audience while respecting its cultural roots.
          </Text>
          
          <TouchableOpacity style={styles.exploreButton} onPress={() => router.push('/camera')}>
            <Ionicons name="camera" size={20} color="white" />
            <Text style={styles.exploreButtonText}>Start Exploring</Text>
          </TouchableOpacity>
        </View>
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
  placeholder: {
    width: 40,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 20,
    backgroundColor: 'white',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 16,
  },
  introText: {
    fontSize: 16,
    color: '#8B4513',
    lineHeight: 24,
    textAlign: 'justify',
    marginBottom: 16,
  },
  bodyText: {
    fontSize: 16,
    color: '#8B4513',
    lineHeight: 24,
    textAlign: 'justify',
    marginBottom: 16,
  },
  highlightBox: {
    backgroundColor: '#FFF8DC',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderColor: '#D4AF37',
    borderWidth: 1,
  },
  highlightText: {
    fontSize: 16,
    color: '#8B0000',
    fontWeight: '500',
    marginLeft: 12,
    flex: 1,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  timelineContainer: {
    marginTop: 8,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#D4AF37',
    marginTop: 4,
    marginRight: 16,
  },
  timelineContent: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B0000',
    marginBottom: 4,
  },
  timelineText: {
    fontSize: 14,
    color: '#8B4513',
  },
  typeCard: {
    backgroundColor: '#FFF8DC',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderColor: '#D4AF37',
    borderWidth: 1,
  },
  typeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeInfo: {
    marginLeft: 16,
    flex: 1,
  },
  typeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B0000',
  },
  typeRegion: {
    fontSize: 14,
    color: '#D4AF37',
    fontWeight: '600',
  },
  typeDescription: {
    fontSize: 14,
    color: '#8B4513',
    lineHeight: 20,
    marginBottom: 12,
  },
  characteristicsContainer: {
    marginTop: 8,
  },
  characteristicsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B0000',
    marginBottom: 8,
  },
  characteristicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  characteristicText: {
    fontSize: 14,
    color: '#8B4513',
    marginLeft: 8,
  },
  conceptCard: {
    backgroundColor: '#F8F8FF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderColor: '#8B0000',
    borderWidth: 1,
  },
  conceptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  conceptName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B0000',
    marginLeft: 12,
  },
  conceptDescription: {
    fontSize: 14,
    color: '#8B4513',
    lineHeight: 20,
    marginBottom: 12,
  },
  examplesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  exampleTag: {
    backgroundColor: '#8B0000',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  exampleText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '500',
  },
  impactList: {
    marginTop: 8,
  },
  impactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  impactText: {
    fontSize: 16,
    color: '#8B4513',
    marginLeft: 12,
    flex: 1,
  },
  missionSection: {
    backgroundColor: '#8B0000',
    marginBottom: 0,
  },
  exploreButton: {
    backgroundColor: '#D4AF37',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  exploreButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginLeft: 8,
  },
});