// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
    PROFILE: '/api/auth/profile',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
    RESET_PASSWORD: '/api/auth/reset-password',
  },
  
  // Security Features
  ALERTS: '/api/alerts',
  INCIDENTS: '/api/incidents',
  THREATS: '/api/threats',
  PROTECTION: '/api/protection',
  
  // AI Features
  AI: {
    CHAT: '/api/ai/chat',
    ANALYSIS: '/api/ai/analysis',
    RECOMMENDATIONS: '/api/ai/recommendations',
  },
  
  // Dashboard
  DASHBOARD: '/api/dashboard',
  STATISTICS: '/api/statistics',
  
  // Compliance
  COMPLIANCE: '/api/compliance',
  AUDIT: '/api/audit',
};

// Application Constants
export const APP_NAME = 'CyberGuard AI';
export const APP_VERSION = '1.0.0';

// UI Constants
export const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
};

// Security Levels
export const SECURITY_LEVELS = {
  LOW: { value: 'low', color: 'green', label: 'Low Risk' },
  MEDIUM: { value: 'medium', color: 'yellow', label: 'Medium Risk' },
  HIGH: { value: 'high', color: 'orange', label: 'High Risk' },
  CRITICAL: { value: 'critical', color: 'red', label: 'Critical Risk' },
};

// User Roles
export const USER_ROLES = {
  ADMIN: 'admin',
  ANALYST: 'analyst',
  VIEWER: 'viewer',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'cyberguard_token',
  USER: 'cyberguard_user',
  THEME: 'cyberguard_theme',
  PREFERENCES: 'cyberguard_preferences',
};

// Validation Rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^\+?[\d\s-()]+$/,
};

export default {
  API_BASE_URL,
  API_ENDPOINTS,
  APP_NAME,
  APP_VERSION,
  THEME_MODES,
  SECURITY_LEVELS,
  USER_ROLES,
  STORAGE_KEYS,
  VALIDATION,
};
