// ============================================================
// useTimeline Hook - Fetches sessions for Timeline page
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { TimelineCard } from '@/types';
import { MOCK_TIMELINE_CARDS } from '@/constants/mockData';

export function useTimeline() {
  const [cards, setCards] = useState<TimelineCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCards = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      setCards(MOCK_TIMELINE_CARDS);
    } catch (err) {
      setError('Failed to load timeline');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCards();
  }, [fetchCards]);

  const refresh = useCallback(() => {
    fetchCards();
  }, [fetchCards]);

  return {
    cards,
    isLoading,
    error,
    refresh,
  };
}
