import axios from 'axios';

// API Base URL configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('adminToken');
      window.location.href = '/';
    }
    
    // Network error
    if (!error.response) {
      console.error('Network Error:', error.message);
      throw new Error('Server bilan aloqa yo\'qoldi. Internetni tekshiring.');
    }
    
    // Server error
    const message = error.response?.data?.message || 'Server xatosi yuz berdi';
    throw new Error(message);
  }
);

export default apiClient;
export { API_BASE_URL };