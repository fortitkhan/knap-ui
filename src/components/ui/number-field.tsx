import * as React from "react"
import { NumberField as BaseNumberField } from "@base-ui/react/number-field"
import { Minus, Plus } from "lucide-react"
import { cn } from "../../lib/utils"
import { controlBase } from "./input"

const heights = { s: "h-control-s", m: "h-control-m", l: "h-control-l" } as const

/** Числовое поле с кнопками «−» и «+». Поддерживает min, max, step и формат (format). */
export function NumberField({
  className,
  size = "m",
  ...props
}: Omit<React.ComponentProps<typeof BaseNumberField.Root>, "className"> & { className?: string; size?: keyof typeof heights }) {
  const btn =
    "flex aspect-square h-full shrink-0 items-center justify-center text-icon-secondary cursor-pointer hover:bg-hover hover:text-icon data-disabled:cursor-not-allowed data-disabled:text-fg-disabled [&_svg]:size-4"
  return (
    <BaseNumberField.Root className={cn("w-full", className)} {...props}>
      <BaseNumberField.Group
        className={cn(
          controlBase,
          "flex items-stretch overflow-hidden p-0 focus-within:border-line-focus focus-within:shadow-[inset_0_0_0_0.5px_var(--color-line-focus),var(--knap-shadow-focus)]",
          heights[size],
        )}
      >
        <BaseNumberField.Decrement aria-label="Уменьшить" className={cn(btn, "border-r border-line")}>
          <Minus />
        </BaseNumberField.Decrement>
        <BaseNumberField.Input className="min-w-0 flex-1 bg-transparent text-center text-body-m tabular-nums outline-none" />
        <BaseNumberField.Increment aria-label="Увеличить" className={cn(btn, "border-l border-line")}>
          <Plus />
        </BaseNumberField.Increment>
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  )
}
