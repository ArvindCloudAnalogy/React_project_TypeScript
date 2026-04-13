/**
 * Frontend config — mirror server `server/src/config/env.ts` (cookie name, API base).
 * Set values in `.env` / `.env.local` with the `VITE_` prefix.
 */
export const env = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL ?? "",
  /** Must match server `AUTH_COOKIE_NAME` (httpOnly; not readable from JS). */
  AUTH_COOKIE_NAME: import.meta.env.VITE_AUTH_COOKIE_NAME ?? "auth_token",
};

const API = "/api";
const AUTH = `${API}/auth`;

/** Paths aligned with `server/src/index.ts` and `server/src/routes/auth.ts`. */
export const endpoints = {
  health: `${API}/health`,
  auth: {
    register: `${AUTH}/register`,
    login: `${AUTH}/login`,
    logout: `${AUTH}/logout`,
    me: `${AUTH}/me`,
  },
} as const;
