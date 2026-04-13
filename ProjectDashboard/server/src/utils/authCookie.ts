import type { Response } from "express";
import { env } from "../config/env.js";

const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function baseCookieOptions() {
  return {
    httpOnly: true,
    maxAge: MAX_AGE_MS,
    sameSite: "lax" as const,
    secure: env.NODE_ENV === "production",
    path: "/",
  };
}

export function setAuthCookie(res: Response, token: string): void {
  res.cookie(env.AUTH_COOKIE_NAME, token, baseCookieOptions());
}

export function clearAuthCookie(res: Response): void {
  const { sameSite, secure, path } = baseCookieOptions();
  res.clearCookie(env.AUTH_COOKIE_NAME, { sameSite, secure, path });
}
