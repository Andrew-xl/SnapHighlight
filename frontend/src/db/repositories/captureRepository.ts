// ============================================================
// Capture Repository - Reserved for SQLite implementation
// ============================================================

import { Capture, MarkStroke } from '@/types';
import { MOCK_CAPTURES } from '@/constants/mockData';

/*
Repository interface to be implemented when SQLite is ready

export interface ICaptureRepository {
  create(capture: Omit<Capture, 'id'>): Promise<Capture>;
  getById(id: string): Promise<Capture | null>;
  getBySessionId(sessionId: string): Promise<Capture[]>;
  update(id: string, updates: Partial<Capture>): Promise<Capture>;
  delete(id: string): Promise<void>;
  saveMarkStrokes(captureId: string, strokes: MarkStroke[]): Promise<void>;
  getMarkStrokes(captureId: string): Promise<MarkStroke[]>;
}
*/

export class CaptureRepository {
  async findBySessionId(sessionId: string): Promise<Capture[]> {
    return MOCK_CAPTURES.filter(c => c.sessionId === sessionId);
  }

  async findById(id: string): Promise<Capture | null> {
    return MOCK_CAPTURES.find(c => c.id === id) || null;
  }

  async create(capture: Partial<Capture>): Promise<Capture> {
    const newCapture: Capture = {
      id: `capture-${Date.now()}`,
      sessionId: capture.sessionId || '',
      sourceType: capture.sourceType || 'camera',
      originalLocalPath: capture.originalLocalPath || '',
      width: 1080,
      height: 1440,
      createdAt: new Date().toISOString(),
      syncStatus: 'pending',
      ...capture,
    };
    return newCapture;
  }

  async update(id: string, updates: Partial<Capture>): Promise<Capture> {
    const capture = await this.findById(id);
    if (!capture) throw new Error('Capture not found');
    return { ...capture, ...updates };
  }

  async saveMarkStrokes(captureId: string, strokes: MarkStroke[]): Promise<void> {
    // Save to local storage - to be implemented with SQLite
    console.log(`Saving ${strokes.length} strokes for capture ${captureId}`);
  }

  async getMarkStrokes(captureId: string): Promise<MarkStroke[]> {
    // Return empty for now - will be loaded from SQLite
    return [];
  }
}

export const captureRepository = new CaptureRepository();
