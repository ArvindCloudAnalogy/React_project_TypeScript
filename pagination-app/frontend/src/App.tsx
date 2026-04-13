import { FiltersBar } from "./components/FiltersBar";
import { Pagination } from "./components/Pagination";
import { UserTable } from "./components/UserTable";
import { usePagination } from "./hooks/usePagination";

export default function App() {
  const { params, response, loading, error, goToPage, setLimit, setSearch, setDepartment, setStatus, setSort } =
    usePagination();

  return (
    <div className="min-h-screen bg-blue-50 font-body text-slate-900">
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(37,99,235,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.12) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-10">
          <div className="mb-2 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-acid-400 shadow-sm shadow-acid-400/20">
              <span className="font-display text-sm font-800 text-white">P</span>
            </div>
            <span className="font-display text-sm font-600 uppercase tracking-widest text-slate-text">
              Pagination
            </span>
          </div>
          <h1 className="font-display text-4xl font-800 leading-none tracking-tight text-slate-900">
            User Directory
          </h1>
          <p className="mt-2 text-sm text-slate-text">Server-side pagination · Sort · Filter · Search</p>
        </header>

        {response && (
          <div className="mb-6 grid grid-cols-1 gap-4 animate-fade-in sm:grid-cols-3">
            {[
              { label: "Total Users", value: response.meta.total },
              { label: "Current Page", value: `${response.meta.page} / ${response.meta.totalPages}` },
              { label: "Showing", value: response.data.length },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm shadow-slate-200/80"
              >
                <p className="mb-1 font-mono text-xs uppercase tracking-widest text-slate-text">{label}</p>
                <p className="font-display text-2xl font-700 text-slate-900">{value}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm shadow-slate-200/70">
          <FiltersBar
            params={params}
            onSearch={setSearch}
            onDepartment={setDepartment}
            onStatus={setStatus}
            onLimit={setLimit}
          />
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            Warning: {error}. Is the backend running on port 4000?
          </div>
        )}

        <UserTable users={response?.data ?? []} loading={loading} params={params} onSort={setSort} />

        {response?.meta && <Pagination meta={response.meta} onPageChange={goToPage} loading={loading} />}
      </div>
    </div>
  );
}
