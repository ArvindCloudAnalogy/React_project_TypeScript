import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { useAuth } from '../context/AuthContext'
import { apiFetch, ApiError } from '../lib/api'
import type { User, UserRole } from '../types/user'

function formatDate(iso?: string) {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleString()
  } catch {
    return '—'
  }
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

type FormState = {
  name: string
  email: string
  password: string
  role: UserRole
}

const emptyForm: FormState = {
  name: '',
  email: '',
  password: '',
  role: 'user',
}

export function UsersPage() {
  const { token, user: me } = useAuth()
  const isAdmin = me?.role === 'admin'
  const [users, setUsers] = useState<User[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const [modal, setModal] = useState<'create' | 'edit' | null>(null)
  const [editing, setEditing] = useState<User | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [formError, setFormError] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!token) return
    setLoadError(null)
    try {
      const list = await apiFetch<User[]>('/api/users', { token })
      setUsers(list)
    } catch (e) {
      setLoadError(e instanceof ApiError ? e.message : 'Failed to load users')
    }
  }, [token])

  useEffect(() => {
    void load()
  }, [load])

  function openCreate() {
    if (!isAdmin) return
    setForm(emptyForm)
    setFormError(null)
    setEditing(null)
    setModal('create')
  }

  function openEdit(u: User) {
    if (!isAdmin) return
    setForm({
      name: u.name,
      email: u.email,
      password: '',
      role: u.role,
    })
    setFormError(null)
    setEditing(u)
    setModal('edit')
  }

  function closeModal() {
    setModal(null)
    setEditing(null)
    setFormError(null)
  }

  async function submitForm(e: FormEvent) {
    e.preventDefault()
    if (!token) return
    setFormError(null)
    setBusy(true)
    try {
      if (modal === 'create') {
        if (!form.password || form.password.length < 6) {
          setFormError('Password must be at least 6 characters')
          return
        }
        await apiFetch<User>('/api/users', {
          method: 'POST',
          token,
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            password: form.password,
            role: form.role,
          }),
        })
      } else if (modal === 'edit' && editing) {
        const body: Record<string, unknown> = {
          name: form.name,
          email: form.email,
          role: form.role,
        }
        if (form.password) body.password = form.password
        await apiFetch<User>(`/api/users/${editing.id}`, {
          method: 'PATCH',
          token,
          body: JSON.stringify(body),
        })
      }
      closeModal()
      await load()
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : 'Request failed')
    } finally {
      setBusy(false)
    }
  }

  async function removeUser(u: User) {
    if (!token || !isAdmin) return
    if (!confirm(`Delete user ${u.email}? This cannot be undone.`)) return
    setBusy(true)
    try {
      await apiFetch(`/api/users/${u.id}`, { method: 'DELETE', token })
      await load()
    } catch (e) {
      alert(e instanceof ApiError ? e.message : 'Delete failed')
    } finally {
      setBusy(false)
    }
  }

  const totalUsers = users.length
  const adminCount = users.filter((u) => u.role === 'admin').length
  const newestUser = users[0]

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white/90 shadow-sm">
        <div className="grid gap-8 p-6 lg:grid-cols-[1.3fr_0.7fr] lg:p-8">
          <div>
            <span className="inline-flex rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
              Home
            </span>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Community directory
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Every signed-in user can browse the current roster. Admins can
              manage accounts from the same screen without leaving the home page.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
                Signed in as {me?.name}
              </span>
              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
                {isAdmin ? 'Admin access enabled' : 'Read-only access'}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Users
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {totalUsers}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Admins
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {adminCount}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Your role
              </p>
              <p className="mt-2 text-2xl font-semibold capitalize text-slate-900">
                {me?.role ?? 'user'}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Latest
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {newestUser?.name ?? '—'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">All users</h2>
          <p className="mt-1 text-sm text-slate-600">
            Latest members first, with quick admin actions when available.
          </p>
        </div>
        {isAdmin && (
          <button
            type="button"
            onClick={openCreate}
            disabled={busy}
            className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            Add user
          </button>
        )}
      </section>

      {loadError && (
        <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
          {loadError}
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {users.map((u) => {
          const isMe = me?.id === u.id
          return (
            <article
              key={u.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-sky-500 to-indigo-600 text-sm font-semibold text-white shadow-sm">
                    {getInitials(u.name) || 'U'}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-slate-900">
                      {u.name}
                    </h3>
                    <p className="truncate text-sm text-slate-500">{u.email}</p>
                  </div>
                </div>
                <span
                  className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                    u.role === 'admin'
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {u.role}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Joined
                  </p>
                  <p className="mt-1 font-medium text-slate-900">
                    {formatDate(u.createdAt)}
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Status
                  </p>
                  <p className="mt-1 font-medium text-slate-900">
                    {isMe ? 'You' : 'Member'}
                  </p>
                </div>
              </div>

              {isAdmin && (
                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(u)}
                    disabled={busy}
                    className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:opacity-50"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => removeUser(u)}
                    disabled={busy}
                    className="rounded-full border border-rose-200 px-4 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-50 disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              )}
            </article>
          )
        })}
      </div>

      {users.length === 0 && !loadError && (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 py-10 text-center text-slate-500">
          No users yet.
        </div>
      )}

      {modal && (
        <div
          className="fixed inset-0 z-20 flex items-center justify-center bg-slate-950/30 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-950/10">
            <h2 className="text-lg font-semibold text-slate-900">
              {modal === 'create' ? 'New user' : 'Edit user'}
            </h2>
            <form onSubmit={submitForm} className="mt-5 space-y-4">
              {formError && (
                <p className="rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700" role="alert">
                  {formError}
                </p>
              )}
              <div>
                <label className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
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
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                />
              </div>
              <div>
                <label className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {modal === 'create'
                    ? 'Password'
                    : 'New password (leave blank to keep)'}
                </label>
                <input
                  type="password"
                  required={modal === 'create'}
                  minLength={modal === 'create' ? 6 : undefined}
                  value={form.password}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, password: e.target.value }))
                  }
                  className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                />
              </div>
              <div>
                <label className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Role
                </label>
                <select
                  value={form.role}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      role: e.target.value as UserRole,
                    }))
                  }
                  className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                >
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={busy}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
                >
                  {busy ? 'Saving…' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
