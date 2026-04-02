// ============================================================
// Mock Data for MVP
// Images from src/assets/mock/ (ASCII paths)
// ============================================================

import { Session, Capture, TimelineCard, MarkStroke } from '@/types';

// Mock images - ASCII paths only for reliability
export const MOCK_ASSETS = {
  1: require('../assets/mock/mock1.jpg'),
  2: require('../assets/mock/mock2.jpg'),
  3: require('../assets/mock/mock3.jpg'),
  4: require('../assets/mock/mock4.jpg'),
  5: require('../assets/mock/mock5.jpg'),
  6: require('../assets/mock/mock6.jpg'),
  7: require('../assets/mock/mock7.jpg'),
  8: require('../assets/mock/mock8.jpg'),
};

export const MOCK_ASSET_KEYS = [1, 2, 3, 4, 5, 6, 7, 8] as const;
export type MockAssetKey = (typeof MOCK_ASSET_KEYS)[number];

// Get asset by index (1-based)
export function getMockAsset(index: MockAssetKey) {
  return MOCK_ASSETS[index];
}

// ============================================================
// Mock Sessions
// ============================================================
export const MOCK_SESSIONS: Session[] = [
  {
    id: 'session-001',
    title: 'Design Thinking Fundamentals',
    startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    endedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    coverCapturePath: 'mock1',
    captureCount: 4,
    summary: 'Exploring how minimal design reduces cognitive load and improves focus.',
    tags: ['Design', 'UX', 'Cognition'],
    syncStatus: 'synced',
  },
  {
    id: 'session-002',
    title: 'Reading Notes — Monday',
    startedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    endedAt: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString(),
    coverCapturePath: 'mock4',
    captureCount: 3,
    summary: 'A reflection on the transience of summer evenings in the northern countryside.',
    tags: ['Reflection', 'Nature'],
    syncStatus: 'synced',
  },
  {
    id: 'session-003',
    title: 'Architecture Sketches',
    startedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    coverCapturePath: 'mock6',
    captureCount: 2,
    summary: 'High contrast architectural details captured from technical drawings.',
    tags: ['Architecture'],
    syncStatus: 'synced',
  },
];

// ============================================================
// Mock Captures
// ============================================================
const CAPTURE_ASSETS: Record<string, number> = {
  'session-001': 1,
  'session-002': 4,
  'session-003': 6,
};

export const MOCK_CAPTURES: Capture[] = MOCK_ASSET_KEYS.map((key, index) => {
  const sessionIndex = index < 4 ? 0 : index < 7 ? 1 : 2;
  const sessionIds = ['session-001', 'session-002', 'session-003'];
  const sessionId = sessionIds[sessionIndex];

  return {
    id: `capture-${String(key).padStart(3, '0')}`,
    sessionId,
    sourceType: index % 3 === 0 ? 'camera' : 'album',
    originalLocalPath: `mock${key}`,
    markedLocalPath: index % 2 === 0 ? `mock${key}` : undefined,
    width: 1080,
    height: 1440,
    createdAt: new Date(Date.now() - (index * 15 * 60 * 1000)).toISOString(),
    syncStatus: 'synced',
  };
});

// ============================================================
// Mock Mark Strokes
// ============================================================
export const MOCK_MARK_STROKES: MarkStroke[] = [
  {
    id: 'stroke-001',
    captureId: 'capture-001',
    color: '#ffe171',
    width: 4,
    points: [
      { x: 100, y: 200 },
      { x: 150, y: 220 },
      { x: 200, y: 210 },
      { x: 250, y: 230 },
    ],
    createdAt: new Date().toISOString(),
  },
];

// ============================================================
// Mock Timeline Cards
// ============================================================
export const MOCK_TIMELINE_CARDS: TimelineCard[] = [
  {
    id: 'card-001',
    sessionId: 'session-001',
    coverImagePath: 'mock1',
    summary: 'Exploring how minimal design reduces cognitive load and improves focus.',
    tags: ['Design', 'UX', 'Cognition'],
    timeAgo: '2 hours ago',
    captureCount: 4,
    hasInsight: true,
  },
  {
    id: 'card-002',
    sessionId: 'session-002',
    coverImagePath: 'mock4',
    summary: 'A reflection on the transience of summer evenings in the northern countryside.',
    tags: ['Reflection', 'Nature'],
    timeAgo: 'Yesterday',
    captureCount: 3,
    hasInsight: false,
  },
  {
    id: 'card-003',
    sessionId: 'session-003',
    coverImagePath: 'mock6',
    summary: 'High contrast architectural details captured from technical drawings.',
    tags: ['Architecture'],
    timeAgo: '3 days ago',
    captureCount: 2,
    hasInsight: false,
  },
];

// ============================================================
// Helper Functions
// ============================================================

export function getCapturesForSession(sessionId: string): Capture[] {
  return MOCK_CAPTURES.filter(c => c.sessionId === sessionId);
}

export function getSessionById(sessionId: string): Session | undefined {
  return MOCK_SESSIONS.find(s => s.id === sessionId);
}

export function getMockAssetByPath(path: string) {
  const match = path.match(/^mock(\d+)$/);
  if (match) {
    const key = parseInt(match[1], 10) as MockAssetKey;
    return MOCK_ASSETS[key] || null;
  }
  return null;
}

export function formatTimeAgo(date: Date | string): string {
  const now = new Date();
  const then = typeof date === 'string' ? new Date(date) : date;
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins} min ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return then.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
