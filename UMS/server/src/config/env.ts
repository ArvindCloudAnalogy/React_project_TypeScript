const sevenDaysMs = 7 * 24 * 60 * 60 * 1000

export const env = {
  PORT: Number(process.env.PORT) || 3000,
  MONGODB_URI: process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/ums',
  JWT_SECRET: process.env.JWT_SECRET ?? 'dev-only-change-me',
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  AUTH_COOKIE_NAME: process.env.AUTH_COOKIE_NAME ?? 'ums_token',
}

const baseAuthCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: env.NODE_ENV === 'production',
  path: '/',
}

export const authCookieOptions = {
  ...baseAuthCookieOptions,
  maxAge: sevenDaysMs,
}

export const authCookieClearOptions = baseAuthCookieOptions