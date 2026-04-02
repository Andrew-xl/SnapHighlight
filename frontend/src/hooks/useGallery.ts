// ============================================================
// useGallery Hook - Fetches captures for a session's gallery
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { Capture } from '@/types';
import { MOCK_CAPTURES } from '@/constants/mockData';

export function useGallery(sessionId: string) {
  const [captures, setCaptures] = useState<Capture[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCaptures = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 200));

      const sessionCaptures = MOCK_CAPTURES.filter(c => c.sessionId === sessionId);
      setCaptures(sessionCaptures);
    } catch (err) {
      setError('Failed to load gallery');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    if (sessionId) {
      fetchCaptures();
    }
  }, [sessionId, fetchCaptures]);

  const goToCapture = useCallback((index: number) => {
    if (index >= 0 && index < captures.length) {
      setCurrentIndex(index);
    }
  }, [captures.length]);

  const nextCapture = useCallback(() => {
    goToCapture(currentIndex + 1);
  }, [currentIndex, goToCapture]);

  const prevCapture = useCallback(() => {
    goToCapture(currentIndex - 1);
  }, [currentIndex, goToCapture]);

  return {
    captures,
    currentIndex,
    currentCapture: captures[currentIndex] || null,
    isLoading,
    error,
    goToCapture,
    nextCapture,
    prevCapture,
    hasNext: currentIndex < captures.length - 1,
    hasPrev: currentIndex > 0,
    refresh: fetchCaptures,
  };
}
