// ============================================================
// Session Store - Session management state
// ============================================================

import { create } from 'zustand';
import { Session, Capture } from '@/types';

interface SessionState {
  // Current session
  currentSession: Session | null;
  currentSessionCaptures: Capture[];

  // All sessions (for timeline)
  sessions: Session[];

  // Actions
  setCurrentSession: (session: Session | null) => void;
  setCurrentSessionCaptures: (captures: Capture[]) => void;
  setSessions: (sessions: Session[]) => void;
  addSession: (session: Session) => void;
  updateSession: (id: string, updates: Partial<Session>) => void;

  // Reset
  reset: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  currentSession: null,
  currentSessionCaptures: [],
  sessions: [],

  setCurrentSession: (session) => set({ currentSession: session }),

  setCurrentSessionCaptures: (captures) =>
    set({ currentSessionCaptures: captures }),

  setSessions: (sessions) => set({ sessions }),

  addSession: (session) =>
    set((state) => ({
      sessions: [session, ...state.sessions],
    })),

  updateSession: (id, updates) =>
    set((state) => ({
      sessions: state.sessions.map((s) =>
        s.id === id ? { ...s, ...updates } : s
      ),
      currentSession:
        state.currentSession?.id === id
          ? { ...state.currentSession, ...updates }
          : state.currentSession,
    })),

  reset: () =>
    set({
      currentSession: null,
      currentSessionCaptures: [],
      sessions: [],
    }),
}));
