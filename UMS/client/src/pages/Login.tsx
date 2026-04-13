import { useState } from 'react'
import { Link, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ApiError } from '../lib/api'

export function Login() {
  const { login, token, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: { pathname: string } })?.from
    ?.pathname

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
    return <Navigate to={from || '/users'} replace />
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErr(null)
    setPending(true)
    try {
      await login(email, password)
      navigate(from && from !== '/login' ? from : '/users', { replace: true })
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
            Welcome back
          </div>
          <h1 className="mt-5 max-w-xl text-5xl font-semibold leading-tight tracking-tight text-slate-900">
            Continue where you left off in your user workspace.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">
            Built for clarity: warm neutrals, calm contrast, and direct actions.
          </p>
          <div className="mt-8 space-y-3">
            <div className="rounded-2xl border border-amber-100 bg-white/80 px-4 py-3 text-sm text-slate-700">
              Public home for visitors
            </div>
            <div className="rounded-2xl border border-amber-100 bg-white/80 px-4 py-3 text-sm text-slate-700">
              Protected users area after login
            </div>
          </div>
        </section>
        <div className="ui-shell p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-slate-900">Sign in</h1>
            <p className="mt-2 text-sm text-slate-500">
              Use your account to access the home page and profile settings.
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
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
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
              {pending ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            No account?{' '}
            <Link to="/register" className="font-medium text-teal-700 hover:text-teal-800">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
