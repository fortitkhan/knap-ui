import * as React from "react"
import { Toggle as BaseToggle } from "@base-ui/react/toggle"
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group"
import { cva, type VariantProps } from "class-variance-authority"
import { cn, focusRing } from "../../lib/utils"

export const toggleVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium text-fg-secondary select-none cursor-pointer",
    "transition-[color,background-color,scale] duration-fast ease-out active:scale-[0.97] hover:bg-hover hover:text-fg",
    "data-pressed:bg-brand-subtle data-pressed:text-fg-brand",
    "disabled:cursor-not-allowed disabled:text-fg-disabled disabled:hover:bg-transparent [&_svg]:shrink-0",
    focusRing,
  ],
  {
    variants: {
      variant: { ghost: "bg-transparent", outline: "border border-line bg-page data-pressed:border-line-brand" },
      size: {
        s: "h-control-s min-w-control-s px-2 text-body-m [&_svg]:size-4",
        m: "h-control-m min-w-control-m px-3 text-body-m [&_svg]:size-4",
        l: "h-control-l min-w-control-l px-4 text-body-l [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "ghost", size: "m" },
  },
)

/** Кнопка-переключатель (вкл/выкл), например «Жирный» в редакторе. */
export function Toggle({ className, variant, size, ...props }: React.ComponentProps<typeof BaseToggle> & VariantProps<typeof toggleVariants>) {
  return <BaseToggle className={cn(toggleVariants({ variant, size }), className)} {...props} />
}

/** Группа переключателей: один или несколько выбранных (multiple). */
export function ToggleGroup({ className, ...props }: React.ComponentProps<typeof BaseToggleGroup>) {
  return <BaseToggleGroup className={cn("inline-flex items-center gap-1", className)} {...props} />
}
