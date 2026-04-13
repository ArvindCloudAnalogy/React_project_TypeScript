import type { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { authCookieClearOptions, env } from '../config/env.js'
import type { UserRole } from '../models/User.js'

export interface AuthPayload {
  sub: string
  role: UserRole
}

export interface AuthRequest extends Request {
  userId?: string
  userRole?: UserRole
}

export function signToken(userId: string, role: UserRole): string {
  return jwt.sign({ sub: userId, role }, env.JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): AuthPayload {
  const decoded = jwt.verify(token, env.JWT_SECRET) as AuthPayload
  return decoded
}

export function readAuthToken(req: AuthRequest): string | null {
  const cookieToken = req.cookies?.[env.AUTH_COOKIE_NAME]
  if (typeof cookieToken === 'string' && cookieToken.length > 0) {
    return cookieToken
  }
  const header = req.headers.authorization
  return header?.startsWith('Bearer ') ? header.slice(7) : null
}

export function clearAuthState(res: Response): void {
  res.clearCookie(env.AUTH_COOKIE_NAME, authCookieClearOptions)
}

export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  const token = readAuthToken(req)
  if (!token) {
    res.status(401).json({ message: 'Authentication required' })
    return
  }
  try {
    const payload = verifyToken(token)
    req.userId = payload.sub
    req.userRole = payload.role
    next()
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' })
  }
}

export function requireAdmin(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  if (req.userRole !== 'admin') {
    res.status(403).json({ message: 'Admin access required' })
    return
  }
  next()
}
