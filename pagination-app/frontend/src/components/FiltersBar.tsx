import { useEffect, useRef, useState, type CSSProperties, type ChangeEvent } from "react";
import { fetchDepartments } from "../api/users";
import type { QueryParams } from "../types";

interface Props {
  params: QueryParams;
  onSearch: (v: string) => void;
  onDepartment: (v: string) => void;
  onStatus: (v: string) => void;
  onLimit: (v: number) => void;
}

const STATUSES = ["active", "inactive", "pending"];
const LIMITS = [5, 10, 20, 50];

export function FiltersBar({ params, onSearch, onDepartment, onStatus, onLimit }: Props) {
  const [departments, setDepartments] = useState<string[]>([]);
  const [searchVal, setSearchVal] = useState(params.search);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    fetchDepartments().then(setDepartments).catch(console.error);
  }, []);

  useEffect(() => {
    setSearchVal(params.search);
  }, [params.search]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchVal(value);

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => onSearch(value), 350);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative min-w-48 flex-1">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 select-none text-sm text-slate-text">
          ⌕
        </span>
        <input
          type="text"
          value={searchVal}
          onChange={handleSearch}
          placeholder="Search name, email, dept..."
          className="
            h-11 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 text-sm text-slate-900
            placeholder:text-slate-text shadow-sm shadow-slate-200/70 transition-all duration-150
            focus:border-acid-400/60 focus:outline-none focus:ring-2 focus:ring-acid-400/15
          "
        />
      </div>

      <Select
        value={params.department}
        onChange={onDepartment}
        options={["", ...departments]}
        labels={["All Departments", ...departments]}
      />

      <Select
        value={params.status}
        onChange={onStatus}
        options={["", ...STATUSES]}
        labels={["All Status", ...STATUSES.map((s) => s.charAt(0).toUpperCase() + s.slice(1))]}
      />

      <div className="flex items-center gap-2">
        <span className="whitespace-nowrap font-mono text-xs text-slate-text">Per page</span>
        <Select
          value={String(params.limit)}
          onChange={(v) => onLimit(Number(v))}
          options={LIMITS.map(String)}
          labels={LIMITS.map(String)}
        />
      </div>
    </div>
  );
}

function Select({
  value,
  onChange,
  options,
  labels,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  labels: string[];
}) {
  const selectStyle: CSSProperties = {
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2364748b' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")",
    backgroundPosition: "right 10px center",
    backgroundRepeat: "no-repeat",
  };

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={selectStyle}
      className="
        h-11 rounded-xl border border-slate-200 bg-white px-3 pr-8 text-sm text-slate-900
        shadow-sm shadow-slate-200/70 transition-all duration-150 appearance-none
        focus:border-acid-400/60 focus:outline-none focus:ring-2 focus:ring-acid-400/15
      "
    >
      {options.map((option, index) => (
        <option key={option} value={option}>
          {labels[index]}
        </option>
      ))}
    </select>
  );
}
