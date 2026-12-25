import { ApiException } from './apiTypes';

const storagePrefix = 'rudrants:demo:v1:';
const memory = new Map<string, string>();

interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const memoryStorage: KeyValueStorage = {
  getItem: (key) => memory.get(key) ?? null,
  setItem: (key, value) => { memory.set(key, value); },
  removeItem: (key) => { memory.delete(key); },
};

function getStorage(): KeyValueStorage {
  if (typeof localStorage === 'undefined') {
    return memoryStorage;
  }

  try {
    return localStorage;
  } catch {
    throw new ApiException('Browser storage is unavailable.', 'STORAGE_UNAVAILABLE');
  }
}

function storageKey(key: string) {
  return `${storagePrefix}${key}`;
}

function encode(value: unknown): string {
  const serialized = JSON.stringify(value);
  if (serialized === undefined) {
    throw new ApiException('The demo record cannot be serialized.', 'INVALID_RECORD');
  }
  return serialized;
}

export function readCollection<T>(key: string, seed: T[]): T[] {
  const storage = getStorage();
  const stored = storage.getItem(storageKey(key));
  if (stored === null) {
    storage.setItem(storageKey(key), encode(seed));
    return seed;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    throw new ApiException(`Stored demo data for "${key}" is invalid.`, 'INVALID_STORED_DATA', { key });
  }
  if (!Array.isArray(parsed)) {
    throw new ApiException(`Stored demo data for "${key}" must be a list.`, 'INVALID_STORED_DATA', { key });
  }
  return parsed as T[];
}

export function writeCollection<T>(key: string, records: T[]): T[] {
  getStorage().setItem(storageKey(key), encode(records));
  return records;
}

export function updateCollection<T>(
  key: string,
  seed: T[],
  update: (records: T[]) => T[],
): T[] {
  return writeCollection(key, update(readCollection(key, seed)));
}

export function readRecord<T>(key: string): T | null {
  const stored = getStorage().getItem(storageKey(key));
  if (stored === null) {
    return null;
  }

  try {
    return JSON.parse(stored) as T;
  } catch {
    throw new ApiException(`Stored demo data for "${key}" is invalid.`, 'INVALID_STORED_DATA', { key });
  }
}

export function writeRecord<T>(key: string, value: T): T {
  getStorage().setItem(storageKey(key), encode(value));
  return value;
}

export function removeRecord(key: string): void {
  getStorage().removeItem(storageKey(key));
}

export function clearMockStore(): void {
  if (typeof localStorage === 'undefined') {
    memory.clear();
    return;
  }

  try {
    for (let index = localStorage.length - 1; index >= 0; index -= 1) {
      const key = localStorage.key(index);
      if (key?.startsWith(storagePrefix)) {
        localStorage.removeItem(key);
      }
    }
  } catch {
    throw new ApiException('Unable to reset browser demo data.', 'STORAGE_UNAVAILABLE');
  }
}
