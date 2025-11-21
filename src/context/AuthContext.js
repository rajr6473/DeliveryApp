// src/context/AuthContext.js
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

 export const AuthContext = createContext();

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};



export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restore = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (token) {
          const profile = await api.getProfile(token).catch(() => null);
          setUser(profile ?? null);
        }
      } catch (e) {
        console.warn('Auth restore failed', e);
      } finally {
        setLoading(false);
      }
    };
    restore();
  }, []);

  const signInold = async (credentials) => {
    // enable fake <logic 
    // setUser({ role: 'user', name: credentials.email});
    // setUser({ role: 'agent', name: credentials.email});
    setLoading(false);
    const res = await api.login(credentials); // { token: '...' }
    if (!res?.token) throw new Error('Login failed');
    await AsyncStorage.setItem('token', res.token);
    const profile = await api.getProfile(res.token);
    setUser(profile);
  };

  const signIn = async (credentials) => {
    console.log('Signing in with credentials:', credentials);
    setLoading(true);
    try {
      const res = await api.login(credentials);
      console.log('[DEBUG] API response:', res);

      const token = res?.data?.token || res?.token;
      console.log('[DEBUG] Extracted token:', token);
      if (!token) throw new Error(res?.message || 'Login failed: token not received');
      await AsyncStorage.setItem('token', token);

      const userData = res && res.customer ? res.customer : {};
      const userDetails = {
        ...userData,
        role: 'customer',
        name: userData.name,
        email: userData.email,
        customer_id: userData.id,
      };
      console.log('[DEBUG] Fetched user details:', userDetails);
      setUser(userDetails);

      console.log('[DEBUG] User details after login:', userDetails);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.warn('[DEBUG] Login failed:', message);
      setUser(null);
      Alert.alert('Login failed', message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    await AsyncStorage.removeItem('token');
    setUser(null);
  };

  const getToken = async () => await AsyncStorage.getItem('token');

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut, getToken }}>
      {children}
    </AuthContext.Provider>
  );
};
