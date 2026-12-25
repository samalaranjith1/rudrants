export interface ApiErrorPayload {
  code: string;
  details?: Record<string, unknown>;
}

export type ApiResponse<T> =
  | { success: true; message: string; data: T }
  | { success: false; message: string; error: ApiErrorPayload };

export class ApiException extends Error {
  constructor(
    message: string,
    readonly code: string,
    readonly details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'ApiException';
  }
}

export function apiFailure<T>(
  message: string,
  code: string,
  details?: Record<string, unknown>,
): ApiResponse<T> {
  return {
    success: false,
    message,
    error: { code, ...(details ? { details } : {}) },
  };
}
