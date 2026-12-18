import * as React from "react"
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible"
import { Check, ChevronRight, CircleAlert, Circle } from "lucide-react"
import { cn } from "../../lib/utils"
import { Spinner } from "./spinner"

export type TraceStatus = "done" | "running" | "error" | "pending"

/** Ход работы по шагам (как «Читаем документ»): каждый шаг со статусом, вложенные шаги раскрываются. */
export function Trace({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol className={cn("flex flex-col", className)} {...props} />
}

const icons: Record<TraceStatus, React.ReactNode> = {
  done: <Check className="size-4 text-fg-success" aria-label="Готово" />,
  running: <Spinner size={16} label="Выполняется" />,
  error: <CircleAlert className="size-4 text-fg-danger" aria-label="Ошибка" />,
  pending: <Circle className="size-4 text-fg-disabled" aria-label="Ожидает" />,
}

export interface TraceStepProps extends Omit<React.ComponentProps<"li">, "title"> {
  title: React.ReactNode
  description?: React.ReactNode
  status?: TraceStatus
  /** Справа: время, число страниц. */
  meta?: React.ReactNode
  defaultOpen?: boolean
}

export function TraceStep({ title, description, status = "done", meta, defaultOpen, children, className, ...props }: TraceStepProps) {
  const head = (
    <>
      <span className="flex size-5 shrink-0 items-center justify-center">{icons[status]}</span>
      <span className="flex min-w-0 flex-1 flex-col text-left">
        <span className={cn("text-body-m", status === "pending" ? "text-fg-tertiary" : "text-fg", status === "running" && "font-medium")}>{title}</span>
        {description && <span className="text-caption text-fg-secondary">{description}</span>}
      </span>
      {meta && <span className="shrink-0 text-caption text-fg-tertiary tabular-nums">{meta}</span>}
    </>
  )
  return (
    <li className={cn("relative", className)} {...props}>
      {children ? (
        <BaseCollapsible.Root defaultOpen={defaultOpen}>
          <BaseCollapsible.Trigger className="group flex w-full items-start gap-3 rounded-sm py-2 cursor-pointer hover:bg-hover">
            {head}
            <ChevronRight className="mt-0.5 size-4 shrink-0 text-icon-secondary transition-transform duration-fast group-data-panel-open:rotate-90" />
          </BaseCollapsible.Trigger>
          <BaseCollapsible.Panel className="h-[var(--collapsible-panel-height)] overflow-hidden transition-[height] duration-base ease-out data-starting-style:h-0 data-ending-style:h-0">
            <div className="ml-2.5 border-l border-line pl-5">{children}</div>
          </BaseCollapsible.Panel>
        </BaseCollapsible.Root>
      ) : (
        <div className="flex items-start gap-3 py-2">{head}</div>
      )}
    </li>
  )
}
