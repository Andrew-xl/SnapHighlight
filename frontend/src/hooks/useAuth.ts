// ============================================================
// useAuth Hook
// ============================================================

import { useAuthStore } from '@/store';
import { mockLogin, mockAppleLogin, mockRegister } from '@/store/authStore';

export function useAuth() {
  const { user, isAuthenticated, isLoading, login, logout, setLoading } = useAuthStore();

  return {
    user,
    isAuthenticated,
    isLoading,
    login: mockLogin,
    appleLogin: mockAppleLogin,
    register: mockRegister,
    logout,
    setLoading,
  };
}
