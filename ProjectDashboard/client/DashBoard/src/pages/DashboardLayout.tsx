import { NavLink, Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import { PROJECTS } from "../config/projects";

function SidebarIcon({ active }: { active: boolean }) {
  return (
    <span
      className={[
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[13px] font-semibold transition-colors",
        active
          ? "bg-indigo-500/20 text-indigo-200 ring-1 ring-indigo-400/30"
          : "bg-slate-800/80 text-slate-400 group-hover:bg-slate-800 group-hover:text-slate-300",
      ].join(" ")}
      aria-hidden
    >
      ◈
    </span>
  );
}

export default function DashboardLayout() {
  return (
    <div className="h-screen flex flex-col bg-slate-100">
      <Navbar />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <aside className="flex w-[17.5rem] shrink-0 flex-col border-r border-slate-800/60 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white shadow-[4px_0_24px_-8px_rgba(0,0,0,0.35)]">
          <div className="border-b border-white/5 px-5 py-5">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
              CloudAnalogy
            </p>
            <h2 className="mt-1.5 text-lg font-semibold tracking-tight text-white">Projects</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Open a project or previews load in the panel.
            </p>
          </div>

          <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4" aria-label="Projects">
            {PROJECTS.map((p) => (
              <NavLink
                key={p.id}
                to={`project/${p.id}`}
                className={({ isActive }) =>
                  [
                    "group flex items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-all duration-200",
                    isActive
                      ? "bg-white/[0.08] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200",
                  ].join(" ")
                }
              >
                {({ isActive }) => (
                  <>
                    <SidebarIcon active={isActive} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{p.name}</span>
                      <span className="block truncate font-mono text-[0.7rem] text-slate-500 group-hover:text-slate-400">
                        {p.hint}
                      </span>
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="border-t border-white/5 px-5 py-4">
            <p className="text-[0.7rem] leading-relaxed text-slate-500">
              Add more apps in{" "}
              <code className="rounded bg-slate-800/80 px-1 py-0.5 font-mono text-slate-400">
                src/config/projects.ts
              </code>
            </p>
          </div>
        </aside>

        <main className="min-h-0 flex-1 overflow-hidden bg-slate-100/90">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
