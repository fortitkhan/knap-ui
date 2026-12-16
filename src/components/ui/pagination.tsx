import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"

function range(page: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  if (page <= 4) return [1, 2, 3, 4, 5, "…", total]
  if (page >= total - 3) return [1, "…", total - 4, total - 3, total - 2, total - 1, total]
  return [1, "…", page - 1, page, page + 1, "…", total]
}

const item = cn("flex size-control-s items-center justify-center rounded-sm text-body-m cursor-pointer hover:bg-action-secondary disabled:cursor-not-allowed disabled:text-fg-disabled disabled:hover:bg-transparent", focusRing)

/** Постраничная навигация. page начинается с 1. */
export function Pagination({ page, total, onPageChange, className }: { page: number; total: number; onPageChange: (p: number) => void; className?: string }) {
  return (
    <nav aria-label="Страницы" className={cn("flex items-center gap-1", className)}>
      <button type="button" className={item} disabled={page <= 1} onClick={() => onPageChange(page - 1)} aria-label="Предыдущая страница">
        <ChevronLeft className="size-4" />
      </button>
      {range(page, total).map((p, i) =>
        p === "…" ? (
          <span key={`e${i}`} className="flex size-control-s items-center justify-center text-fg-tertiary">…</span>
        ) : (
          <button
            key={p}
            type="button"
            aria-current={p === page ? "page" : undefined}
            onClick={() => onPageChange(p)}
            className={cn(item, p === page && "bg-brand-subtle font-medium text-fg-brand hover:bg-brand-subtle")}
          >
            {p}
          </button>
        ),
      )}
      <button type="button" className={item} disabled={page >= total} onClick={() => onPageChange(page + 1)} aria-label="Следующая страница">
        <ChevronRight className="size-4" />
      </button>
    </nav>
  )
}
