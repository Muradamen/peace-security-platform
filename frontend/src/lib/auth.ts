import { API_BASE_URL } from "./api";

const ACCESS_TOKEN_KEY = "harari_access_token";
const REFRESH_TOKEN_KEY = "harari_refresh_token";
const AUTH_CHANGED_EVENT = "harari-auth-change";
const AUTH_API_PATH = "/api/v1/auth";

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  role_display: string;
  job_title: string;
  department_name: string;
  phone_number: string;
  is_active: boolean;
}

export interface ProfileUpdate {
  first_name: string;
  last_name: string;
  job_title: string;
  department_name: string;
  phone_number: string;
}

function authApiUrl(path: string): string {
  if (!API_BASE_URL) {
    throw new Error("Django API base URL is not configured.");
  }
  return `${API_BASE_URL}${AUTH_API_PATH}${path}`;
}

function notifyAuthChanged(): void {
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
}

function storeTokens(access: string, refresh: string): void {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, access);
  sessionStorage.setItem(REFRESH_TOKEN_KEY, refresh);
  notifyAuthChanged();
}

function clearTokens(): void {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
  notifyAuthChanged();
}

async function refreshAccessToken(): Promise<string | null> {
  const refresh = sessionStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refresh) return null;

  const response = await fetch(authApiUrl("/refresh/"), {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ refresh }),
  });
  if (!response.ok) {
    clearTokens();
    return null;
  }

  const tokens = (await response.json()) as { access?: unknown; refresh?: unknown };
  if (typeof tokens.access !== "string") {
    throw new Error("Django returned an invalid access token.");
  }
  storeTokens(
    tokens.access,
    typeof tokens.refresh === "string" ? tokens.refresh : refresh
  );
  return tokens.access;
}

async function authenticatedFetch(
  path: string,
  init: RequestInit = {}
): Promise<Response | null> {
  let access = sessionStorage.getItem(ACCESS_TOKEN_KEY);
  if (!access) return null;

  const send = (token: string) => {
    const headers = new Headers(init.headers);
    headers.set("Accept", "application/json");
    if (init.body) headers.set("Content-Type", "application/json");
    headers.set("Authorization", `Bearer ${token}`);
    return fetch(authApiUrl(path), {
      ...init,
      headers,
    });
  };

  let response = await send(access);
  if (response.status !== 401) return response;

  access = await refreshAccessToken();
  if (!access) return null;
  response = await send(access);
  if (response.status === 401) {
    clearTokens();
    return null;
  }
  return response;
}

function requireSuccess(response: Response): void {
  if (!response.ok) {
    throw new Error(`Django authentication request failed (${response.status}).`);
  }
}

export async function login(username: string, password: string): Promise<AuthUser> {
  const response = await fetch(authApiUrl("/login/"), {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ username, password }),
  });
  requireSuccess(response);

  const tokens = (await response.json()) as { access?: unknown; refresh?: unknown };
  if (typeof tokens.access !== "string" || typeof tokens.refresh !== "string") {
    throw new Error("Django returned an invalid token response.");
  }
  storeTokens(tokens.access, tokens.refresh);

  const user = await getCurrentUser();
  if (!user) {
    clearTokens();
    throw new Error("Unable to load the authenticated Django user.");
  }
  return user;
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const response = await authenticatedFetch("/profile/");
  if (!response) return null;
  requireSuccess(response);
  return (await response.json()) as AuthUser;
}

export async function updateCurrentUserProfile(
  profile: ProfileUpdate
): Promise<AuthUser> {
  const response = await authenticatedFetch("/profile/", {
    method: "PATCH",
    body: JSON.stringify(profile),
  });
  if (!response) throw new Error("Your session has expired. Please sign in again.");
  requireSuccess(response);
  return (await response.json()) as AuthUser;
}

export async function logout(): Promise<void> {
  let access = sessionStorage.getItem(ACCESS_TOKEN_KEY);
  let refresh = sessionStorage.getItem(REFRESH_TOKEN_KEY);
  try {
    if (refresh) {
      if (!access) access = await refreshAccessToken();
      refresh = sessionStorage.getItem(REFRESH_TOKEN_KEY);
      if (!access || !refresh) return;

      const sendLogout = (token: string, refreshToken: string) =>
        fetch(authApiUrl("/logout/"), {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ refresh: refreshToken }),
        });

      let response = await sendLogout(access, refresh);
      if (response.status === 401) {
        access = await refreshAccessToken();
        refresh = sessionStorage.getItem(REFRESH_TOKEN_KEY);
        if (!access || !refresh) return;
        response = await sendLogout(access, refresh);
      }
      requireSuccess(response);
    }
  } finally {
    clearTokens();
  }
}

export function onAuthChanged(callback: () => void): () => void {
  window.addEventListener(AUTH_CHANGED_EVENT, callback);
  return () => window.removeEventListener(AUTH_CHANGED_EVENT, callback);
}
