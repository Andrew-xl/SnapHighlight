// ============================================================
// Session Service - Session management logic
// ============================================================

import { SESSION_GROUP_WINDOW_MS } from '@/constants';
import { Session, Capture } from '@/types';
import { MOCK_SESSIONS, MOCK_CAPTURES } from '@/constants/mockData';

let sessions: Session[] = [...MOCK_SESSIONS];
let captures: Capture[] = [...MOCK_CAPTURES];

// Get all sessions
export async function getAllSessions(): Promise<Session[]> {
  // Sort by most recent first
  return [...sessions].sort(
    (a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime()
  );
}

// Get session by ID
export async function getSessionById(sessionId: string): Promise<Session | null> {
  return sessions.find(s => s.id === sessionId) || null;
}

// Get captures for session
export async function getSessionCaptures(sessionId: string): Promise<Capture[]> {
  return captures.filter(c => c.sessionId === sessionId);
}

// Create new session
export async function createSession(title?: string): Promise<Session> {
  const newSession: Session = {
    id: `session-${Date.now()}`,
    title: title || 'New Session',
    startedAt: new Date().toISOString(),
    captureCount: 0,
    syncStatus: 'pending',
  };

  sessions = [newSession, ...sessions];
  return newSession;
}

// Add capture to session
export async function addCaptureToSession(
  sessionId: string,
  capture: Omit<Capture, 'sessionId'>
): Promise<Capture> {
  const newCapture: Capture = {
    ...capture,
    sessionId,
  };

  captures = [...captures, newCapture];

  // Update session capture count
  const session = sessions.find(s => s.id === sessionId);
  if (session) {
    session.captureCount = captures.filter(c => c.sessionId === sessionId).length;
    if (!session.coverCapturePath) {
      session.coverCapturePath = capture.originalLocalPath;
    }
    sessions = [...sessions];
  }

  return newCapture;
}

// Find session to add capture to (within 2-hour window)
export async function findOrCreateSession(): Promise<Session> {
  const now = Date.now();

  // Find recent session
  const recentSession = sessions.find(s => {
    const lastActivity = new Date(s.endedAt || s.startedAt).getTime();
    return now - lastActivity < SESSION_GROUP_WINDOW_MS;
  });

  if (recentSession) {
    return recentSession;
  }

  // Create new session
  return createSession();
}

// Update session
export async function updateSession(
  sessionId: string,
  updates: Partial<Session>
): Promise<Session> {
  const index = sessions.findIndex(s => s.id === sessionId);
  if (index === -1) throw new Error('Session not found');

  sessions[index] = { ...sessions[index], ...updates };
  return sessions[index];
}

// End session
export async function endSession(sessionId: string): Promise<Session> {
  return updateSession(sessionId, { endedAt: new Date().toISOString() });
}

// Get or create capture for new photo
export async function createCaptureFromAsset(
  asset: { uri: string; width: number; height: number },
  sourceType: 'camera' | 'album'
): Promise<{ session: Session; capture: Capture }> {
  // Find or create session
  const session = await findOrCreateSession();

  // Create capture
  const capture = await addCaptureToSession(session.id, {
    id: `capture-${Date.now()}`,
    sourceType,
    originalLocalPath: asset.uri,
    width: asset.width,
    height: asset.height,
    createdAt: new Date().toISOString(),
    syncStatus: 'pending',
  });

  return { session, capture };
}
