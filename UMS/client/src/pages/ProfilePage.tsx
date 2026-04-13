import { useEffect, useState, type FormEvent } from 'react'
import { useAuth } from '../context/AuthContext'
import { apiFetch, ApiError } from '../lib/api'
import type { User } from '../types/user'

function formatDate(iso?: string) {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleString()
  } catch {
    return '—'
  }
}

export function ProfilePage() {
  const { token, user: ctxUser, refreshUser } = useAuth()
  const [detail, setDetail] = useState<User | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!token || !ctxUser) return
    let cancelled = false
    setLoading(true)
    apiFetch<User>(`/api/users/${ctxUser.id}`, { token })
      .then((u) => {
        if (!cancelled) {
          setDetail(u)
          setName(u.name)
          setEmail(u.email)
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setErr(e instanceof ApiError ? e.message : 'Failed to load profile')
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [token, ctxUser])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!token || !ctxUser) return
    setErr(null)
    setMsg(null)
    setSaving(true)
    try {
      const body: Record<string, string> = { name, email }
      if (password.length > 0) body.password = password
      await apiFetch<User>(`/api/users/${ctxUser.id}`, {
        method: 'PATCH',
        token,
        body: JSON.stringify(body),
      })
      setPassword('')
      setMsg('Profile updated successfully.')
      await refreshUser()
      const fresh = await apiFetch<User>(`/api/users/${ctxUser.id}`, { token })
      setDetail(fresh)
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Update failed')
    } finally {
      setSaving(false)
    }
  }

  if (loading && !detail) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-slate-600">
        <p>Loading profile...</p>
      </div>
    )
  }

  const current = detail ?? ctxUser
  const role = current?.role ?? 'user'
  const joinedAt = formatDate(current?.createdAt)
  const updatedAt = formatDate(current?.updatedAt)

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white/90 shadow-sm">
        <div className="grid gap-8 p-6 lg:grid-cols-[1.25fr_0.75fr] lg:p-8">
          <div>
            <span className="inline-flex rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
              Profile settings
            </span>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Your profile
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Update your name, email, and password from a lighter, clearer
              workspace.
            </p>
            {msg && (
              <p className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700" role="status">
                {msg}
              </p>
            )}
            {err && (
              <p className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
                {err}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Role
              </p>
              <p className="mt-2 text-lg font-semibold capitalize text-slate-900">
                {role}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Joined
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {joinedAt}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Updated
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {updatedAt}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Account
              </p>
              <p className="mt-2 truncate text-sm font-semibold text-slate-900">
                {current?.id.slice(0, 8) ?? '—'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Edit profile</h2>
              <p className="mt-1 text-sm text-slate-600">
                Keep your account details current.
              </p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {ctxUser?.role === 'admin' ? 'Admin can manage roles elsewhere' : 'Personal account'}
            </span>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Name
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
              />
            </div>
            <div>
              <label className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
              />
            </div>
            <div>
              <label className="text-xs font-medium uppercase tracking-wide text-slate-500">
                New password (optional)
              </label>
              <input
                type="password"
                autoComplete="new-password"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Leave blank to keep current password"
                className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save changes'}
            </button>
            <p className="text-sm text-slate-500">
              Changes apply only to your own account.
            </p>
          </div>
        </form>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/10 text-xl font-semibold">
                {(current?.name || ctxUser?.name || 'U').slice(0, 1).toUpperCase()}
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Account preview
                </p>
                <h3 className="mt-1 text-xl font-semibold">
                  {current?.name ?? 'User'}
                </h3>
                <p className="text-sm text-slate-300">{current?.email ?? '—'}</p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-white/10 p-3">
                <p className="text-slate-300">Role</p>
                <p className="mt-1 font-semibold capitalize">{role}</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <p className="text-slate-300">Member since</p>
                <p className="mt-1 font-semibold">{joinedAt}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900">Quick notes</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              The profile form keeps the surface calm and readable. If you need
              to change roles or manage accounts, use the home page tools as an
              admin.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
