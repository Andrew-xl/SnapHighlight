// ============================================================
// Auth API - Reserved for future backend
// ============================================================

import { get, post } from './client';
import { API_ENDPOINTS } from '@/constants';
import { User } from '@/types';

// ============================================================
// Mock Implementations (MVP)
// ============================================================

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

// Mock login - bypasses actual API
export async function loginMock(request: LoginRequest): Promise<AuthResponse> {
  // In MVP, handled by store's mockLogin
  return {
    user: {
      id: 'mock-user-001',
      email: request.email,
      name: request.email.split('@')[0],
      createdAt: new Date().toISOString(),
    },
    token: `mock-token-${Date.now()}`,
    refreshToken: `mock-refresh-${Date.now()}`,
  };
}

export async function registerMock(request: RegisterRequest): Promise<AuthResponse> {
  return {
    user: {
      id: `user-${Date.now()}`,
      email: request.email,
      name: request.name,
      createdAt: new Date().toISOString(),
    },
    token: `mock-token-${Date.now()}`,
    refreshToken: `mock-refresh-${Date.now()}`,
  };
}

export async function logoutMock(): Promise<void> {
  // No-op for mock
}

// ============================================================
// Real API (for future backend)
// ============================================================

export async function login(request: LoginRequest): Promise<AuthResponse> {
  return post<AuthResponse>(API_ENDPOINTS.AUTH_LOGIN, request);
}

export async function register(request: RegisterRequest): Promise<AuthResponse> {
  return post<AuthResponse>(API_ENDPOINTS.AUTH_REGISTER, request);
}

export async function logout(): Promise<void> {
  return post<void>(API_ENDPOINTS.AUTH_LOGOUT);
}

export async function refreshToken(refreshToken: string): Promise<{ token: string }> {
  return post<{ token: string }>(API_ENDPOINTS.AUTH_REFRESH, { refreshToken });
}

export async function getProfile(): Promise<User> {
  return get<User>(API_ENDPOINTS.USER_PROFILE);
}
