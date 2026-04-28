import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' }
});

// Request Interceptor: Automatically inject the token from LocalStorage
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('cyberguard_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response Interceptor: Unified Error Handling
apiClient.interceptors.response.use(
  (response) => response.data, // Strip the 'data' wrapper from Axios
  (error) => {
    if (error.response?.status === 401) {
      // If token is invalid/expired, boot the user to login
      localStorage.removeItem('cyberguard_token');
      localStorage.removeItem('cyberguard_user');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || { message: 'Network Error' });
  }
);

export default apiClient;