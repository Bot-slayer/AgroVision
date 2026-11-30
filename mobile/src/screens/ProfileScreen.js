import React, { useContext, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';

export default function ProfileScreen() {
  const { user, login, register, logout, serverUrl, updateServerUrl } = useContext(AuthContext);

  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [region, setRegion] = useState('Chitwan, Nepal');
  const [customUrl, setCustomUrl] = useState(serverUrl);
  const [loading, setLoading] = useState(false);
  const [showServerConfig, setShowServerConfig] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Missing Fields', 'Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await login(email, password);
        Alert.alert('Success', 'Welcome back to AgroVision!');
      } else {
        await register({
          email,
          password,
          name: name || email.split('@')[0],
          region,
        });
        Alert.alert('Success', 'Account created successfully!');
      }
    } catch (e) {
      Alert.alert('Authentication Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveUrl = async () => {
    if (!customUrl) return;
    try {
      await updateServerUrl(customUrl);
      Alert.alert('Server URL Updated', `Server set to ${customUrl}`);
    } catch (e) {
      Alert.alert('Error', 'Failed to save server URL.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerTitle}>Farmer Profile</Text>

        {/* Logged In View */}
        {user ? (
          <View style={styles.profileCard}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarEmoji}>{user.avatar || '👨‍🌾'}</Text>
            </View>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userRole}>{user.role || 'Smallholder Farmer'}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>

            <View style={styles.infoDivider} />

            <View style={styles.infoRow}>
              <Ionicons name="location-outline" size={20} color="#15803d" />
              <Text style={styles.infoText}>{user.region || 'Chitwan, Nepal'}</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="leaf-outline" size={20} color="#15803d" />
              <Text style={styles.infoText}>
                Crops: {user.crops ? user.crops.join(', ') : 'Tomato, Potato, Maize, Pepper'}
              </Text>
            </View>

            <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
              <Ionicons name="log-out-outline" size={20} color="#dc2626" style={{ marginRight: 6 }} />
              <Text style={styles.logoutBtnText}>Log Out</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* Auth Forms View */
          <View style={styles.authCard}>
            <View style={styles.tabRow}>
              <TouchableOpacity
                style={[styles.tabBtn, mode === 'login' && styles.tabBtnActive]}
                onPress={() => setMode('login')}
              >
                <Text style={[styles.tabText, mode === 'login' && styles.tabTextActive]}>
                  Log In
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tabBtn, mode === 'register' && styles.tabBtnActive]}
                onPress={() => setMode('register')}
              >
                <Text style={[styles.tabText, mode === 'register' && styles.tabTextActive]}>
                  Register
                </Text>
              </TouchableOpacity>
            </View>

            {mode === 'register' ? (
              <>
                <Text style={styles.inputLabel}>Full Name / Farmer Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Ram Bahadur"
                  value={name}
                  onChangeText={setName}
                />

                <Text style={styles.inputLabel}>Farming Region in Nepal</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Chitwan, Nepal"
                  value={region}
                  onChangeText={setRegion}
                />
              </>
            ) : null}

            <Text style={styles.inputLabel}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="farmer@gmail.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              style={styles.authSubmitBtn}
              onPress={handleAuth}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.authSubmitText}>
                  {mode === 'login' ? 'Log In to AgroVision' : 'Create Account'}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        {/* Server Config Accordion for physical device / network testing */}
        <TouchableOpacity
          style={styles.configToggle}
          onPress={() => setShowServerConfig(!showServerConfig)}
        >
          <Ionicons name="settings-outline" size={18} color="#64748b" />
          <Text style={styles.configToggleText}> Developer API Server Settings</Text>
          <Ionicons
            name={showServerConfig ? 'chevron-up' : 'chevron-down'}
            size={18}
            color="#64748b"
          />
        </TouchableOpacity>

        {showServerConfig ? (
          <View style={styles.configCard}>
            <Text style={styles.configDesc}>
              Set the Flask API Base URL (e.g. http://192.168.1.50:5000 or ngrok link) when running on a physical smartphone:
            </Text>
            <TextInput
              style={styles.input}
              value={customUrl}
              onChangeText={setCustomUrl}
              autoCapitalize="none"
            />
            <TouchableOpacity style={styles.saveUrlBtn} onPress={handleSaveUrl}>
              <Text style={styles.saveUrlBtnText}>Save Server URL</Text>
            </TouchableOpacity>
          </View>
        ) : null}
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
    marginBottom: 16,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 20,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#dcfce7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarEmoji: {
    fontSize: 40,
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
  },
  userRole: {
    fontSize: 14,
    color: '#15803d',
    fontWeight: '600',
    marginTop: 2,
  },
  userEmail: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  infoDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    width: '100%',
    marginVertical: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#334155',
    marginLeft: 10,
    fontWeight: '500',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    backgroundColor: '#fef2f2',
  },
  logoutBtnText: {
    color: '#dc2626',
    fontWeight: '700',
    fontSize: 14,
  },
  authCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 20,
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  tabBtnActive: {
    backgroundColor: '#ffffff',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
  },
  tabTextActive: {
    color: '#15803d',
    fontWeight: '800',
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
  },
  authSubmitBtn: {
    backgroundColor: '#15803d',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  authSubmitText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
  configToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  configToggleText: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '600',
  },
  configCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginTop: 8,
    marginBottom: 24,
  },
  configDesc: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 10,
    lineHeight: 18,
  },
  saveUrlBtn: {
    backgroundColor: '#0284c7',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  saveUrlBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
});
