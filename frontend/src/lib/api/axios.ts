import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";
import { env } from "@/config/env";
import type { ApiError } from "@/types";

/**
 * Centralized axios instance. Single Responsibility: HTTP transport concerns
 * (base URL, auth header injection, error normalization). Business logic lives
 * in feature `*.api.ts` files that consume this client.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: env.NEXT_PUBLIC_API_URL,
  timeout: 15_000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

const TOKEN_KEY = "apex.access_token";

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setAccessToken(token: string | null): void {
  if (typeof window === "undefined") return;
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
}

// Attach bearer token on every request when present.
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken();
    if (token) config.headers.set("Authorization", `Bearer ${token}`);
    return config;
  },
  (error) => Promise.reject(error),
);

// Normalize errors into a consistent `ApiError` shape for the UI layer.
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    const normalized: ApiError = {
      statusCode: error.response?.status ?? 0,
      message:
        error.response?.data?.message ??
        error.message ??
        "Beklenmeyen bir hata oluştu.",
      error: error.response?.data?.error,
      details: error.response?.data?.details,
    };

    if (normalized.statusCode === 401 && typeof window !== "undefined") {
      setAccessToken(null);
    }

    return Promise.reject(normalized);
  },
);

/** Thin typed helper around the axios instance. */
export const http = {
  get: <T>(url: string, params?: unknown) =>
    apiClient.get<T>(url, { params }).then((r) => r.data),
  post: <T>(url: string, body?: unknown) =>
    apiClient.post<T>(url, body).then((r) => r.data),
  put: <T>(url: string, body?: unknown) =>
    apiClient.put<T>(url, body).then((r) => r.data),
  patch: <T>(url: string, body?: unknown) =>
    apiClient.patch<T>(url, body).then((r) => r.data),
  delete: <T>(url: string) => apiClient.delete<T>(url).then((r) => r.data),
};
