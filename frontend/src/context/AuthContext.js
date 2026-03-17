import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

console.log('🔧 AuthContext API URL:', API_URL);

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Add token to requests if it exists
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    setLoading(false);
  }, [token]);

  const sendOTP = async (mobileNumber) => {
    try {
      console.log(`📞 Sending OTP to: ${mobileNumber}`);
      console.log(`🚀 Making POST request to: ${API_URL}/auth/send-otp`);
      
      // Test if backend is reachable first
      try {
        await api.get('/test');
        console.log('✅ Backend is reachable');
      } catch (testError) {
        console.error('❌ Backend test failed:', testError.message);
        toast.error('Cannot connect to server. Please check if backend is running.');
        return null;
      }
      
      const response = await api.post('/auth/send-otp', {
        mobileNumber
      });

      console.log('✅ Response received:', response.data);

      if (response.data.success) {
        toast.success('OTP sent successfully!');
        return response.data.debug?.otp || true;
      }
    } catch (error) {
      console.error('❌ Send OTP error:', error);
      
      if (error.code === 'ECONNABORTED') {
        toast.error('Request timeout. Server is not responding.');
      } else if (error.response) {
        // Server responded with error
        toast.error(error.response.data?.message || 'Failed to send OTP');
      } else if (error.request) {
        // Request made but no response
        toast.error('No response from server. Is backend running?');
        console.error('No response received. Make sure backend is running on port 5000');
      } else {
        toast.error('Failed to send OTP');
      }
      return null;
    }
  };

  const loginWithOTP = async (mobileNumber, otp) => {
    try {
      console.log(`🚀 Verifying OTP at: ${API_URL}/auth/verify-otp`);
      
      const response = await api.post('/auth/verify-otp', {
        mobileNumber,
        otp
      });

      console.log('✅ Verification response:', response.data);

      if (response.data.success) {
        setUser(response.data.user);
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
        api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        toast.success('Login successful!');
        return true;
      }
    } catch (error) {
      console.error('❌ Login error:', error);
      toast.error(error.response?.data?.message || 'Login failed');
      return false;
    }
  };

  const adminLogin = async (email, password) => {
    try {
      console.log(`🚀 Admin login at: ${API_URL}/auth/admin/login`);
      
      const response = await api.post('/auth/admin/login', {
        email,
        password
      });

      console.log('✅ Admin login response:', response.data);

      if (response.data.success) {
        setUser(response.data.user);
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
        api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        toast.success('Admin login successful!');
        return true;
      }
    } catch (error) {
      console.error('❌ Admin login error:', error);
      toast.error(error.response?.data?.message || 'Login failed');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    toast.success('Logged out successfully');
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await api.put('/auth/profile', profileData);
      
      if (response.data.success) {
        setUser(response.data.user);
        toast.success('Profile updated successfully');
        return true;
      }
    } catch (error) {
      console.error('❌ Profile update error:', error);
      toast.error(error.response?.data?.message || 'Failed to update profile');
      return false;
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      loading,
      loginWithOTP,
      sendOTP,
      adminLogin,
      logout,
      updateProfile,
      isAdmin: user?.role === 'admin',
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};