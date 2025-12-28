import axios from 'axios';

// API base URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if exists
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Add timestamp to prevent caching
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now(),
      };
    }
    
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // Handle successful responses
    if (response.data.success === false) {
      return Promise.reject(new Error(response.data.error || 'Request failed'));
    }
    return response.data;
  },
  (error) => {
    // Handle errors
    let errorMessage = 'An error occurred';
    
    if (error.response) {
      // Server responded with error
      const { data, status } = error.response;
      
      errorMessage = data?.error || `Server error (${status})`;
      
      // Handle specific status codes
      if (status === 401) {
        // Unauthorized - clear token and redirect
        localStorage.removeItem('token');
        window.location.href = '/login';
      } else if (status === 429) {
        errorMessage = 'Too many requests. Please try again later.';
      }
    } else if (error.request) {
      // Request made but no response
      errorMessage = 'Network error. Please check your connection.';
    } else {
      // Something else happened
      errorMessage = error.message;
    }
    
    // Show error toast if available
    if (typeof window !== 'undefined' && window.showToast) {
      window.showToast(errorMessage, 'error');
    }
    
    return Promise.reject(new Error(errorMessage));
  }
);

// API Methods

// Artists endpoints
export const artistApi = {
  search: (query, page = 1, limit = 20) =>
    api.get('/artists/search', { params: { q: query, page, limit } }),
  
  getTrending: () =>
    api.get('/artists/trending'),
  
  getDetails: (artistId) =>
    api.get(`/artists/${artistId}`),
};

// Bookings endpoints
export const bookingApi = {
  getAll: (page = 1, perPage = 10) =>
    api.get('/bookings', { params: { page, per_page: perPage } }),
  
  get: (bookingId) =>
    api.get(`/bookings/${bookingId}`),
  
  create: (data) =>
    api.post('/bookings', data),
  
  update: (bookingId, data) =>
    api.put(`/bookings/${bookingId}`, data),
  
  delete: (bookingId) =>
    api.delete(`/bookings/${bookingId}`),
};

// Health check
export const healthCheck = () => api.get('/health');

// Export default instance
export default api;