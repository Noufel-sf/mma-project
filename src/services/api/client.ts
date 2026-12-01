import { env } from '@/config/env';
import { tokenStorage } from '@/services/storage/tokenStorage';
import { ENDPOINTS } from '@/services/api/endpoints';

export class ApiError extends Error {
  status: number;
  code?: string;
  details?: unknown;

  constructor(status: number, message: string, code?: string, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface RequestOptions {
  method?: HttpMethod;
  body?: unknown;
  headers?: Record<string, string>;
  requiresAuth?: boolean;
  _retry?: boolean;
}

let onUnauthorizedHandler: (() => void) | null = null;

export function setOnUnauthorizedHandler(handler: () => void): void {
  onUnauthorizedHandler = handler;
}

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = await tokenStorage.getRefreshToken();
  if (!refreshToken) return null;

  try {
    const response = await fetch(`${env.API_URL}${ENDPOINTS.AUTH.REFRESH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) return null;

    const data = (await response.json()) as {
      accessToken?: string;
      refreshToken?: string;
    };

    if (!data.accessToken) return null;
    await tokenStorage.setTokens(data.accessToken, data.refreshToken);
    return data.accessToken;
  } catch {
    return null;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const {
    method = 'GET',
    body,
    headers = {},
    requiresAuth = true,
    _retry = false,
  } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), env.API_TIMEOUT);

  try {
    const requestHeaders: Record<string, string> = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...headers,
    };

    if (requiresAuth) {
      const token = await tokenStorage.getAccessToken();
      if (token) {
        requestHeaders.Authorization = `Bearer ${token}`;
      }
    }

    const response = await fetch(`${env.API_URL}${path}`, {
      method,
      headers: requestHeaders,
      credentials: 'include',
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    if (response.status === 401 && requiresAuth && !_retry) {
      const newToken = await refreshAccessToken();
      if (newToken) {
        return apiRequest<T>(path, { ...options, _retry: true });
      }
      await tokenStorage.clearTokens();
      onUnauthorizedHandler?.();
    }

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const payload = isJson ? await response.json() : await response.text();

    if (!response.ok) {
      const message =
        typeof payload === 'object' && payload !== null && 'message' in payload
          ? String((payload as { message: unknown }).message)
          : `Request failed with status ${response.status}`;
      const code =
        typeof payload === 'object' && payload !== null && 'code' in payload
          ? String((payload as { code: unknown }).code)
          : undefined;
      throw new ApiError(response.status, message, code, payload);
    }

    return payload as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError(408, 'Request timed out. Please check your connection.');
    }
    throw new ApiError(
      0,
      error instanceof Error
        ? error.message
        : 'Network error. Unable to reach the server.'
    );
  } finally {
    clearTimeout(timeoutId);
  }
}

export const apiClient = {
  get: <T>(path: string, requiresAuth = true) =>
    apiRequest<T>(path, { method: 'GET', requiresAuth }),
  post: <T>(path: string, body?: unknown, requiresAuth = true) =>
    apiRequest<T>(path, { method: 'POST', body, requiresAuth }),
  put: <T>(path: string, body?: unknown, requiresAuth = true) =>
    apiRequest<T>(path, { method: 'PUT', body, requiresAuth }),
  patch: <T>(path: string, body?: unknown, requiresAuth = true) =>
    apiRequest<T>(path, { method: 'PATCH', body, requiresAuth }),
  delete: <T>(path: string, requiresAuth = true) =>
    apiRequest<T>(path, { method: 'DELETE', requiresAuth }),
};
