import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { PublicUser, StoredUser } from "../types.js";
import { env } from "../config/env.js";
import { UserModel, userDocToStored } from "../models/User.js";
import type { AuthedRequest } from "../middleware/authMiddleware.js";
import { clearAuthCookie, setAuthCookie } from "../utils/authCookie.js";
import { isMongoDuplicateKey } from "../utils/mongoErrors.js";

function toPublic(user: StoredUser): PublicUser {
  return { id: user.id, email: user.email, name: user.name };
}

function signToken(user: StoredUser): string {
  return jwt.sign({ sub: user.id, email: user.email }, env.JWT_SECRET, {
    expiresIn: "7d",
  });
}

export async function register(req: Request, res: Response): Promise<void> {
  const { email, password, name } = req.body as {
    email?: string;
    password?: string;
    name?: string;
  };

  if (!email || !password || !name) {
    res.status(400).json({ error: "Email, password, and name are required" });
    return;
  }
  if (password.length < 6) {
    res.status(400).json({ error: "Password must be at least 6 characters" });
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  try {
    const doc = await UserModel.create({
      email: email.trim().toLowerCase(),
      name: name.trim(),
      passwordHash,
    });
    const user = userDocToStored(doc);
    const token = signToken(user);
    setAuthCookie(res, token);
    res.status(201).json({ user: toPublic(user) });
  } catch (e) {
    if (isMongoDuplicateKey(e)) {
      res.status(409).json({ error: "An account with this email already exists" });
      return;
    }
    throw e;
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body as { email?: string; password?: string };
  if (!email || !password) {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }

  const doc = await UserModel.findOne({ email: email.trim().toLowerCase() });
  if (!doc) {
    res.status(401).json({ error: "Invalid email or password" });
    return;
  }

  const user = userDocToStored(doc);
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    res.status(401).json({ error: "Invalid email or password" });
    return;
  }

  const token = signToken(user);
  setAuthCookie(res, token);
  res.json({ user: toPublic(user) });
}

export function logout(_req: Request, res: Response): void {
  clearAuthCookie(res);
  res.json({ ok: true });
}

export async function me(req: AuthedRequest, res: Response): Promise<void> {
  const doc = await UserModel.findById(req.userId!);
  if (!doc) {
    res.status(401).json({ error: "User not found" });
    return;
  }
  const user = userDocToStored(doc);
  res.json({ user: toPublic(user) });
}
