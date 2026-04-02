// ============================================================
// Storage Service - Lightweight key-value storage using MMKV
// Reserved for future MMKV implementation
// ============================================================

/*
MMKV will be used for:
- Auth tokens
- User preferences
- Onboarding state
- Lightweight UI config

Example usage (when MMKV is installed):

  import { MMKV } from 'react-native-mmkv';
  const storage = new MMKV({ id: 'snaphighlight-storage' });

  // Set token
  storage.set('auth_token', token);

  // Get token
  const token = storage.getString('auth_token');

  // Delete
  storage.delete('auth_token');
*/

// Placeholder implementation
export class StorageService {
  private storage: Map<string, string> = new Map();

  async init(): Promise<void> {
    console.log('[Storage] Initialized (placeholder for MVP)');
  }

  set(key: string, value: string): void {
    this.storage.set(key, value);
    // TODO: Persist to MMKV
  }

  get(key: string): string | undefined {
    return this.storage.get(key);
  }

  delete(key: string): void {
    this.storage.delete(key);
    // TODO: Remove from MMKV
  }

  clear(): void {
    this.storage.clear();
    // TODO: Clear MMKV
  }
}

export const storageService = new StorageService();
