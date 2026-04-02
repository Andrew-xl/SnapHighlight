// ============================================================
// Capture Store - Current capture context & mark state
// ============================================================

import { create } from 'zustand';
import { Capture, MarkStroke, Point } from '@/types';

interface CaptureState {
  // Current capture
  currentCapture: Capture | null;
  currentSessionId: string | null;

  // Mark strokes
  strokes: MarkStroke[];
  currentStroke: Point[];
  isDrawing: boolean;

  // Actions
  setCurrentCapture: (capture: Capture | null) => void;
  setCurrentSessionId: (sessionId: string | null) => void;

  // Mark actions
  startStroke: (point: Point) => void;
  addPointToStroke: (point: Point) => void;
  endStroke: () => void;
  undoLastStroke: () => void;
  clearStrokes: () => void;

  // Reset
  reset: () => void;
}

const initialState = {
  currentCapture: null,
  currentSessionId: null,
  strokes: [],
  currentStroke: [],
  isDrawing: false,
};

export const useCaptureStore = create<CaptureState>((set, get) => ({
  ...initialState,

  setCurrentCapture: (capture) => set({ currentCapture: capture }),

  setCurrentSessionId: (sessionId) => set({ currentSessionId: sessionId }),

  startStroke: (point) =>
    set({
      isDrawing: true,
      currentStroke: [point],
    }),

  addPointToStroke: (point) =>
    set((state) => ({
      currentStroke: [...state.currentStroke, point],
    })),

  endStroke: () => {
    const { currentStroke, currentCapture } = get();
    if (currentStroke.length < 2 || !currentCapture) return;

    const newStroke: MarkStroke = {
      id: `stroke-${Date.now()}`,
      captureId: currentCapture.id,
      color: '#ffe171', // tertiary gold
      width: 4,
      points: currentStroke,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      strokes: [...state.strokes, newStroke],
      currentStroke: [],
      isDrawing: false,
    }));
  },

  undoLastStroke: () =>
    set((state) => ({
      strokes: state.strokes.slice(0, -1),
    })),

  clearStrokes: () => set({ strokes: [] }),

  reset: () => set(initialState),
}));
