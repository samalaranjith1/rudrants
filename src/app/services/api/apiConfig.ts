export type ApiMode = 'mock' | 'http';
export type MockApiScenario = 'success' | 'error' | 'timeout' | 'offline';

const validScenarios: MockApiScenario[] = ['success', 'error', 'timeout', 'offline'];
const configuredScenario = import.meta.env.VITE_MOCK_API_SCENARIO;
const configuredDelay = Number(import.meta.env.VITE_API_DELAY_MS);

export const apiConfig = {
  mode: (import.meta.env.VITE_API_MODE === 'http' ? 'http' : 'mock') as ApiMode,
  baseUrl: (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1').replace(/\/+$/, ''),
  delayMs: Number.isFinite(configuredDelay) && configuredDelay >= 0 ? configuredDelay : 250,
  timeoutMs: 15000,
  mockScenario: validScenarios.includes(configuredScenario as MockApiScenario)
    ? (configuredScenario as MockApiScenario)
    : 'success',
};
