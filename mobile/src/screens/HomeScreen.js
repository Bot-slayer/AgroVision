import React, { useContext } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen({ navigation }) {
  const { user } = useContext(AuthContext);

  const CROPS = [
    { name: 'Tomato', icon: 'nutrition', color: '#ef4444', count: '10 Diseases' },
    { name: 'Potato', icon: 'ellipse', color: '#f59e0b', count: '3 Diseases' },
    { name: 'Maize', icon: 'flower', color: '#eab308', count: '3 Diseases' },
    { name: 'Pepper', icon: 'leaf', color: '#22c55e', count: '2 Diseases' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroTextContainer}>
            <Text style={styles.greeting}>
              Namaste, {user ? user.name : 'Farmer'}! 👋
            </Text>
            <Text style={styles.heroTitle}>AgroVision AI</Text>
            <Text style={styles.heroSubtitle}>
              Instant AI Crop Disease Detection & Smart Fertilizer Guidance for Nepal
            </Text>
          </View>

          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => navigation.navigate('Upload')}
            activeOpacity={0.8}
          >
            <Ionicons name="camera" size={24} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.ctaText}>Scan Leaf Now</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Stats / Info */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Supported Crops</Text>
          <Text style={styles.sectionSub}>MobileNetV2 AI Engine</Text>
        </View>

        <View style={styles.cropGrid}>
          {CROPS.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.cropCard}
              onPress={() => navigation.navigate('Upload', { selectedCrop: item.name })}
            >
              <View style={[styles.cropIconBg, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={28} color={item.color} />
              </View>
              <Text style={styles.cropName}>{item.name}</Text>
              <Text style={styles.cropCount}>{item.count}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* How It Works */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>How It Works</Text>
        </View>

        <View style={styles.stepsCard}>
          <View style={styles.stepRow}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>1</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.stepTitle}>Take or Upload Photo</Text>
              <Text style={styles.stepDesc}>Capture a clear photo of an infected or healthy crop leaf.</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.stepRow}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>2</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.stepTitle}>AI Neural Scan</Text>
              <Text style={styles.stepDesc}>MobileNetV2 analyzes foliage patterns & green ratios instantly.</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.stepRow}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>3</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.stepTitle}>Receive Recommendations</Text>
              <Text style={styles.stepDesc}>Get exact fertilizer dosages, organic remedies & pesticide guides.</Text>
            </View>
          </View>
        </View>

        {/* Localized Farmer Tips */}
        <View style={styles.tipCard}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <Ionicons name="bulb-outline" size={24} color="#15803d" />
            <Text style={styles.tipTitle}> Nepalese Farming Tip</Text>
          </View>
          <Text style={styles.tipText}>
            Early blight spreads fast during monsoon high humidity in Chitwan and Terai regions.
            Inspect lower leaves weekly and ensure proper field drainage.
          </Text>
        </View>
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
    padding: 16,
  },
  heroCard: {
    backgroundColor: '#15803d',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#15803d',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  heroTextContainer: {
    marginBottom: 16,
  },
  greeting: {
    color: '#bbf7d0',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 6,
  },
  heroSubtitle: {
    color: '#f0fdf4',
    fontSize: 14,
    lineHeight: 20,
  },
  ctaButton: {
    backgroundColor: '#22c55e',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  ctaText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  sectionSub: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '500',
  },
  cropGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  cropCard: {
    backgroundColor: '#ffffff',
    width: '48%',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  cropIconBg: {
    padding: 12,
    borderRadius: 50,
    marginBottom: 8,
  },
  cropName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b',
  },
  cropCount: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  stepsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 20,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepBadge: {
    backgroundColor: '#dcfce7',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepBadgeText: {
    color: '#15803d',
    fontWeight: '800',
    fontSize: 14,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1e293b',
  },
  stepDesc: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 12,
  },
  tipCard: {
    backgroundColor: '#f0fdf4',
    borderColor: '#bbf7d0',
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#15803d',
  },
  tipText: {
    fontSize: 13,
    color: '#166534',
    lineHeight: 18,
  },
});
