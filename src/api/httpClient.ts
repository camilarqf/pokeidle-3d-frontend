import type { ApiErrorDetails, ErroResponse } from "./types";

const CORRELATION_STORAGE_KEY = "poke-idle-3d-correlation-key";
const CORRELATION_HEADER = "X-Correlation-Key";

export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") || "";

export const API_TARGET_LABEL = API_BASE_URL || "same-origin /api proxy";
export const API_ASSET_BASE_URL = API_BASE_URL || "http://localhost:8080";

function createUuid() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0;
    const value = char === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

export function getCorrelationKey() {
  const existing = sessionStorage.getItem(CORRELATION_STORAGE_KEY);
  if (existing) return existing;
  const next = createUuid();
  sessionStorage.setItem(CORRELATION_STORAGE_KEY, next);
  return next;
}

function updateCorrelationKey(response: Response) {
  const returned = response.headers.get(CORRELATION_HEADER);
  if (returned) sessionStorage.setItem(CORRELATION_STORAGE_KEY, returned);
}

export class ApiHttpError extends Error implements ApiErrorDetails {
  readonly details: string[];
  readonly status: number;
  readonly correlationKey: string | null;

  constructor({ message, details, status, correlationKey }: ApiErrorDetails) {
    super(message);
    this.name = "ApiHttpError";
    this.details = details;
    this.status = status;
    this.correlationKey = correlationKey;
  }
}

export function normalizeApiError(error: unknown): ApiErrorDetails {
  if (error instanceof ApiHttpError) {
    return {
      message: error.message,
      details: error.details,
      status: error.status,
      correlationKey: error.correlationKey,
    };
  }

  const maybeDetails = (error as { details?: string[] } | null)?.details;
  const message = error instanceof Error ? error.message : "Erro inesperado ao chamar a API.";
  const isNetworkFailure = message === "Failed to fetch" || message.toLowerCase().includes("fetch");

  return {
    message: isNetworkFailure ? `Backend unreachable at ${API_TARGET_LABEL}.` : message,
    details: isNetworkFailure
      ? ["Start the Spring Boot API on this URL, adjust VITE_API_BASE_URL, or check CORS if the API is already running."]
      : Array.isArray(maybeDetails)
        ? maybeDetails
        : [],
    status: 0,
    correlationKey: getCorrelationKey(),
  };
}

async function readError(response: Response): Promise<ApiErrorDetails> {
  const fallback: ApiErrorDetails = {
    message: `HTTP ${response.status}`,
    details: [],
    status: response.status,
    correlationKey: response.headers.get(CORRELATION_HEADER) ?? getCorrelationKey(),
  };

  try {
    const body = (await response.json()) as Partial<ErroResponse>;
    return {
      message: body.message ?? fallback.message,
      details: Array.isArray(body.details) ? body.details : [],
      status: body.status ?? response.status,
      correlationKey: body.correlationKey ?? fallback.correlationKey,
    };
  } catch {
    return fallback;
  }
}

function buildUrl(path: string, query?: Record<string, string | number | null | undefined>) {
  const url = API_BASE_URL
    ? new URL(`${API_BASE_URL}${path}`)
    : new URL(path, globalThis.location?.origin ?? "http://localhost");

  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value != null) url.searchParams.set(key, String(value));
  });

  return API_BASE_URL ? url.toString() : `${url.pathname}${url.search}`;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & {
    query?: Record<string, string | number | null | undefined>;
    expectedStatus?: number;
  } = {},
): Promise<T> {
  const { query, expectedStatus, headers, body, ...init } = options;
  const response = await fetch(buildUrl(path, query), {
    ...init,
    body,
    headers: {
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {}),
      [CORRELATION_HEADER]: getCorrelationKey(),
      ...headers,
    },
  });

  updateCorrelationKey(response);

  const expectedOk = expectedStatus ? response.status === expectedStatus : response.ok;
  if (!expectedOk) throw new ApiHttpError(await readError(response));

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}
