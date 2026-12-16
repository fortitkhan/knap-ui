import * as React from "react"
import { cn } from "../../lib/utils"
import { Logo } from "./logo"

/** Шапка. variant="site" — для сайта (высота 72), "service" — для сервисов (56). */
export function Header({ variant = "service", logo = <Logo />, nav, actions, className }: { variant?: "site" | "service"; logo?: React.ReactNode; nav?: React.ReactNode; actions?: React.ReactNode; className?: string }) {
  return (
    <header className={cn("flex w-full items-center gap-8 border-b border-line bg-page px-6", variant === "site" ? "h-18" : "h-14", className)}>
      {logo}
      {nav && <nav aria-label="Разделы" className="flex flex-1 items-center gap-6 text-body-m">{nav}</nav>}
      <div className="ml-auto flex items-center gap-2">{actions}</div>
    </header>
  )
}
