import React from 'react';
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

export default function ResultScreen({ route, navigation }) {
  const { result, imageUri } = route.params || {};

  if (!result) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No diagnostic results found.</Text>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.navigate('Upload')}
          >
            <Text style={styles.backBtnText}>Go to Upload</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const {
    crop,
    disease,
    confidence,
    is_healthy,
    fertilizer,
    pesticide,
    prevention,
    mismatch_warning,
  } = result;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header Image */}
        {imageUri ? (
          <View style={styles.imageCard}>
            <Image source={{ uri: imageUri }} style={styles.resultImage} />
            <View
              style={[
                styles.healthBadge,
                { backgroundColor: is_healthy ? '#16a34a' : '#dc2626' },
              ]}
            >
              <Ionicons
                name={is_healthy ? 'checkmark-circle' : 'alert-circle'}
                size={18}
                color="#ffffff"
              />
              <Text style={styles.healthBadgeText}>
                {is_healthy ? 'Healthy Leaf' : 'Infection Detected'}
              </Text>
            </View>
          </View>
        ) : null}

        {/* Warning Banner if Mismatch */}
        {mismatch_warning ? (
          <View style={styles.warningBox}>
            <Ionicons name="warning" size={24} color="#d97706" />
            <Text style={styles.warningText}>{mismatch_warning}</Text>
          </View>
        ) : null}

        {/* Main Diagnosis Card */}
        <View style={styles.mainCard}>
          <Text style={styles.cropTag}>{crop} Crop</Text>
          <Text style={styles.diseaseName}>{disease}</Text>

          <View style={styles.confidenceRow}>
            <Text style={styles.confidenceLabel}>AI Confidence Level:</Text>
            <Text style={styles.confidenceVal}>{confidence}%</Text>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.min(confidence, 100)}%`,
                  backgroundColor: is_healthy ? '#16a34a' : '#ea580c',
                },
              ]}
            />
          </View>
        </View>

        {/* Treatment & Care Sections */}

        {/* 1. Fertilizer Advice */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionTitleRow}>
            <MaterialCommunityIcons name="flower" size={22} color="#15803d" />
            <Text style={styles.sectionTitle}>Fertilizer Recommendations</Text>
          </View>
          <Text style={styles.bodyText}>{fertilizer}</Text>
        </View>

        {/* 2. Pesticide Guidance */}
        {!is_healthy ? (
          <View style={styles.sectionCard}>
            <View style={styles.sectionTitleRow}>
              <MaterialCommunityIcons name="bottle-tonic-skull" size={22} color="#b91c1c" />
              <Text style={[styles.sectionTitle, { color: '#b91c1c' }]}>
                Recommended Pesticides / Treatments
              </Text>
            </View>
            <Text style={styles.bodyText}>{pesticide}</Text>
          </View>
        ) : null}

        {/* 3. Prevention Tips */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="shield-checkmark" size={22} color="#0284c7" />
            <Text style={[styles.sectionTitle, { color: '#0284c7' }]}>
              Prevention & Field Management
            </Text>
          </View>
          <Text style={styles.bodyText}>{prevention}</Text>
        </View>

        {/* Action Buttons */}
        <TouchableOpacity
          style={styles.newScanBtn}
          onPress={() => navigation.navigate('Upload')}
        >
          <Ionicons name="camera-outline" size={22} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.newScanBtnText}>Diagnose Another Leaf</Text>
        </TouchableOpacity>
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
  imageCard: {
    position: 'relative',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3,
  },
  resultImage: {
    width: '100%',
    height: 240,
    resizeMode: 'cover',
  },
  healthBadge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  healthBadgeText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 13,
    marginLeft: 6,
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: '#fffbe3',
    borderColor: '#fde047',
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  warningText: {
    color: '#92400e',
    fontSize: 13,
    flex: 1,
    marginLeft: 8,
  },
  mainCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 16,
  },
  cropTag: {
    fontSize: 12,
    fontWeight: '700',
    color: '#15803d',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  diseaseName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    marginVertical: 4,
  },
  confidenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 6,
  },
  confidenceLabel: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '600',
  },
  confidenceVal: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
  },
  progressTrack: {
    height: 8,
    backgroundColor: '#f1f5f9',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#15803d',
    marginLeft: 8,
  },
  bodyText: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 22,
  },
  newScanBtn: {
    backgroundColor: '#15803d',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 8,
    marginBottom: 24,
  },
  newScanBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  emptyBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 16,
  },
  backBtn: {
    backgroundColor: '#15803d',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  backBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
});
