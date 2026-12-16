import { cn } from "../../lib/utils"

/** ЗАГЛУШКА. Замените на SVG логотипа КНАП. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-body-l font-semibold text-fg", className)}>
      <span aria-hidden className="size-7 rounded-sm bg-brand" />
      КНАП
    </span>
  )
}
