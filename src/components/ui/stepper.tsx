import { Check } from "lucide-react"
import { cn } from "../../lib/utils"

/** Шаги процесса (оформление заявки). current — индекс текущего шага с 0. */
export function Stepper({ steps, current, className }: { steps: string[]; current: number; className?: string }) {
  return (
    <ol className={cn("flex w-full items-center gap-2", className)}>
      {steps.map((label, i) => {
        const state = i < current ? "done" : i === current ? "current" : "todo"
        return (
          <li key={label} aria-current={state === "current" ? "step" : undefined} className="flex flex-1 items-center gap-2 last:flex-none">
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full text-caption font-medium",
                state === "done" && "bg-action text-fg-inverse",
                state === "current" && "border-2 border-action text-fg-brand",
                state === "todo" && "border border-line-strong text-fg-tertiary",
              )}
            >
              {state === "done" ? <Check className="size-4" aria-hidden /> : i + 1}
            </span>
            <span className={cn("whitespace-nowrap text-body-m", state === "todo" ? "text-fg-tertiary" : "text-fg font-medium")}>
              {label}
              {state === "done" && <span className="sr-only"> (выполнено)</span>}
            </span>
            {i < steps.length - 1 && <span aria-hidden className={cn("h-px flex-1", i < current ? "bg-action" : "bg-line-strong")} />}
          </li>
        )
      })}
    </ol>
  )
}
