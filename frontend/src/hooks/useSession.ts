// ============================================================
// useSession Hook - Fetches single session and its captures
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { Session, Capture } from '@/types';
import { MOCK_SESSIONS, MOCK_CAPTURES } from '@/constants/mockData';

export function useSession(sessionId: string) {
  const [session, setSession] = useState<Session | null>(null);
  const [captures, setCaptures] = useState<Capture[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSession = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));

      const foundSession = MOCK_SESSIONS.find(s => s.id === sessionId);
      if (!foundSession) {
        setError('Session not found');
        return;
      }

      setSession(foundSession);
      setCaptures(MOCK_CAPTURES.filter(c => c.sessionId === sessionId));
    } catch (err) {
      setError('Failed to load session');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    if (sessionId) {
      fetchSession();
    }
  }, [sessionId, fetchSession]);

  return {
    session,
    captures,
    isLoading,
    error,
    refresh: fetchSession,
  };
}
