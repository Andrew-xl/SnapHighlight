// ============================================================
// UI Store - Global UI state
// ============================================================

import { create } from 'zustand';

interface UIState {
  // Toast
  toastMessage: string;
  toastVisible: boolean;

  // Loading
  isLoading: boolean;

  // Onboarding
  hasCompletedOnboarding: boolean;

  // Actions
  showToast: (message: string) => void;
  hideToast: () => void;
  setLoading: (loading: boolean) => void;
  completeOnboarding: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  toastMessage: '',
  toastVisible: false,
  isLoading: false,
  hasCompletedOnboarding: false,

  showToast: (message) => {
    set({ toastMessage: message, toastVisible: true });
    // Auto hide after 2 seconds
    setTimeout(() => {
      set({ toastVisible: false });
    }, 2000);
  },

  hideToast: () => set({ toastVisible: false }),

  setLoading: (isLoading) => set({ isLoading }),

  completeOnboarding: () => set({ hasCompletedOnboarding: true }),
}));
