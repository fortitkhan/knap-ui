import { Progress as BaseProgress } from "@base-ui/react/progress"
import { cn } from "../../lib/utils"

/** Линейный прогресс. value: 0–100 или null для неопределённого. */
export function Progress({
  value,
  label,
  showValue,
  tone = "brand",
  className,
}: { value: number | null; label?: string; showValue?: boolean; tone?: "brand" | "success" | "danger"; className?: string }) {
  const bar = { brand: "bg-action", success: "bg-action-success", danger: "bg-action-danger" }[tone]
  return (
    <BaseProgress.Root value={value} className={cn("flex w-full flex-col gap-2", className)}>
      {(label || showValue) && (
        <div className="flex justify-between text-caption text-fg-secondary">
          {label && <BaseProgress.Label>{label}</BaseProgress.Label>}
          {showValue && <BaseProgress.Value />}
        </div>
      )}
      <BaseProgress.Track className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <BaseProgress.Indicator className={cn("h-full rounded-full transition-[width] duration-base ease-out", bar)} />
      </BaseProgress.Track>
    </BaseProgress.Root>
  )
}
