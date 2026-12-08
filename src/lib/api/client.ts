const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080").replace(/\/+$/, "");
const DEFAULT_REQUEST_TIMEOUT_MS = 10_000;

function createTimeoutSignal(timeoutMs: number, existingSignal?: AbortSignal | null): AbortSignal {
  const timeoutSignal = AbortSignal.timeout(timeoutMs);
  if (existingSignal && typeof AbortSignal.any === "function") {
    return AbortSignal.any([existingSignal, timeoutSignal]);
  }
  return existingSignal ?? timeoutSignal;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

let refreshPromise: Promise<boolean> | null = null;

export async function refreshAccessToken(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = fetch(`${API_BASE}/api/v1/auth/refresh`, {
      method: "POST",
      credentials: "include",
      signal: AbortSignal.timeout(DEFAULT_REQUEST_TIMEOUT_MS),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.ok)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

export async function apiClient<T>(
  path: string,
  options: RequestInit & { timeoutMs?: number } = {}
): Promise<T> {
  const { timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS, signal, ...fetchOptions } = options;
  const url = `${API_BASE}${path}`;
  const isAuthAction =
    path.includes("/auth/refresh") || path.includes("/auth/logout");

  const execute = () =>
    fetch(url, {
      ...fetchOptions,
      credentials: "include",
      signal: createTimeoutSignal(timeoutMs, signal),
      headers: {
        "Content-Type": "application/json",
        ...fetchOptions.headers,
      },
    });

  let res = await execute();

  if (res.status === 401 && !isAuthAction) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      res = await execute();
    }
  }

  if (res.status === 401) {
    if (typeof window !== "undefined" && !window.location.pathname.startsWith("/login")) {
      window.location.href = "/login";
    }
    throw new ApiError(401, "Unauthorized");
  }

  if (!res.ok) {
    const body = await res.text().catch(() => "Unknown error");
    throw new ApiError(res.status, body);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json();
}