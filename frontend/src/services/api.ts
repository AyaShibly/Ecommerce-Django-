import { API_URL } from "@/lib/env";
import { getAccessToken, getRefreshToken, setAccessToken, clearTokens } from "@/lib/auth";

type ApiOptions = RequestInit & {
  auth?: boolean;
};

export class ApiRequestError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

function formatApiError(data: unknown): string {
  if (typeof data === "object" && data) {
    if ("detail" in data) return String(data.detail);

    const messages = Object.entries(data)
      .map(([field, value]) => {
        if (Array.isArray(value)) return `${field}: ${value.join(" ")}`;
        if (typeof value === "string") return `${field}: ${value}`;
        if (value && typeof value === "object") return `${field}: ${formatApiError(value)}`;
        return `${field}: ${String(value)}`;
      })
      .filter(Boolean);

    if (messages.length) return messages.join(" ");
  }

  return "Something went wrong.";
}

function buildUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${API_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export async function apiRequest<T>(path: string, options: ApiOptions = {}): Promise<T> {
  return requestWithAuth<T>(path, options, true);
}

async function requestWithAuth<T>(path: string, options: ApiOptions, allowRefresh: boolean): Promise<T> {
  const headers = new Headers(options.headers);
  const isFormData = options.body instanceof FormData;

  if (!isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (options.auth !== false) {
    const token = getAccessToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }

  const url = buildUrl(path);
  const response = await fetch(url, {
    ...options,
    headers,
  });

  const text = await response.text();
  const contentType = response.headers.get("content-type") ?? "";
  const isJson = contentType.includes("application/json");
  const data = text && isJson ? JSON.parse(text) : null;

  if (!response.ok) {
    if (response.status === 401 && options.auth !== false && allowRefresh) {
      const refresh = getRefreshToken();
      if (refresh) {
        try {
          const refreshed = await requestWithAuth<{ access: string }>(
            "/auth/refresh/",
            {
              method: "POST",
              body: JSON.stringify({ refresh }),
              auth: false,
            },
            false,
          );
          setAccessToken(refreshed.access);
          return requestWithAuth<T>(path, options, false);
        } catch {
          clearTokens();
        }
      }
    }

    const message =
      data
        ? formatApiError(data)
        : text && !isJson
          ? `Expected JSON from ${url}, but received ${contentType || "a non-JSON response"}.`
          : "Something went wrong.";
    throw new ApiRequestError(message, response.status, data);
  }

  if (text && !isJson) {
    throw new ApiRequestError(
      `Expected JSON from ${url}, but received ${contentType || "a non-JSON response"}.`,
      response.status,
      text.slice(0, 200),
    );
  }

  return data as T;
}

export function toQuery(params: Record<string, string | number | boolean | undefined>) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && value !== false) {
      query.set(key, String(value));
    }
  });
  const value = query.toString();
  return value ? `?${value}` : "";
}
