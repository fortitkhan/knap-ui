import * as React from "react"
import { Switch as BaseSwitch } from "@base-ui/react/switch"
import { cn, focusRing } from "../../lib/utils"

/** Переключатель 40×24, бегунок 16. */
export function Switch({ className, ...props }: React.ComponentProps<typeof BaseSwitch.Root>) {
  return (
    <BaseSwitch.Root
      data-slot="switch"
      className={cn(
        "relative inline-flex h-6 w-10 shrink-0 items-center rounded-full bg-line-input p-1 cursor-pointer transition-colors",
        "data-checked:bg-action data-disabled:cursor-not-allowed data-disabled:bg-disabled",
        focusRing,
        className,
      )}
      {...props}
    >
      <BaseSwitch.Thumb className="size-4 rounded-full bg-page shadow-sm transition-transform duration-fast ease-out data-checked:translate-x-4" />
    </BaseSwitch.Root>
  )
}
