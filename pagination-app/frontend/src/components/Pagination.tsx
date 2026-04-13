import type { PaginationMeta } from "../types";

interface Props {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
  loading?: boolean;
}

export function Pagination({ meta, onPageChange, loading }: Props) {
  const { page, totalPages, total, limit } = meta;
  const isLoading = loading ?? false;

  const getPages = (): (number | "...")[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);

    const pages: (number | "...")[] = [1];
    if (page > 3) pages.push("...");

    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
      pages.push(i);
    }

    if (page < totalPages - 2) pages.push("...");
    pages.push(totalPages);
    return pages;
  };

  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div className="flex flex-col items-center justify-between gap-4 pt-4 sm:flex-row">
      <p className="font-mono text-xs text-slate-text">
        <span className="font-medium text-acid-500">
          {from}-{to}
        </span>{" "}
        of <span className="text-slate-700">{total}</span> records
      </p>

      <div className="flex items-center gap-1">
        <NavBtn onClick={() => onPageChange(page - 1)} disabled={page === 1 || isLoading} label="< Prev" />

        {getPages().map((p, i) =>
          p === "..." ? (
            <span key={`ellipsis-${i}`} className="select-none px-2 font-mono text-sm text-slate-text">
              ...
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              disabled={isLoading}
              className={`
                h-9 w-9 rounded-lg border font-mono text-sm font-medium transition-all duration-150
                ${
                  p === page
                    ? "border-acid-500 bg-acid-400 text-white shadow-sm shadow-acid-400/20"
                    : "border-slate-200 bg-white text-slate-700 hover:border-acid-400 hover:bg-blue-50 hover:text-slate-900"
                }
                disabled:cursor-not-allowed disabled:opacity-40
              `}
            >
              {p}
            </button>
          )
        )}

        <NavBtn onClick={() => onPageChange(page + 1)} disabled={page === totalPages || isLoading} label="Next >" />
      </div>
    </div>
  );
}

function NavBtn({ onClick, disabled, label }: { onClick: () => void; disabled: boolean; label: string }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="
        h-9 rounded-lg border border-slate-200 bg-white px-3 font-mono text-sm font-medium text-slate-700
        transition-all duration-150 hover:border-acid-400 hover:bg-blue-50 hover:text-slate-900
        disabled:cursor-not-allowed disabled:opacity-30
      "
    >
      {label}
    </button>
  );
}
