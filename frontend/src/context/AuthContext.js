// context/AuthContext.js - Global user state

import React, { createContext, useContext, useState } from 'react';
import API from '../utils/api';

const AuthContext = createContext();
// Provides user info and auth functions to the app
export function AuthProvider({ children }) {
  // Load user from localStorage if available
  const saved      = localStorage.getItem('vc_user');
  
  const [user, setUser]       = useState(saved ? JSON.parse(saved) : null);
  const [loading, setLoading] = useState(false);

  function saveUser(data) {
    setUser(data);
    localStorage.setItem('vc_user', JSON.stringify(data));
  }
// Login and register functions call the API and handle responses
  async function login(email, password) {
    // Call API to authenticate and get user data + token
    setLoading(true);
    try {
      const { data } = await API.post('/auth/login', { email, password });
      saveUser(data);
      // data should contain user info and token
    // If successful, user state is updated and stored in localStorage
      return { success: true };
    } catch (err) {
      console.log('Login error:', err);
      return { success: false, message: err.response?.data?.message || 'Login failed' };
    } finally { setLoading(false); }
  }

  async function register(firstName, lastName, email, password) {
    //
    setLoading(true);
    try {
      const { data } = await API.post('/auth/register', { firstName, lastName, email, password });
      saveUser(data);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Registration failed' };
    } finally { setLoading(false); }
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('vc_user');
  }

  function updateUser(newData) {
    const merged = { ...user, ...newData };
    setUser(merged);
    localStorage.setItem('vc_user', JSON.stringify(merged));
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() { return useContext(AuthContext); }
