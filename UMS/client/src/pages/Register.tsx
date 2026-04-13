import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ApiError } from '../lib/api'

export function Register() {
  const { register, token, loading } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-600">
        <p>Loading…</p>
      </div>
    )
  }

  if (token) {
    return <Navigate to="/users" replace />
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErr(null)
    setPending(true)
    try {
      await register(email, password, name)
      navigate('/users', { replace: true })
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Something went wrong')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <section className="hidden lg:block">
          <div className="ui-pill">
            Start here
          </div>
          <h1 className="mt-5 max-w-xl text-5xl font-semibold leading-tight tracking-tight text-slate-900">
            Create your account and enter the directory in one step.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">
            Designed with warm contrast and clear hierarchy for an instant, readable signup flow.
          </p>
          <div className="mt-8 rounded-2xl border border-teal-200 bg-teal-50/80 px-4 py-4 text-sm text-teal-900">
            First account is automatically assigned admin privileges.
          </div>
        </section>
        <div className="ui-shell p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-slate-900">Create account</h1>
            <p className="mt-2 text-sm text-slate-500">
              The first user in the database becomes an admin automatically.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {err && (
              <div
                className="rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700"
                role="alert"
              >
                {err}
              </div>
            )}
            <div>
            <label
              htmlFor="name"
              className="block text-xs font-medium uppercase tracking-wide text-slate-500"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-soft"
            />
          </div>
            <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium uppercase tracking-wide text-slate-500"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-soft"
            />
          </div>
            <div>
            <label
              htmlFor="password"
              className="block text-xs font-medium uppercase tracking-wide text-slate-500"
            >
              Password (min 6 characters)
            </label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-soft"
            />
          </div>
            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-2xl bg-teal-600 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-50"
            >
              {pending ? 'Creating…' : 'Register'}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-teal-700 hover:text-teal-800">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
