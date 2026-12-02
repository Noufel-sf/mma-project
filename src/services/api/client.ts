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

export function toFriendlyErrorMessage(
  status: number,
  rawMessage: string,
  path: string
): string {
  const lower = rawMessage.toLowerCase();

  if (
    status === 401 ||
    lower.includes('bad credentials') ||
    lower.includes('invalid credentials') ||
    lower.includes('invalid email or password') ||
    lower.includes('wrong password') ||
    (path.includes('/auth/login') && status >= 400 && status < 500)
  ) {
    return 'Incorrect email or password.';
  }

  if (
    status === 409 ||
    lower.includes('already exists') ||
    lower.includes('already registered') ||
    lower.includes('duplicate')
  ) {
    return 'An account with this email already exists.';
  }

  if (status === 400) {
    if (lower.includes('password')) {
      return 'Password must be at least 8 characters.';
    }
    if (lower.includes('email')) {
      return 'Please enter a valid email address.';
    }
    return 'Please check your input and try again.';
  }

  if (status === 403) {
    return "You don't have permission to perform this action.";
  }

  if (status === 404) {
    return 'Requested item could not be found.';
  }

  if (status === 408) {
    return 'Request timed out. Please try again.';
  }

  if (status >= 500) {
    return 'Something went wrong on our end. Please try again later.';
  }

  if (status === 0) {
    return 'Unable to connect. Please check your internet connection.';
  }

  return 'Something went wrong. Please try again.';
}

async function apiRequest<T>(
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
      let message = `Request failed with status ${response.status}`;
      let code: string | undefined;

      if (typeof payload === 'object' && payload !== null) {
        const record = payload as Record<string, unknown>;
        if (typeof record.code === 'string') {
          code = record.code;
        }

        if (typeof record.errors === 'object' && record.errors !== null) {
          if (Array.isArray(record.errors) && record.errors.length > 0) {
            message = record.errors
              .map((item) =>
                typeof item === 'object' && item !== null && 'defaultMessage' in item
                  ? String((item as { defaultMessage: unknown }).defaultMessage)
                  : String(item)
              )
              .join('\n');
          } else {
            const entries = Object.entries(record.errors as Record<string, unknown>)
              .map(([field, err]) => `${field}: ${String(err)}`)
              .filter(Boolean);
            if (entries.length > 0) {
              message = entries.join('\n');
            }
          }
        } else if (typeof record.message === 'string' && record.message.trim()) {
          message = record.message;
        } else if (typeof record.detail === 'string' && record.detail.trim()) {
          message = record.detail;
        } else if (typeof record.error === 'string' && record.error.trim()) {
          message = record.error;
        } else if (typeof record.title === 'string' && record.title.trim()) {
          message = record.title;
        }
      } else if (typeof payload === 'string' && payload.trim()) {
        message = payload.trim();
      }

      throw new ApiError(
        response.status,
        toFriendlyErrorMessage(response.status, message, path),
        code,
        payload
      );
    }

    return payload as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError(408, 'Request timed out. Please try again.');
    }
    throw new ApiError(
      0,
      'Unable to connect. Please check your internet connection.'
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
