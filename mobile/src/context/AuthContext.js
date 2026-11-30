import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginUser, registerUser, setCustomApiUrl, API_BASE_URL } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [serverUrl, setServerUrl] = useState(API_BASE_URL);

  useEffect(() => {
    loadStoredData();
  }, []);

  const loadStoredData = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('@agrovision_user');
      const storedUrl = await AsyncStorage.getItem('@agrovision_server_url');

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      if (storedUrl) {
        setServerUrl(storedUrl);
        setCustomApiUrl(storedUrl);
      }
    } catch (e) {
      console.error('Failed to load session:', e);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const data = await loginUser(email, password);
    if (data && data.profile) {
      setUser(data.profile);
      await AsyncStorage.setItem('@agrovision_user', JSON.stringify(data.profile));
    }
    return data;
  };

  const register = async (userData) => {
    const data = await registerUser(userData);
    if (data && data.profile) {
      setUser(data.profile);
      await AsyncStorage.setItem('@agrovision_user', JSON.stringify(data.profile));
    }
    return data;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('@agrovision_user');
  };

  const updateServerUrl = async (url) => {
    setServerUrl(url);
    setCustomApiUrl(url);
    await AsyncStorage.setItem('@agrovision_server_url', url);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        serverUrl,
        login,
        register,
        logout,
        updateServerUrl,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
