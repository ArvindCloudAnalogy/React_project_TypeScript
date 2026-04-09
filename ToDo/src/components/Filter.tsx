import { FILTERS } from "../constants/Filter";
import type { Filter as FilterType } from "../types";

interface Props {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  counts: { all: number; active: number; completed: number };
}

const labels: Record<string, string> = {
  ALL: "All",
  ACTIVE: "Active",
  COMPLETED: "Done",
};



export default function Filter({ filter, setFilter, counts }: Props) {
  const countMap: Record<string, number> = {
    ALL: counts.all,
    ACTIVE: counts.active,
    COMPLETED: counts.completed,
  };

  return (
    <div className="flex gap-2 p-1  rounded-xl border border-zinc-700/50">
      {Object.values(FILTERS).map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xl font-serif transition-all duration-200
            ${filter === f
              ? "bg-emerald-300 text-black font-bold shadow-[0_0_12px_rgba(16,185,129,0.35)]"
              : "text-zinc-900 hover:text-blue-600 hover:bg-emerald-100"
            }`}
        >
         
          {labels[f]}
          <span className={`text-xs px-1.5 py-0.5 rounded-md font-bold
            ${filter === f ? "bg-black/20 text-black" : "bg-zinc-300 text-black"}`}>
            {countMap[f]}
          </span>
        </button>
      ))}
    </div>
  );
}