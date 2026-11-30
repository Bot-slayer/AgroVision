import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { predictDisease } from '../services/api';

export default function UploadScreen({ navigation, route }) {
  const [imageUri, setImageUri] = useState(null);
  const [selectedCrop, setSelectedCrop] = useState(
    route.params?.selectedCrop || 'All'
  );
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const CROPS = ['All', 'Tomato', 'Potato', 'Maize', 'Pepper'];

  useEffect(() => {
    if (route.params?.selectedCrop) {
      setSelectedCrop(route.params.selectedCrop);
    }
  }, [route.params?.selectedCrop]);

  const requestPermissions = async () => {
    const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
    const libraryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!cameraPermission.granted || !libraryPermission.granted) {
      Alert.alert(
        'Permissions Needed',
        'Please allow camera and photo library access to take photos of crop leaves.'
      );
      return false;
    }
    return true;
  };

  const pickImageFromGallery = async () => {
    setErrorMessage('');
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setImageUri(result.assets[0].uri);
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Failed to pick image from gallery.');
    }
  };

  const takePhotoWithCamera = async () => {
    setErrorMessage('');
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setImageUri(result.assets[0].uri);
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Failed to take photo with camera.');
    }
  };

  const handleDiagnose = async () => {
    if (!imageUri) {
      Alert.alert('No Image Selected', 'Please capture or select a photo of a crop leaf.');
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      const result = await predictDisease(imageUri, selectedCrop);
      setLoading(false);

      // Navigate to Result screen
      navigation.navigate('Result', {
        result,
        imageUri,
      });
    } catch (err) {
      setLoading(false);
      setErrorMessage(err.message || 'Failed to analyze image.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Title */}
        <Text style={styles.title}>Leaf Diagnosis</Text>
        <Text style={styles.subtitle}>
          Capture or select an image of an infected leaf for instant AI detection.
        </Text>

        {/* Crop Filter Selector */}
        <Text style={styles.filterLabel}>Select Target Crop (Optional):</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cropSelector}>
          {CROPS.map((crop) => (
            <TouchableOpacity
              key={crop}
              style={[
                styles.cropChip,
                selectedCrop.toLowerCase() === crop.toLowerCase() && styles.cropChipActive,
              ]}
              onPress={() => setSelectedCrop(crop)}
            >
              <Text
                style={[
                  styles.chipText,
                  selectedCrop.toLowerCase() === crop.toLowerCase() && styles.chipTextActive,
                ]}
              >
                {crop}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Image Preview Box or Capture Prompts */}
        <View style={styles.previewContainer}>
          {imageUri ? (
            <View style={styles.imageWrapper}>
              <Image source={{ uri: imageUri }} style={styles.previewImage} />
              <TouchableOpacity
                style={styles.removeBadge}
                onPress={() => setImageUri(null)}
              >
                <Ionicons name="close-circle" size={28} color="#ef4444" />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.placeholderBox}>
              <Ionicons name="image-outline" size={64} color="#94a3b8" />
              <Text style={styles.placeholderText}>No Leaf Image Selected</Text>
              <Text style={styles.placeholderSub}>
                Ensure the leaf is clearly visible under good lighting.
              </Text>
            </View>
          )}
        </View>

        {/* Input Option Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.pickerBtn, { backgroundColor: '#15803d' }]}
            onPress={takePhotoWithCamera}
            disabled={loading}
          >
            <Ionicons name="camera" size={22} color="#fff" style={{ marginRight: 6 }} />
            <Text style={styles.pickerBtnText}>Take Photo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.pickerBtn, { backgroundColor: '#0284c7' }]}
            onPress={pickImageFromGallery}
            disabled={loading}
          >
            <Ionicons name="images" size={22} color="#fff" style={{ marginRight: 6 }} />
            <Text style={styles.pickerBtnText}>From Gallery</Text>
          </TouchableOpacity>
        </View>

        {/* Error Alert Box */}
        {errorMessage ? (
          <View style={styles.errorBox}>
            <Ionicons name="alert-circle" size={24} color="#dc2626" />
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : null}

        {/* Submit Button */}
        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#15803d" />
            <Text style={styles.loadingText}>Analyzing leaf with MobileNetV2...</Text>
          </View>
        ) : (
          <TouchableOpacity
            style={[
              styles.submitBtn,
              !imageUri && styles.submitBtnDisabled,
            ]}
            onPress={handleDiagnose}
            disabled={!imageUri || loading}
          >
            <Ionicons name="sparkles" size={22} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.submitBtnText}>Analyze Crop Health</Text>
          </TouchableOpacity>
        )}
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
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  cropSelector: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  cropChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#e2e8f0',
    marginRight: 8,
  },
  cropChipActive: {
    backgroundColor: '#15803d',
  },
  chipText: {
    color: '#475569',
    fontWeight: '600',
    fontSize: 14,
  },
  chipTextActive: {
    color: '#ffffff',
  },
  previewContainer: {
    marginBottom: 20,
  },
  imageWrapper: {
    position: 'relative',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#22c55e',
  },
  previewImage: {
    width: '100%',
    height: 280,
    resizeMode: 'cover',
  },
  removeBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#ffffff',
    borderRadius: 20,
  },
  placeholderBox: {
    height: 240,
    borderWidth: 2,
    borderColor: '#cbd5e1',
    borderStyle: 'dashed',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    padding: 20,
  },
  placeholderText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#475569',
    marginTop: 8,
  },
  placeholderSub: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 4,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  pickerBtn: {
    flex: 0.48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
  },
  pickerBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef2f2',
    borderColor: '#fca5a5',
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#991b1b',
    fontSize: 13,
    flex: 1,
    marginLeft: 8,
  },
  loadingBox: {
    alignItems: 'center',
    marginVertical: 20,
  },
  loadingText: {
    marginTop: 10,
    color: '#15803d',
    fontWeight: '600',
    fontSize: 14,
  },
  submitBtn: {
    backgroundColor: '#15803d',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
  },
  submitBtnDisabled: {
    backgroundColor: '#94a3b8',
  },
  submitBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
});
