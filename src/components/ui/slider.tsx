import * as React from "react"
import { Slider as BaseSlider } from "@base-ui/react/slider"
import { cn, focusRing } from "../../lib/utils"

/** Ползунок: одно значение или диапазон (передайте массив в defaultValue). */
export function Slider({ className, ...props }: React.ComponentProps<typeof BaseSlider.Root>) {
  const value = props.value ?? props.defaultValue
  const count = Array.isArray(value) ? value.length : 1
  return (
    <BaseSlider.Root className={cn("w-full data-disabled:opacity-50", className)} {...props}>
      <BaseSlider.Control className="flex h-5 w-full touch-none items-center select-none data-disabled:cursor-not-allowed">
        <BaseSlider.Track className="h-1 w-full rounded-full bg-track">
          <BaseSlider.Indicator className="rounded-full bg-action" />
          {Array.from({ length: count }, (_, i) => (
            <BaseSlider.Thumb
              key={i}
              index={count > 1 ? i : undefined}
              className={cn(
                "size-5 rounded-full border-[1.5px] border-action bg-surface shadow-sm cursor-grab transition-[scale] duration-fast ease-out data-dragging:scale-110 data-dragging:cursor-grabbing",
                focusRing,
              )}
            />
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  )
}
