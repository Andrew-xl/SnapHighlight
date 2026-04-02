// ============================================================
// Core Domain Types
// ============================================================

export type SyncStatus = 'pending' | 'syncing' | 'synced' | 'failed';
export type SourceType = 'camera' | 'album';

// ============================================================
// User / Auth
// ============================================================
export interface User {
  id: string;
  email?: string;
  name?: string;
  avatarUrl?: string;
  createdAt: string;
}

// ============================================================
// Capture
// ============================================================
export interface Capture {
  id: string;
  sessionId: string;
  sourceType: SourceType;
  originalLocalPath: string;
  markedLocalPath?: string;
  width?: number;
  height?: number;
  createdAt: string;
  syncStatus: SyncStatus;
  remoteId?: string;
}

export interface MarkStroke {
  id: string;
  captureId: string;
  color: string;
  width: number;
  points: Point[];
  createdAt: string;
}

export interface Point {
  x: number;
  y: number;
  pressure?: number;
}

// ============================================================
// Session
// ============================================================
export interface Session {
  id: string;
  title: string;
  startedAt: string;
  endedAt?: string;
  coverCaptureId?: string;
  coverCapturePath?: string;
  captureCount: number;
  summary?: string;
  tags?: string[];
  syncStatus: SyncStatus;
  remoteId?: string;
}

// ============================================================
// Timeline Card
// ============================================================
export interface TimelineCard {
  id: string;
  sessionId: string;
  coverImagePath: string;
  summary: string;
  tags: string[];
  timeAgo: string;
  captureCount: number;
  hasInsight: boolean;
}

// ============================================================
// Navigation Params
// ============================================================
export type RootStackParamList = {
  '(auth)': undefined;
  '(app)': undefined;
};

export type AuthStackParamList = {
  welcome: undefined;
  login: undefined;
  'email-login': undefined;
  'email-register': undefined;
};

export type AppStackParamList = {
  capture: undefined;
  'mark/[captureId]': { captureId: string };
  timeline: undefined;
  'session/[sessionId]': { sessionId: string };
  'gallery/[sessionId]': { sessionId: string };
};

// ============================================================
// API Response Types (for future backend)
// ============================================================
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// ============================================================
// Store Types
// ============================================================
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
  isLoading: boolean;
}

export interface CaptureState {
  currentCaptureId: string | null;
  currentCapture: Capture | null;
  markStrokes: MarkStroke[];
  isDrawing: boolean;
}

export interface UIState {
  isToastVisible: boolean;
  toastMessage: string;
  isLoading: boolean;
  hasCompletedOnboarding: boolean;
}
