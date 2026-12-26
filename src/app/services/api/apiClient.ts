import { apiConfig } from './apiConfig';
import { apiFailure, ApiException, type ApiResponse } from './apiTypes';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface ApiRequestOptions<T> {
  method?: HttpMethod;
  body?: unknown;
  signal?: AbortSignal;
  timeoutMs?: number;
  successMessage?: string;
  mock?: () => T | Promise<T>;
}

let accessToken: string | null = null;

export function setApiAccessToken(token: string | null) {
  accessToken = token;
}

function sleep(milliseconds: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, milliseconds));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFormDataBody(body: unknown): body is FormData {
  return typeof FormData !== 'undefined' && body instanceof FormData;
}

function serializeRequestBody(body: unknown): BodyInit | undefined {
  if (body === undefined) return undefined;
  return isFormDataBody(body) ? body : JSON.stringify(body);
}

function normalizeHttpResponse<T>(payload: unknown): ApiResponse<T> {
  if (!isRecord(payload) || typeof payload.success !== 'boolean' || typeof payload.message !== 'string') {
    return apiFailure('The server returned an invalid response.', 'INVALID_RESPONSE');
  }

  if (payload.success) {
    return { success: true, message: payload.message, data: payload.data as T };
  }

  if (!isRecord(payload.error) || typeof payload.error.code !== 'string') {
    return apiFailure(payload.message, 'API_ERROR');
  }

  return {
    success: false,
    message: payload.message,
    error: {
      code: payload.error.code,
      ...(isRecord(payload.error.details) ? { details: payload.error.details } : {}),
    },
  };
}

async function requestMock<T>(options: ApiRequestOptions<T>): Promise<ApiResponse<T>> {
  await sleep(apiConfig.delayMs);

  if (apiConfig.mockScenario === 'error') {
    return apiFailure('The simulated service could not complete this request.', 'SIMULATED_SERVER_ERROR');
  }
  if (apiConfig.mockScenario === 'offline') {
    return apiFailure('The simulated service is offline. Check your connection and retry.', 'NETWORK_ERROR');
  }
  if (apiConfig.mockScenario === 'timeout') {
    return apiFailure('The simulated request timed out. Please retry.', 'TIMEOUT');
  }
  if (!options.mock) {
    return apiFailure('This endpoint has no mock implementation.', 'MOCK_NOT_IMPLEMENTED');
  }

  try {
    return {
      success: true,
      message: options.successMessage ?? 'Request completed.',
      data: await options.mock(),
    };
  } catch (error) {
    if (error instanceof ApiException) {
      return apiFailure(error.message, error.code, error.details);
    }
    return apiFailure(
      error instanceof Error ? error.message : 'The simulated service failed.',
      'MOCK_OPERATION_FAILED',
    );
  }
}

async function requestHttp<T>(
  endpoint: string,
  options: ApiRequestOptions<T>,
): Promise<ApiResponse<T>> {
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? apiConfig.timeoutMs;
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  const abortFromCaller = () => controller.abort();
  options.signal?.addEventListener('abort', abortFromCaller, { once: true });

  const headers = new Headers({ Accept: 'application/json' });
  const isFormData = isFormDataBody(options.body);
  if (options.body !== undefined && !isFormData) {
    headers.set('Content-Type', 'application/json');
  }
  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }
  const requestBody = serializeRequestBody(options.body);

  try {
    if (!apiConfig.baseUrl) {
      return apiFailure('Set VITE_API_BASE_URL before using HTTP API mode.', 'CONFIGURATION_ERROR');
    }
    const response = await fetch(`${apiConfig.baseUrl}${endpoint}`, {
      method: options.method ?? 'GET',
      headers,
      ...(requestBody !== undefined ? { body: requestBody } : {}),
      signal: controller.signal,
    });

    let payload: unknown;
    try {
      payload = await response.json();
    } catch {
      return apiFailure('The server response was not valid JSON.', 'INVALID_RESPONSE', { status: response.status });
    }
    if (!response.ok) {
      const normalized = normalizeHttpResponse<T>(payload);
      return normalized.success
        ? apiFailure('The server could not complete this request.', `HTTP_${response.status}`, { status: response.status })
        : normalized;
    }
    return normalizeHttpResponse<T>(payload);
  } catch (error) {
    if (controller.signal.aborted) {
      return apiFailure('The request timed out or was cancelled.', 'TIMEOUT');
    }
    return apiFailure(
      error instanceof Error ? 'Unable to reach the server. Please retry.' : 'The network request failed.',
      'NETWORK_ERROR',
    );
  } finally {
    clearTimeout(timeoutId);
    options.signal?.removeEventListener('abort', abortFromCaller);
  }
}

export async function apiDownload(endpoint: string): Promise<ApiResponse<Blob>> {
  const headers = new Headers();
  if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), apiConfig.timeoutMs);

  try {
    const response = await fetch(`${apiConfig.baseUrl}${endpoint}`, {
      headers,
      signal: controller.signal,
    });
    if (!response.ok) {
      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        return apiFailure('The server could not download this file.', `HTTP_${response.status}`);
      }
      const normalized = normalizeHttpResponse<Blob>(payload);
      return normalized.success
        ? apiFailure('The server could not download this file.', `HTTP_${response.status}`)
        : normalized;
    }
    return { success: true, message: 'File downloaded.', data: await response.blob() };
  } catch {
    return apiFailure(
      controller.signal.aborted
        ? 'The file download timed out.'
        : 'Unable to reach the server. Please retry.',
      controller.signal.aborted ? 'TIMEOUT' : 'NETWORK_ERROR',
    );
  } finally {
    clearTimeout(timeoutId);
  }
}

export function apiRequest<T>(
  endpoint: string,
  options: ApiRequestOptions<T> = {},
): Promise<ApiResponse<T>> {
  return apiConfig.mode === 'mock'
    ? requestMock(options)
    : requestHttp(endpoint, options);
}
