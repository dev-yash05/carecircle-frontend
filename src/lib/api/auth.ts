import { ApiError, apiClient, refreshAccessToken } from "./client";

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  organizationId?: string | null;
  role:
    | "VIEWER"
    | "CAREGIVER"
    | "ADMIN"
    | "SUPER_ADMIN"
    | "MEMBER"
    | "FAMILY_ADMIN";
}

function getApiBase(): string {
  const raw = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  return raw.replace(/\/+$/, "");
}

/** Get the currently authenticated user */
export async function getMe(): Promise<User> {
  const apiBase = getApiBase();
  const endpoints = ["/api/v1/auth/me", "/api/users/me"];

  let lastStatus = 401;

  for (const endpoint of endpoints) {
    const fetchMe = () =>
      fetch(`${apiBase}${endpoint}`, {
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

    let res = await fetchMe();

    if (res.status === 401) {
      const refreshed = await refreshAccessToken();
      if (refreshed) {
        res = await fetchMe();
      }
    }

    if (res.ok) {
      const data = await res.json();
      return {
        ...data,
        name: data.name ?? data.fullName ?? "",
        avatarUrl: data.avatarUrl || null,
      };
    }

    lastStatus = res.status;
    if (res.status === 404) {
      continue;
    }
  }

  throw new ApiError(lastStatus, "Unauthorized");
}

/** Logout — clears the HttpOnly cookie on the backend */
export async function logout(): Promise<void> {
  try {
    await apiClient<void>("/api/v1/auth/logout", { method: "POST" });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      await apiClient<void>("/api/auth/logout", { method: "POST" });
    } else if (!(error instanceof ApiError && error.status === 401)) {
      throw error;
    }
  }

  if (typeof window !== "undefined") {
    window.location.href = "/login";
  }
}

/** Redirect browser to Spring Boot's Google OAuth2 entry point */
export function redirectToGoogleLogin(): void {
  const apiBase = getApiBase();
  window.location.href = `${apiBase}/oauth2/authorization/google`;
}