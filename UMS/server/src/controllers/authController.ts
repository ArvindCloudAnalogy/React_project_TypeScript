import type { Response } from 'express'
import bcrypt from 'bcryptjs'
import { User } from '../models/User.js'
import { authCookieOptions, env } from '../config/env.js'
import type { AuthRequest } from '../middleware/auth.js'
import { clearAuthState, signToken } from '../middleware/auth.js'

function toPublicUser(u: {
  _id: unknown
  email: string
  name: string
  role: string
  createdAt?: Date
  updatedAt?: Date
}) {
  return {
    id: String(u._id),
    email: u.email,
    name: u.name,
    role: u.role,
    createdAt: u.createdAt,
    updatedAt: u.updatedAt,
  }
}

export async function register(
  req: AuthRequest,
  res: Response
): Promise<void> {
  const { email, password, name } = req.body as {
    email?: string
    password?: string
    name?: string
  }
  if (!email || !password || !name) {
    res.status(400).json({ message: 'Email, password, and name are required' })
    return
  }
  if (password.length < 6) {
    res.status(400).json({ message: 'Password must be at least 6 characters' })
    return
  }
  const existing = await User.findOne({ email: email.toLowerCase() })
  if (existing) {
    res.status(409).json({ message: 'Email already registered' })
    return
  }
  const count = await User.countDocuments()
  const role = count === 0 ? 'admin' : 'user'
  const hash = await bcrypt.hash(password, 10)
  const user = await User.create({
    email: email.toLowerCase(),
    password: hash,
    name: name.trim(),
    role,
  })
  const token = signToken(String(user._id), user.role)
  res.cookie(env.AUTH_COOKIE_NAME, token, authCookieOptions)
  res.status(201).json({ user: toPublicUser(user) })
}

export async function login(req: AuthRequest, res: Response): Promise<void> {
  const { email, password } = req.body as { email?: string; password?: string }
  if (!email || !password) {
    res.status(400).json({ message: 'Email and password are required' })
    return
  }
  const user = await User.findOne({ email: email.toLowerCase() }).select(
    '+password'
  )
  if (!user) {
    res.status(401).json({ message: 'Invalid email or password' })
    return
  }
  const ok = await bcrypt.compare(password, user.password)
  if (!ok) {
    res.status(401).json({ message: 'Invalid email or password' })
    return
  }
  const token = signToken(String(user._id), user.role)
  res.cookie(env.AUTH_COOKIE_NAME, token, authCookieOptions)
  res.json({
    user: toPublicUser({
      _id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    }),
  })
}

export async function logout(_req: AuthRequest, res: Response): Promise<void> {
  clearAuthState(res)
  res.status(204).send()
}

export async function me(req: AuthRequest, res: Response): Promise<void> {
  if (!req.userId) {
    res.status(401).json({ message: 'Unauthorized' })
    return
  }
  const user = await User.findById(req.userId)
  if (!user) {
    res.status(404).json({ message: 'User not found' })
    return
  }
  res.json(toPublicUser(user))
}
