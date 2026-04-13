import type { Response } from 'express'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import { User } from '../models/User.js'
import type { AuthRequest } from '../middleware/auth.js'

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

export async function listUsers(
  _req: AuthRequest,
  res: Response
): Promise<void> {
  const users = await User.find().sort({ createdAt: -1 }).lean()
  res.json(users.map((u) => toPublicUser(u)))
}

export async function getUser(req: AuthRequest, res: Response): Promise<void> {
  const { id } = req.params
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ message: 'Invalid user id' })
    return
  }
  const isSelf = req.userId === id
  const isAdmin = req.userRole === 'admin'
  if (!isSelf && !isAdmin) {
    res.status(403).json({ message: 'Forbidden' })
    return
  }
  const user = await User.findById(id)
  if (!user) {
    res.status(404).json({ message: 'User not found' })
    return
  }
  res.json(toPublicUser(user))
}

export async function createUser(
  req: AuthRequest,
  res: Response
): Promise<void> {
  const { email, password, name, role } = req.body as {
    email?: string
    password?: string
    name?: string
    role?: string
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
  const hash = await bcrypt.hash(password, 10)
  const r = role === 'admin' ? 'admin' : 'user'
  const user = await User.create({
    email: email.toLowerCase(),
    password: hash,
    name: name.trim(),
    role: r,
  })
  res.status(201).json(toPublicUser(user))
}

export async function updateUser(
  req: AuthRequest,
  res: Response
): Promise<void> {
  const { id } = req.params
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ message: 'Invalid user id' })
    return
  }
  const isSelf = req.userId === id
  const isAdmin = req.userRole === 'admin'
  if (!isSelf && !isAdmin) {
    res.status(403).json({ message: 'Forbidden' })
    return
  }
  const user = await User.findById(id)
  if (!user) {
    res.status(404).json({ message: 'User not found' })
    return
  }
  const { name, email, password, role } = req.body as {
    name?: string
    email?: string
    password?: string
    role?: string
  }
  if (name !== undefined) user.name = String(name).trim()
  if (email !== undefined) {
    const e = String(email).toLowerCase().trim()
    if (e !== user.email) {
      const taken = await User.findOne({ email: e, _id: { $ne: id } })
      if (taken) {
        res.status(409).json({ message: 'Email already in use' })
        return
      }
      user.email = e
    }
  }
  if (password !== undefined && password !== '') {
    if (password.length < 6) {
      res
        .status(400)
        .json({ message: 'Password must be at least 6 characters' })
      return
    }
    user.password = await bcrypt.hash(password, 10)
  }
  if (isAdmin && role !== undefined) {
    user.role = role === 'admin' ? 'admin' : 'user'
  }
  await user.save()
  const fresh = await User.findById(id)
  if (!fresh) {
    res.status(500).json({ message: 'Update failed' })
    return
  }
  res.json(toPublicUser(fresh))
}

export async function deleteUser(
  req: AuthRequest,
  res: Response
): Promise<void> {
  const { id } = req.params
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ message: 'Invalid user id' })
    return
  }
  const isAdmin = req.userRole === 'admin'
  const isSelf = req.userId === id
  if (!isAdmin && !isSelf) {
    res.status(403).json({ message: 'Forbidden' })
    return
  }
  const deleted = await User.findByIdAndDelete(id)
  if (!deleted) {
    res.status(404).json({ message: 'User not found' })
    return
  }
  res.status(204).send()
}
