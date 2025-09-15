import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  Modal,
  View,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { explainMathematicalConcept } from '../services/geminiAI';

interface ClickableMathTermProps {
  term: string;
  style?: any;
  children?: React.ReactNode;
}

const ClickableMathTerm: React.FC<ClickableMathTermProps> = ({ term, style, children }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [explanation, setExplanation] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleTermPress = async () => {
    setModalVisible(true);
    setLoading(true);
    
    try {
      const response = await explainMathematicalConcept(term);
      setExplanation(response);
    } catch (error) {
      console.error('Error getting explanation:', error);
      setExplanation('Unable to load explanation at this time. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <TouchableOpacity onPress={handleTermPress} style={[styles.termButton, style]}>
        <Text style={styles.termText}>
          {children || term}
        </Text>
        <Ionicons name="information-circle-outline" size={14} color="#D4AF37" />
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{term}</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="close" size={24} color="#8B0000" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.explanationContainer}>
              {loading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color="#8B0000" />
                  <Text style={styles.loadingText}>Loading explanation...</Text>
                </View>
              ) : (
                <Text style={styles.explanationText}>{explanation}</Text>
              )}
            </ScrollView>

            <View style={styles.footer}>
              <Ionicons name="school" size={20} color="#D4AF37" />
              <Text style={styles.footerText}>Mathematical concept in Kolam art</Text>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  termButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#FFE4B5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D4AF37',
    marginHorizontal: 2,
    marginVertical: 2,
  },
  termText: {
    fontSize: 14,
    color: '#8B0000',
    fontWeight: '600',
    marginRight: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#8B0000',
    flex: 1,
  },
  closeButton: {
    padding: 4,
  },
  explanationContainer: {
    flex: 1,
    marginBottom: 16,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#8B4513',
    marginTop: 16,
  },
  explanationText: {
    fontSize: 16,
    color: '#8B4513',
    lineHeight: 24,
    textAlign: 'justify',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  footerText: {
    fontSize: 14,
    color: '#8B4513',
    marginLeft: 8,
    fontStyle: 'italic',
  },
});

export default ClickableMathTerm;