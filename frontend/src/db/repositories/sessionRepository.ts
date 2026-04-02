// ============================================================
// Session Repository - Reserved for SQLite implementation
// ============================================================

import { Session } from '@/types';

/*
Repository interface to be implemented when SQLite is ready:

export interface ISessionRepository {
  create(session: Omit<Session, 'id'>): Promise<Session>;
  getById(id: string): Promise<Session | null>;
  getAll(): Promise<Session[]>;
  update(id: string, updates: Partial<Session>): Promise<Session>;
  delete(id: string): Promise<void>;
  getRecentSessions(limit?: number): Promise<Session[]>;
}

For now, using mock data from services/api/sessions.ts
*/

import { MOCK_SESSIONS } from '@/constants/mockData';

export class SessionRepository {
  // Placeholder - will use mock data for MVP
  async findAll(): Promise<Session[]> {
    return MOCK_SESSIONS;
  }

  async findById(id: string): Promise<Session | null> {
    return MOCK_SESSIONS.find(s => s.id === id) || null;
  }

  async create(session: Partial<Session>): Promise<Session> {
    const newSession: Session = {
      id: `session-${Date.now()}`,
      title: session.title || 'Untitled Session',
      startedAt: new Date().toISOString(),
      captureCount: 0,
      syncStatus: 'pending',
      ...session,
    };
    return newSession;
  }

  async update(id: string, updates: Partial<Session>): Promise<Session> {
    const session = await this.findById(id);
    if (!session) throw new Error('Session not found');
    return { ...session, ...updates };
  }
}

export const sessionRepository = new SessionRepository();
