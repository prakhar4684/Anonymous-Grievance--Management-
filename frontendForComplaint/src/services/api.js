import axios from 'axios';

function normalizeApiBaseUrl(rawUrl) {
  const base = (rawUrl || 'http://localhost:8000/api').trim().replace(/\/+$/, '');
  return base.endsWith('/api') ? base : `${base}/api`;
}

/**
 * Axios instance configured with environment-based Base URL.
 */
const api = axios.create({
  baseURL: normalizeApiBaseUrl(import.meta.env.VITE_API_BASE_URL),
  timeout: 30000,
  headers: {
    'Accept': 'application/json',
  },
});

// Request interceptor: attach appropriate Authorization header based on endpoint
api.interceptors.request.use(
  (config) => {
    const url = config.url || '';
    let token = null;

    if (url.startsWith('/coordinator')) {
      token = localStorage.getItem('coordinator_token');
    } else if (url.startsWith('/institute')) {
      token = localStorage.getItem('institute_token');
    } else if (url.startsWith('/admin')) {
      token = localStorage.getItem('admin_token');
    } else {
      token =
        localStorage.getItem('institute_token') ||
        localStorage.getItem('coordinator_token') ||
        localStorage.getItem('admin_token');
    }

    if (token && token !== 'undefined' && token !== 'null' && token.trim() !== '') {
      config.headers.Authorization = `Bearer ${token.trim()}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for unified error formatting
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    let customMessage = 'An unexpected error occurred. Please try again.';
    
    if (error.response) {
      if (error.response.status === 401) {
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
        customMessage = error.response.data?.message || 'Session expired or unauthorized. Please sign in as admin again.';
      } else {
        customMessage = error.response.data?.message || 
                        error.response.data?.error || 
                        `Server returned status ${error.response.status}`;
      }
    } else if (error.request) {
      customMessage = 'Unable to reach backend server. Please verify your connection or ensure backend is running.';
    } else {
      customMessage = error.message;
    }

    const enhancedError = new Error(customMessage);
    enhancedError.originalError = error;
    enhancedError.statusCode = error.response?.status;
    enhancedError.responseData = error.response?.data;

    return Promise.reject(enhancedError);
  }
);

export default api;
