// ============================================================
// DB Entry Point - Reserved for SQLite initialization
// ============================================================

/*
This module will initialize the SQLite database when expo-sqlite is configured.
For MVP, we use mock data directly from services/api.

Future usage:
  import { initDatabase } from '@/db';
  await initDatabase();
*/

import { DB_NAME, DB_VERSION, migrations } from './schema';

export async function initDatabase(): Promise<void> {
  // TODO: Initialize SQLite when expo-sqlite is installed
  // const db = await openDatabase({
  //   name: DB_NAME,
  //   version: DB_VERSION,
  // });
  // for (const migration of migrations) {
  //   await db.execAsync(migration);
  // }
  console.log('[DB] Database initialized (placeholder for MVP)');
}

export { DB_NAME, DB_VERSION, migrations } from './schema';
export * from './repositories';
