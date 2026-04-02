// ============================================================
// Captures API - Reserved for future backend
// ============================================================

import { get, post } from './client';
import { API_ENDPOINTS } from '@/constants';
import { Capture, MarkStroke } from '@/types';
import { MOCK_CAPTURES } from '@/constants/mockData';

// ============================================================
// Mock Implementations (MVP)
// ============================================================

export async function getCapturesForSessionMock(sessionId: string): Promise<Capture[]> {
  return MOCK_CAPTURES.filter(c => c.sessionId === sessionId);
}

export async function getCaptureByIdMock(captureId: string): Promise<Capture | null> {
  return MOCK_CAPTURES.find(c => c.id === captureId) || null;
}

export async function createCaptureMock(capture: Partial<Capture>): Promise<Capture> {
  return {
    id: `capture-${Date.now()}`,
    sessionId: capture.sessionId || '',
    sourceType: capture.sourceType || 'camera',
    originalLocalPath: capture.originalLocalPath || '',
    width: capture.width || 1080,
    height: capture.height || 1440,
    createdAt: new Date().toISOString(),
    syncStatus: 'pending',
    ...capture,
  } as Capture;
}

export async function saveMarkStrokesMock(
  captureId: string,
  strokes: MarkStroke[]
): Promise<void> {
  console.log('Saving strokes for capture:', captureId, strokes.length);
}

// ============================================================
// Real API (for future backend)
// ============================================================

export async function getCapturesForSession(sessionId: string): Promise<Capture[]> {
  return get<Capture[]>(`${API_ENDPOINTS.CAPTURES}?sessionId=${sessionId}`);
}

export async function getCaptureById(captureId: string): Promise<Capture> {
  return get<Capture>(API_ENDPOINTS.CAPTURE_BY_ID(captureId));
}

export async function createCapture(capture: Partial<Capture>): Promise<Capture> {
  return post<Capture>(API_ENDPOINTS.CAPTURES, capture);
}

export async function uploadCaptureImage(
  captureId: string,
  imagePath: string
): Promise<{ uploadUrl: string; remoteUrl: string }> {
  return post<{ uploadUrl: string; remoteUrl: string }>(
    API_ENDPOINTS.UPLOAD_SIGNATURE,
    { captureId, fileName: imagePath.split('/').pop() }
  );
}

export async function saveMarkStrokes(
  captureId: string,
  strokes: MarkStroke[]
): Promise<void> {
  return post<void>(`${API_ENDPOINTS.CAPTURE_BY_ID(captureId)}/strokes`, { strokes });
}
