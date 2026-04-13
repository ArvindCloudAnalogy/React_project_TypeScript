/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** API origin in production, e.g. `https://api.example.com`. Empty in dev (Vite proxy). */
  readonly VITE_API_BASE_URL?: string;
  /** Must match server `AUTH_COOKIE_NAME`. */
  readonly VITE_AUTH_COOKIE_NAME?: string;
  /** Dev/proxy: backend port (default `3001`). Used by `vite.config.ts` only. */
  readonly VITE_API_PORT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
