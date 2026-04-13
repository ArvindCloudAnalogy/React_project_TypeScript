import { Link } from 'react-router-dom'

const highlights = [
  {
    title: 'Member atlas',
    description:
      'A visual directory where every account is easy to scan and filter.',
  },
  {
    title: 'Personal profile lane',
    description:
      'Update identity details in a focused panel without navigating clutter.',
  },
  {
    title: 'Admin control ribbon',
    description:
      'Create, edit, and remove users from a single workflow screen.',
  },
]

export function PublicHomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="ui-nav sticky top-0 z-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-3 text-lg font-semibold tracking-tight text-slate-900"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-linear-to-br from-teal-500 to-orange-400 text-sm font-bold text-white shadow-sm">
              U
            </span>
            <span>
              UMS
              <span className="ml-2 hidden text-xs font-medium text-slate-500 sm:inline">
                User Management System
              </span>
            </span>
          </Link>

          <nav className="flex flex-wrap items-center gap-2">
            <Link to="/login" className="btn-ghost">
              Sign in
            </Link>
            <Link to="/register" className="btn-primary">
              Register
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid w-full gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <section className="space-y-7">
            <span className="ui-pill">Light Workspace</span>
            <div className="space-y-4">
              <h1 className="max-w-2xl text-5xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-6xl">
                User management with a softer palette and sharper structure.
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                The public entry screen introduces the platform clearly, while
                signed-in users move into a focused dashboard flow.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/login" className="btn-primary px-6 py-3">
                Sign in
              </Link>
              <Link to="/register" className="btn-ghost px-6 py-3">
                Create account
              </Link>
            </div>
            <div className="grid max-w-xl grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl border border-amber-100 bg-white/80 px-3 py-4">
                <p className="text-xl font-semibold text-slate-900">01</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">Public home</p>
              </div>
              <div className="rounded-2xl border border-amber-100 bg-white/80 px-3 py-4">
                <p className="text-xl font-semibold text-slate-900">02</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">Users area</p>
              </div>
              <div className="rounded-2xl border border-amber-100 bg-white/80 px-3 py-4">
                <p className="text-xl font-semibold text-slate-900">03</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">Profile panel</p>
              </div>
            </div>
          </section>

          <aside className="ui-shell relative overflow-hidden p-6 sm:p-7">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-orange-200/40 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-teal-200/40 blur-2xl" />
            <div className="relative grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {highlights.map((item) => (
                <div key={item.title} className="rounded-2xl border border-amber-100 bg-white/85 p-5">
                  <h2 className="text-base font-semibold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="relative mt-6 rounded-2xl border border-teal-200 bg-teal-50 p-5 text-teal-900">
              <p className="text-xs uppercase tracking-[0.2em] text-teal-700">Navigation note</p>
              <p className="mt-3 text-sm leading-6 text-teal-900/90">
                Login and register stay visible in the navbar for immediate access on desktop and mobile.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
