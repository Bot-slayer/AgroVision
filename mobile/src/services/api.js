import axios from 'axios';
import { Platform } from 'react-native';

// Default localhost IP for development
// Android emulator uses 10.0.2.2, iOS simulator uses localhost
const DEFAULT_HOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
export let API_BASE_URL = `http://${DEFAULT_HOST}:5000`;

export const setCustomApiUrl = (url) => {
  if (url) {
    API_BASE_URL = url.endsWith('/') ? url.slice(0, -1) : url;
  }
};

const api = axios.create({
  timeout: 30000,
});

export const checkHealth = async () => {
  try {
    const res = await api.get(`${API_BASE_URL}/health`);
    return res.data;
  } catch (error) {
    console.error('API Health Check Error:', error.message);
    throw error;
  }
};

export const predictDisease = async (imageUri, cropFilter = '') => {
  const formData = new FormData();

  const filename = imageUri.split('/').pop() || 'leaf.jpg';
  const match = /\.(\w+)$/.exec(filename);
  const type = match ? `image/${match[1] === 'jpg' ? 'jpeg' : match[1]}` : 'image/jpeg';

  formData.append('image', {
    uri: Platform.OS === 'ios' ? imageUri.replace('file://', '') : imageUri,
    name: filename,
    type: type,
  });

  if (cropFilter && cropFilter.toLowerCase() !== 'all') {
    formData.append('crop', cropFilter.toLowerCase());
  }

  try {
    const res = await api.post(`${API_BASE_URL}/predict`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.error || error.response.data.message || 'Error processing image.');
    }
    throw new Error('Unable to connect to AgroVision server. Check your network or server URL.');
  }
};

export const loginUser = async (email, password) => {
  try {
    const res = await api.post(`${API_BASE_URL}/login`, { email, password });
    return res.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.error || 'Login failed');
    }
    throw new Error('Network error during login');
  }
};

export const registerUser = async (userData) => {
  try {
    const res = await api.post(`${API_BASE_URL}/register`, userData);
    return res.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.error || 'Registration failed');
    }
    throw new Error('Network error during registration');
  }
};

export default {
  checkHealth,
  predictDisease,
  loginUser,
  registerUser,
  setCustomApiUrl,
};
