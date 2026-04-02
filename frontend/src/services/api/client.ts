// ============================================================
// API Client - Reserved for future backend integration
// Currently using mock adapters
// ============================================================

import { API_BASE_URL, API_ENDPOINTS } from '@/constants';

export interface ApiClientConfig {
  baseUrl: string;
  timeout: number;
}

const defaultConfig: ApiClientConfig = {
  baseUrl: API_BASE_URL,
  timeout: 30000,
};

let config: ApiClientConfig = defaultConfig;

export function configureApiClient(newConfig: Partial<ApiClientConfig>) {
  config = { ...config, ...newConfig };
}

export function getApiClient(): ApiClientConfig {
  return config;
}

// ============================================================
// HTTP Methods
// ============================================================

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${config.baseUrl}${endpoint}`;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const token = ''; // TODO: get from auth store
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new ApiError(response.status, await response.json());
  }

  return response.json();
}

export async function get<T>(endpoint: string): Promise<T> {
  return request<T>(endpoint, { method: 'GET' });
}

export async function post<T>(endpoint: string, data?: unknown): Promise<T> {
  return request<T>(endpoint, {
    method: 'POST',
    body: data ? JSON.stringify(data) : undefined,
  });
}

export async function put<T>(endpoint: string, data?: unknown): Promise<T> {
  return request<T>(endpoint, {
    method: 'PUT',
    body: data ? JSON.stringify(data) : undefined,
  });
}

export async function del<T>(endpoint: string): Promise<T> {
  return request<T>(endpoint, { method: 'DELETE' });
}

// ============================================================
// API Error
// ============================================================

export class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(status: number, data: unknown) {
    super(`API Error: ${status}`);
    this.status = status;
    this.data = data;
  }
}

// ============================================================
// API Service Exports (for future backend)
// ============================================================
export * from './auth';
export * from './sessions';
export * from './captures';
