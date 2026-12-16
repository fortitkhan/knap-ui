import * as React from "react"
import { cn, focusRing } from "../../lib/utils"

export type SidebarItem = { label: string; href: string; icon?: React.ReactNode; badge?: React.ReactNode }

/** Боковое меню внутренних сервисов. */
export function Sidebar({ items, activeHref, header, footer, className }: { items: SidebarItem[]; activeHref?: string; header?: React.ReactNode; footer?: React.ReactNode; className?: string }) {
  return (
    <aside className={cn("flex h-full w-64 flex-col gap-4 border-r border-line bg-subtle p-3", className)}>
      {header && <div className="px-2 py-2">{header}</div>}
      <nav aria-label="Основное меню" className="flex-1">
        <ul className="flex flex-col gap-0.5">
          {items.map((it) => {
            const active = it.href === activeHref
            return (
              <li key={it.href}>
                <a
                  href={it.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-control-m items-center gap-3 rounded-sm px-3 text-body-m text-fg-secondary hover:bg-action-secondary hover:text-fg [&_svg]:size-5",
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
