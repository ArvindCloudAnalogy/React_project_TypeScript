import type { User } from "../types";

interface AppHeaderProps {
  user: User | null;
  headerText: string;
  isAdmin: boolean;
  activeTab: "feed" | "admin";
  onToggleTab: () => void;
  onLogout: () => void;
}

export function AppHeader({ user, headerText, isAdmin, activeTab, onToggleTab, onLogout }: AppHeaderProps) {
  return (
    <section className={`glass-card p-5 sm:p-6 ${!user ? "mx-auto w-full max-w-3xl" : ""}`}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-brand-mint">Spotify Clone</p>
          <h1 className="text-2xl font-black leading-tight sm:text-4xl">Stream and Create</h1>
          <p className="mt-2 max-w-xl text-brand-faded">{headerText}</p>
        </div>

        {user ? (
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end sm:gap-3">
            {isAdmin ? (
              <button className="btn-secondary" onClick={onToggleTab}>
                {activeTab === "admin" ? "Open Feed" : "Open Admin"}
              </button>
            ) : null}
            <div className="rounded-full border border-brand-border px-4 py-2 text-xs sm:text-sm">
              {user.username} · {user.role}
            </div>
            <button className="btn-secondary" onClick={onLogout}>
              Logout
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
