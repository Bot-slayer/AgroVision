import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function InfoScreen() {
  const [activeTab, setActiveTab] = useState('Tomato');

  const DISEASE_DATABASE = {
    Tomato: [
      {
        name: 'Early Blight (Alternaria solani)',
        symptoms: 'Concentric dark target-like spots on older lower leaves, yellowing foliage.',
        remedy: 'Apply Copper Fungicide or Trichoderma organic spray. Remove infected lower leaves.',
      },
      {
        name: 'Late Blight (Phytophthora infestans)',
        symptoms: 'Water-soaked dark brown spots with white mold under leaves in high humidity.',
        remedy: 'Mancozeb or Copper Oxychloride spray every 7–10 days during monsoon.',
      },
      {
        name: 'Leaf Mold (Passalora fulva)',
        symptoms: 'Pale green/yellow spots on top of leaves with olive-green mold underneath.',
        remedy: 'Improve greenhouse ventilation, reduce humidity, apply sulfur-based fungicide.',
      },
    ],
    Potato: [
      {
        name: 'Early Blight',
        symptoms: 'Brownish ring-like spots expanding across lower canopy.',
        remedy: 'Ensure balanced Nitrogen levels. Spray Mancozeb 75% WP at early detection.',
      },
      {
        name: 'Late Blight',
        symptoms: 'Rapidly spreading dark lesions; can destroy entire field within days.',
        remedy: 'Prophylactic application of Cymoxanil + Mancozeb. Destroy infected tubers.',
      },
    ],
    Maize: [
      {
        name: 'Common Rust (Puccinia sorghi)',
        symptoms: 'Golden-brown to cinnamon pustules on both upper and lower leaf surfaces.',
        remedy: 'Plant resistant maize hybrids suitable for Nepal hilly terrain.',
      },
      {
        name: 'Northern Leaf Blight',
        symptoms: 'Long elliptical grayish-green or tan lesions on leaves.',
        remedy: 'Crop rotation with non-graminaceous crops like legumes or soy.',
      },
    ],
    Pepper: [
      {
        name: 'Bacterial Spot (Xanthomonas)',
        symptoms: 'Small water-soaked dark spots that turn raised and scab-like.',
        remedy: 'Spray Copper Hydroxide mixed with Streptomycin. Avoid overhead watering.',
      },
    ],
  };

  const CROPS = ['Tomato', 'Potato', 'Maize', 'Pepper'];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerTitle}>AgroVision Disease Guide</Text>
        <Text style={styles.headerSub}>
          Reference guide for common crop diseases in Nepalese agriculture.
        </Text>

        {/* Tab Selector */}
        <View style={styles.tabContainer}>
          {CROPS.map((crop) => (
            <TouchableOpacity
              key={crop}
              style={[styles.tabChip, activeTab === crop && styles.tabChipActive]}
              onPress={() => setActiveTab(crop)}
            >
              <Text
                style={[styles.tabChipText, activeTab === crop && styles.tabChipTextActive]}
              >
                {crop}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Disease Items */}
        {DISEASE_DATABASE[activeTab].map((dis, idx) => (
          <View key={idx} style={styles.diseaseCard}>
            <View style={styles.cardHeader}>
              <Ionicons name="bug" size={20} color="#dc2626" />
              <Text style={styles.diseaseName}>{dis.name}</Text>
            </View>

            <View style={styles.sectionBlock}>
              <Text style={styles.blockLabel}>🔍 Symptoms:</Text>
              <Text style={styles.blockText}>{dis.symptoms}</Text>
            </View>

            <View style={styles.sectionBlock}>
              <Text style={styles.blockLabel}>🌿 Recommended Organic & Chemical Remedy:</Text>
              <Text style={styles.blockText}>{dis.remedy}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    padding: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
  },
  headerSub: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
    marginBottom: 16,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  tabChip: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: '#e2e8f0',
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 6,
  },
  tabChipActive: {
    backgroundColor: '#15803d',
  },
  tabChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },
  tabChipTextActive: {
    color: '#ffffff',
  },
  diseaseCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  diseaseName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1e293b',
    marginLeft: 8,
    flex: 1,
  },
  sectionBlock: {
    marginTop: 8,
  },
  blockLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#15803d',
    marginBottom: 2,
  },
  blockText: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
  },
});
