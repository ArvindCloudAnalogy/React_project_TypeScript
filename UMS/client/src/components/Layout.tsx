import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Layout() {
  const { user, logout } = useAuth()

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-all ${
      isActive
        ? 'bg-teal-600 text-white shadow-sm'
        : 'text-slate-600 hover:bg-amber-100 hover:text-slate-900'
    }`

  return (
    <div className="flex min-h-screen flex-col">
      <header className="ui-nav sticky top-0 z-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            to="/users"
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
            <NavLink to="/users" end className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/profile" className={linkClass}>
              Profile
            </NavLink>
            {user && (
              <span className="hidden rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600 sm:inline-flex">
                {user.name}
              </span>
            )}
            <button
              type="button"
              onClick={logout}
              className="btn-danger"
            >
              Log out
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <Outlet />
      </main>
    </div>
  )
}
