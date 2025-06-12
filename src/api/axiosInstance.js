// src/api/axiosInstance.js
import axios from 'axios';

// Create Axios instance
const axiosInstance = axios.create({
  baseURL: 'https://fake-ecommerce-app-api.onrender.com/', // Change to your API base URL
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (optional)
axiosInstance.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor (optional)
axiosInstance.interceptors.response.use(
  (response) => response.data, // Automatically unwrap response.data
  (error) => {
    // Centralized error handling
    console.error('API Error:', error);
    // You can show toast notifications here if you want
    return Promise.reject(error);
  }
);

export default axiosInstance;
