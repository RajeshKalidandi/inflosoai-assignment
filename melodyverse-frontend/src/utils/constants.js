// App configuration constants
export const APP_CONFIG = {
  NAME: 'MelodyVerse',
  TAGLINE: 'Your Music, Your Universe',
  VERSION: '1.0.0',
  DESCRIPTION: 'A modern music streaming platform that brings your favorite tunes to life',
};

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    PROFILE: '/auth/me',
    CHANGE_PASSWORD: '/auth/change-password',
    VALIDATE: '/auth/validate',
  },
  PROTECTED: {
    DASHBOARD: '/protected/dashboard',
    PROFILE: '/protected/profile',
    USERS: '/protected/users',
  },
  HEALTH: '/health',
};

// Local storage keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  REMEMBER_ME: 'rememberMe',
  USER_PREFERENCES: 'userPreferences',
  THEME: 'theme',
};

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/signup',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  FORGOT_PASSWORD: '/forgot-password',
};

// Form validation constants
export const VALIDATION_RULES = {
  USERNAME: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 30,
    PATTERN: /^[a-zA-Z0-9_]+$/,
  },
  PASSWORD: {
    MIN_LENGTH: 8,
    MAX_LENGTH: 128,
    PATTERN: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
  },
  NAME: {
    MAX_LENGTH: 50,
  },
  BIO: {
    MAX_LENGTH: 500,
  },
};

// UI constants
export const UI_CONFIG = {
  ANIMATION_DURATION: 300,
  TOAST_DURATION: 4000,
  DEBOUNCE_DELAY: 300,
  SKELETON_ITEMS: 6,
};

// Theme colors (matching Tailwind config)
export const THEME_COLORS = {
  PRIMARY: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',
    600: '#9333ea',
    700: '#7c3aed',
    800: '#6b21a8',
    900: '#581c87',
  },
  SECONDARY: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },
};

// Error messages
export const ERROR_MESSAGES = {
  NETWORK: 'Network error. Please check your connection and try again.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'Access denied. Please contact support if you believe this is an error.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Something went wrong on our end. Please try again later.',
  VALIDATION: 'Please check your input and try again.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
};

// Success messages
export const SUCCESS_MESSAGES = {
  LOGIN: 'Welcome back! You have been successfully logged in.',
  REGISTER: 'Account created successfully! Welcome to MelodyVerse!',
  LOGOUT: 'You have been logged out successfully.',
  PROFILE_UPDATED: 'Your profile has been updated successfully.',
  PASSWORD_CHANGED: 'Your password has been changed successfully.',
};

// Features flags (for enabling/disabling features)
export const FEATURES = {
  REMEMBER_ME: true,
  FORGOT_PASSWORD: true,
  EMAIL_VERIFICATION: false, // Simulated for now
  SOCIAL_LOGIN: false,
  TWO_FACTOR_AUTH: false,
  PROFILE_PICTURES: true,
  DARK_MODE: false, // Can be implemented later
};

// File upload constants
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.webp'],
};