// ============================================================
// SQLite Database Schema
// Reserved for future SQLite implementation
// ============================================================

/*
Tables to be implemented:

1. sessions
   - id: TEXT PRIMARY KEY
   - title: TEXT
   - started_at: TEXT (ISO timestamp)
   - ended_at: TEXT (ISO timestamp, nullable)
   - cover_capture_id: TEXT (nullable)
   - summary: TEXT (nullable)
   - tags: TEXT (JSON array, nullable)
   - sync_status: TEXT ('pending' | 'syncing' | 'synced' | 'failed')
   - remote_id: TEXT (nullable, for mapping local ↔ remote)
   - created_at: TEXT
   - updated_at: TEXT

2. captures
   - id: TEXT PRIMARY KEY
   - session_id: TEXT (FK → sessions.id)
   - source_type: TEXT ('camera' | 'album')
   - original_local_path: TEXT
   - marked_local_path: TEXT (nullable)
   - width: INTEGER
   - height: INTEGER
   - sync_status: TEXT
   - remote_id: TEXT (nullable)
   - created_at: TEXT
   - updated_at: TEXT

3. mark_strokes
   - id: TEXT PRIMARY KEY
   - capture_id: TEXT (FK → captures.id)
   - color: TEXT (hex color)
   - width: REAL (stroke width)
   - points: TEXT (JSON array of {x, y, pressure?})
   - created_at: TEXT

4. sync_tasks
   - id: TEXT PRIMARY KEY
   - entity_type: TEXT ('session' | 'capture')
   - entity_id: TEXT
   - action: TEXT ('create' | 'update' | 'delete')
   - payload: TEXT (JSON)
   - retry_count: INTEGER DEFAULT 0
   - status: TEXT ('pending' | 'in_progress' | 'failed')
   - error_message: TEXT (nullable)
   - created_at: TEXT
   - updated_at: TEXT

5. user_preferences
   - key: TEXT PRIMARY KEY
   - value: TEXT
*/

// SQL migration scripts would go here when SQLite is implemented
export const DB_NAME = 'snaphighlight.db';
export const DB_VERSION = 1;

export const migrations = [
  // Migration 1: Initial schema
  `
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL DEFAULT 'Untitled Session',
      started_at TEXT NOT NULL,
      ended_at TEXT,
      cover_capture_id TEXT,
      summary TEXT,
      tags TEXT,
      sync_status TEXT DEFAULT 'pending',
      remote_id TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS captures (
      id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL,
      source_type TEXT NOT NULL DEFAULT 'camera',
      original_local_path TEXT NOT NULL,
      marked_local_path TEXT,
      width INTEGER,
      height INTEGER,
      sync_status TEXT DEFAULT 'pending',
      remote_id TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (session_id) REFERENCES sessions(id)
    );

    CREATE TABLE IF NOT EXISTS mark_strokes (
      id TEXT PRIMARY KEY,
      capture_id TEXT NOT NULL,
      color TEXT NOT NULL DEFAULT '#ffe171',
      width REAL NOT NULL DEFAULT 4,
      points TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (capture_id) REFERENCES captures(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS sync_tasks (
      id TEXT PRIMARY KEY,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      action TEXT NOT NULL,
      payload TEXT,
      retry_count INTEGER DEFAULT 0,
      status TEXT DEFAULT 'pending',
      error_message TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS user_preferences (
      key TEXT PRIMARY KEY,
      value TEXT
    );

    CREATE INDEX IF NOT EXISTS idx_captures_session ON captures(session_id);
    CREATE INDEX IF NOT EXISTS idx_strokes_capture ON mark_strokes(capture_id);
    CREATE INDEX IF NOT EXISTS idx_sync_status ON sync_tasks(status);
  `,
];
