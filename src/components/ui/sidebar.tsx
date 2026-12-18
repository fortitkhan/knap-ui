import * as React from "react"
import { cn, focusRing } from "../../lib/utils"

export type SidebarItem = { label: string; href: string; icon?: React.ReactNode; badge?: React.ReactNode }

/** Боковое меню внутренних сервисов. */
export function Sidebar({ items, activeHref, header, footer, className }: { items: SidebarItem[]; activeHref?: string; header?: React.ReactNode; footer?: React.ReactNode; className?: string }) {
  return (
    <aside className={cn("flex h-full w-64 flex-col gap-4 border-r border-line bg-surface px-3 pb-4", className)}>
      {header && <div className="flex h-16 shrink-0 items-center px-3">{header}</div>}
      <nav aria-label="Основное меню" className="flex-1">
        <ul className="flex flex-col gap-1">
          {items.map((it) => {
            const active = it.href === activeHref
            return (
              <li key={it.href}>
                <a
                  href={it.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-control-m items-center gap-2 rounded-md px-3 text-body-m font-medium text-fg-secondary hover:bg-hover hover:text-fg [&_svg]:size-5",
                    active && "bg-brand-subtle font-medium text-fg-brand hover:bg-brand-subtle hover:text-fg-brand",
                    focusRing,
                  )}
                >
                  {it.icon}
                  <span className="flex-1 truncate">{it.label}</span>
                  {it.badge}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
      {footer}
    </aside>
  )
}
