// ============================================================
// Sessions API - Reserved for future backend
// ============================================================

import { get, post, put, del } from './client';
import { API_ENDPOINTS } from '@/constants';
import { Session, PaginatedResponse } from '@/types';
import { MOCK_SESSIONS } from '@/constants/mockData';

// ============================================================
// Mock Implementations (MVP)
// ============================================================

export async function getSessionsMock(): Promise<Session[]> {
  return MOCK_SESSIONS;
}

export async function getSessionByIdMock(sessionId: string): Promise<Session | null> {
  return MOCK_SESSIONS.find(s => s.id === sessionId) || null;
}

export async function createSessionMock(session: Partial<Session>): Promise<Session> {
  return {
    id: `session-${Date.now()}`,
    title: session.title || 'New Session',
    startedAt: new Date().toISOString(),
    captureCount: 0,
    syncStatus: 'pending',
    ...session,
  } as Session;
}

export async function updateSessionMock(
  sessionId: string,
  updates: Partial<Session>
): Promise<Session> {
  const session = MOCK_SESSIONS.find(s => s.id === sessionId);
  if (!session) throw new Error('Session not found');
  return { ...session, ...updates };
}

// ============================================================
// Real API (for future backend)
// ============================================================

export async function getSessions(
  page = 1,
  pageSize = 20
): Promise<PaginatedResponse<Session>> {
  return get<PaginatedResponse<Session>>(
    `${API_ENDPOINTS.SESSIONS}?page=${page}&pageSize=${pageSize}`
  );
}

export async function getSessionById(sessionId: string): Promise<Session> {
  return get<Session>(API_ENDPOINTS.SESSION_BY_ID(sessionId));
}

export async function createSession(session: Partial<Session>): Promise<Session> {
  return post<Session>(API_ENDPOINTS.SESSIONS, session);
}

export async function updateSession(
  sessionId: string,
  updates: Partial<Session>
): Promise<Session> {
  return put<Session>(API_ENDPOINTS.SESSION_BY_ID(sessionId), updates);
}

export async function deleteSession(sessionId: string): Promise<void> {
  return del(API_ENDPOINTS.SESSION_BY_ID(sessionId));
}
