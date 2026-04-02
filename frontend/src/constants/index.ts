// ============================================================
// App Constants
// ============================================================

export const APP_NAME = 'SnapHighlight';
export const APP_VERSION = '1.0.0';

// Session grouping: captures within this time window (ms) go to same session
export const SESSION_GROUP_WINDOW_MS = 2 * 60 * 60 * 1000; // 2 hours

// Storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_INFO: 'user_info',
  ONBOARDING_COMPLETED: 'onboarding_completed',
  LAST_SESSION_ID: 'last_session_id',
} as const;

// API Endpoints (reserved for future backend)
export const API_BASE_URL = 'https://api.snaphighlight.app';

export const API_ENDPOINTS = {
  // Auth
  AUTH_LOGIN: '/auth/login',
  AUTH_REGISTER: '/auth/register',
  AUTH_APPLE: '/auth/apple',
  AUTH_REFRESH: '/auth/refresh',
  AUTH_LOGOUT: '/auth/logout',

  // User
  USER_PROFILE: '/user/profile',

  // Sessions
  SESSIONS: '/sessions',
  SESSION_BY_ID: (id: string) => `/sessions/${id}`,

  // Captures
  CAPTURES: '/captures',
  CAPTURE_BY_ID: (id: string) => `/captures/${id}`,
  UPLOAD_SIGNATURE: '/captures/upload-signature',

  // Sync
  SYNC: '/sync',
  SYNC_STATUS: '/sync/status',
} as const;

// File paths
export const MOCK_IMAGES_BASE = '../../../1.0mock可使用相机实拍或截图图片';

// Default time formats
export const TIME_FORMATS = {
  TIME_AGO_NOW: 'just now',
  TIME_AGO_MINUTES: (m: number) => `${m} min ago`,
  TIME_AGO_HOURS: (h: number) => `${h}h ago`,
  TIME_AGO_DAYS: (d: number) => `${d}d ago`,
} as const;

// Animation durations (ms)
export const ANIMATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
  SPRING: 400,
} as const;

// UI Layout
export const LAYOUT = {
  SCREEN_PADDING_H: 24,
  SCREEN_PADDING_V: 16,
  CARD_ASPECT_RATIO: '4/3',
  PHOTO_STACK_OFFSET_X: 12,
  PHOTO_STACK_OFFSET_Y: 8,
  FAB_SIZE: 64,
  FAB_BOTTOM_OFFSET: 40,
  SHUTTER_SIZE: 80,
  SHUTTER_INNER_SIZE: 62,
  BOTTOM_SAFE_AREA: 34,
} as const;

// Mark / Drawing
export const MARK_CONFIG = {
  DEFAULT_STROKE_COLOR: '#ffe171',
  DEFAULT_STROKE_WIDTH: 4,
  MIN_STROKE_WIDTH: 2,
  MAX_STROKE_WIDTH: 12,
} as const;

// Capture
export const CAPTURE_CONFIG = {
  IMAGE_QUALITY: 0.8,
  MAX_IMAGE_SIZE: 2048,
} as const;
