// eslint-disable-next-line no-unused-vars
import api from './api';
import { jwtDecode } from 'jwt-decode';

// Mock authentication functions (replace with real API calls)
export const authService = {
  // Login user
  login: async (email, password) => {
    try {
      // MOCK API CALL - Replace with real backend
      // const response = await api.post('/auth/login', { email, password });
      
      // Mock response for demo purposes
      if (email === 'demo@example.com' && password === 'password123') {
        const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjM0NSIsImVtYWlsIjoiZGVtb0BleGFtcGxlLmNvbSIsInVzZXJuYW1lIjoiZGVtb3VzZXIiLCJpYXQiOjE2MTYyMzkwMjIsImV4cCI6OTk5OTk5OTk5OX0.Xm8JKHLqKQp_7x9Y5kN_wC9ZGKqPNxYvQ_jqH5Kj3aE';
        const mockUser = {
          id: '12345',
          email: 'demo@example.com',
          username: 'demouser',
        };
        
        return {
          token: mockToken,
          user: mockUser,
        };
      } else {
        throw new Error('Invalid credentials');
      }
      
      // Real implementation:
      // return response.data;
    } catch (error) {
      throw error.response?.data?.message || error.message || 'Login failed';
    }
  },

  // Register user
  // eslint-disable-next-line no-unused-vars
  register: async (username, email, password) => {
    try {
      // MOCK API CALL - Replace with real backend
      // const response = await api.post('/auth/register', { username, email, password });
      
      // Mock response for demo purposes
      const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjM0NSIsImVtYWlsIjoiZGVtb0BleGFtcGxlLmNvbSIsInVzZXJuYW1lIjoiZGVtb3VzZXIiLCJpYXQiOjE2MTYyMzkwMjIsImV4cCI6OTk5OTk5OTk5OX0.Xm8JKHLqKQp_7x9Y5kN_wC9ZGKqPNxYvQ_jqH5Kj3aE';
      const mockUser = {
        id: '12345',
        email: email,
        username: username,
      };
      
      return {
        token: mockToken,
        user: mockUser,
      };
      
      // Real implementation:
      // return response.data;
    } catch (error) {
      throw error.response?.data?.message || error.message || 'Registration failed';
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Get current user from token
  getCurrentUser: () => {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
      const decoded = jwtDecode(token);
      // Check if token is expired
      if (decoded.exp * 1000 < Date.now()) {
        authService.logout();
        return null;
      }
      return decoded;
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      authService.logout();
      return null;
    }
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    if (!token) return false;

    try {
      const decoded = jwtDecode(token);
      return decoded.exp * 1000 > Date.now();
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      return false;
    }
  },

  // Get stored token
  getToken: () => {
    return localStorage.getItem('token');
  },

  // Update user profile
  updateProfile: async (userData) => {
    try {
      // MOCK API CALL - Replace with real backend
      // const response = await api.put('/auth/profile', userData);
      
      // Mock response
      const currentUser = JSON.parse(localStorage.getItem('user'));
      const updatedUser = { ...currentUser, ...userData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      return updatedUser;
      
      // Real implementation:
      // return response.data;
    } catch (error) {
      throw error.response?.data?.message || error.message || 'Profile update failed';
    }
  },
};