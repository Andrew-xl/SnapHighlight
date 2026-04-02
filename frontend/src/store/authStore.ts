// ============================================================
// Auth Store - User authentication state
// ============================================================

import { create } from 'zustand';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;

  // Actions
  setUser: (user: User | null) => void;
  login: (user: User, token: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  setToken: (token: string | null) => void;
}

// Mock login for MVP (no backend)
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  token: null,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  login: (user, token) =>
    set({
      user,
      token,
      isAuthenticated: true,
      isLoading: false,
    }),

  logout: () =>
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    }),

  setLoading: (isLoading) => set({ isLoading }),

  setToken: (token) => set({ token }),
}));

// Mock auth actions for MVP
export async function mockLogin(email: string, password: string): Promise<{ user: User; token: string }> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // Mock user for demo
  const user: User = {
    id: 'user-mock-001',
    email,
    name: email.split('@')[0],
    createdAt: new Date().toISOString(),
  };

  const token = `mock-jwt-token-${Date.now()}`;

  useAuthStore.getState().login(user, token);
  return { user, token };
}

export async function mockAppleLogin(): Promise<{ user: User; token: string }> {
  await new Promise(resolve => setTimeout(resolve, 1200));

  const user: User = {
    id: 'user-apple-001',
    name: 'Apple User',
    createdAt: new Date().toISOString(),
  };

  const token = `mock-apple-token-${Date.now()}`;

  useAuthStore.getState().login(user, token);
  return { user, token };
}

export async function mockRegister(email: string, password: string, name: string): Promise<{ user: User; token: string }> {
  await new Promise(resolve => setTimeout(resolve, 1000));

  const user: User = {
    id: `user-${Date.now()}`,
    email,
    name,
    createdAt: new Date().toISOString(),
  };

  const token = `mock-register-token-${Date.now()}`;

  useAuthStore.getState().login(user, token);
  return { user, token };
}
