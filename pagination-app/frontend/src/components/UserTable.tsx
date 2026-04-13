import type { QueryParams, User } from "../types";

interface Props {
  users: User[];
  loading: boolean;
  params: QueryParams;
  onSort: (col: keyof User) => void;
}

const COLS: { key: keyof User; label: string; sortable: boolean }[] = [
  { key: "id", label: "#", sortable: true },
  { key: "name", label: "Name", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "department", label: "Department", sortable: true },
  { key: "role", label: "Role", sortable: true },
  { key: "joinDate", label: "Joined", sortable: true },
  { key: "status", label: "Status", sortable: true },
];

const STATUS_STYLES: Record<User["status"], string> = {
  active: "border-emerald-200 bg-emerald-50 text-emerald-700",
  inactive: "border-rose-200 bg-rose-50 text-rose-700",
  pending: "border-amber-200 bg-amber-50 text-amber-700",
};

const DEPT_COLORS: Record<string, string> = {
  Engineering: "text-blue-700",
  Design: "text-fuchsia-700",
  Marketing: "text-pink-700",
  Sales: "text-orange-700",
  HR: "text-emerald-700",
  Finance: "text-yellow-700",
  DevOps: "text-cyan-700",
  Product: "text-rose-700",
};

export function UserTable({ users, loading, params, onSort }: Props) {
  const skeletonRows = Array.from({ length: params.limit });

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/80">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            {COLS.map((col) => (
              <th
                key={col.key}
                onClick={() => col.sortable && onSort(col.key)}
                className={`
                  px-4 py-3 text-left font-display text-xs font-600 uppercase tracking-widest text-slate-text
                  ${col.sortable ? "cursor-pointer transition-colors duration-150 hover:text-slate-900" : ""}
                `}
              >
                <span className="flex items-center gap-1">
                  {col.label}
                  {col.sortable && <SortIcon active={params.sortBy === col.key} direction={params.sortOrder} />}
                </span>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {loading ? (
            skeletonRows.map((_, i) => <SkeletonRow key={i} />)
          ) : users.length === 0 ? (
            <tr>
              <td colSpan={7} className="py-20 text-center text-slate-text">
                <div className="mb-3 text-4xl text-slate-300">∅</div>
                <p className="text-sm">No users match your filters</p>
              </td>
            </tr>
          ) : (
            users.map((user, i) => (
              <tr
                key={user.id}
                className="animate-fade-in border-b border-slate-200 last:border-0 transition-colors duration-100 hover:bg-blue-50/70"
                style={{ animationDelay: `${i * 25}ms` }}
              >
                <td className="px-4 py-3.5 font-mono text-xs text-slate-text">{user.id}</td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar name={user.name} id={user.id} />
                    <span className="text-sm font-medium text-slate-900">{user.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-slate-600">{user.email}</td>
                <td className="px-4 py-3.5 text-sm font-medium">
                  <span className={DEPT_COLORS[user.department] ?? "text-slate-700"}>{user.department}</span>
                </td>
                <td className="px-4 py-3.5 text-sm text-slate-600">{user.role}</td>
                <td className="px-4 py-3.5 font-mono text-xs text-slate-500">{user.joinDate}</td>
                <td className="px-4 py-3.5">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[user.status]}`}
                  >
                    {user.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function Avatar({ name, id }: { name: string; id: number }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const hues = [210, 260, 170, 340, 30, 190, 300, 140];
  const hue = hues[id % hues.length];

  return (
    <div
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
      style={{ background: `hsl(${hue} 75% 92%)`, color: `hsl(${hue} 65% 34%)` }}
    >
      {initials}
    </div>
  );
}

function SortIcon({ active, direction }: { active: boolean; direction: "asc" | "desc" }) {
  return (
    <span className={`text-[10px] transition-opacity ${active ? "text-acid-500 opacity-100" : "opacity-30"}`}>
      {active ? (direction === "asc" ? "▲" : "▼") : "↕"}
    </span>
  );
}

function SkeletonRow() {
  return (
    <tr className="border-b border-slate-200">
      {Array.from({ length: 7 }).map((_, i) => (
        <td key={i} className="px-4 py-3.5">
          <div
            className="h-4 animate-pulse rounded-md bg-slate-200"
            style={{ width: `${[30, 120, 160, 90, 70, 80, 60][i]}px` }}
          />
        </td>
      ))}
    </tr>
  );
}
