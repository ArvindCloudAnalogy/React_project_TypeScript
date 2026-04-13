import "dotenv/config";

export const env = {
  PORT: Number(process.env.PORT) || 3001,
  MONGODB_URI:
    process.env.MONGODB_URI || process.env.MONGO_URI || "mongodb://127.0.0.1:27017/dashboard",
  JWT_SECRET: process.env.JWT_SECRET || "dev-only-change-me",
  NODE_ENV: process.env.NODE_ENV || "development",
  AUTH_COOKIE_NAME: process.env.AUTH_COOKIE_NAME || "auth_token",
};
