import * as React from "react"
import { cn } from "../../lib/utils"

/** Пустое состояние: нет данных, ничего не найдено. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: { icon?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-3 px-6 py-12 text-center", className)}>
      {icon && <div className="flex size-12 items-center justify-center rounded-full bg-brand-subtle text-icon-brand [&_svg]:size-6">{icon}</div>}
      <p className="text-body-l font-medium text-fg">{title}</p>
      {description && <p className="max-w-sm text-body-m text-fg-secondary">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
