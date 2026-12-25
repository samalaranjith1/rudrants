/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_MODE?: 'mock' | 'http';
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_API_DELAY_MS?: string;
  readonly VITE_MOCK_API_SCENARIO?: 'success' | 'error' | 'timeout' | 'offline';
}
