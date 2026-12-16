import { ChevronRight } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"

export type Crumb = { label: string; href?: string }

/** Хлебные крошки. Последний пункт — текущая страница. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Навигационная цепочка" className={className}>
      <ol className="flex flex-wrap items-center gap-1 text-body-m">
        {items.map((c, i) => {
          const last = i === items.length - 1
          return (
            <li key={i} className="flex items-center gap-1">
              {last || !c.href ? (
                <span aria-current={last ? "page" : undefined} className={last ? "text-fg" : "text-fg-secondary"}>{c.label}</span>
              ) : (
                <a href={c.href} className={cn("rounded-xs text-fg-secondary hover:text-fg", focusRing)}>{c.label}</a>
              )}
              {!last && <ChevronRight className="size-4 text-icon-secondary" aria-hidden />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
