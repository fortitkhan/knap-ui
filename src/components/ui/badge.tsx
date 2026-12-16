import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

export const badgeVariants = cva(
  "inline-flex items-center gap-1 whitespace-nowrap rounded-full font-medium [&_svg]:size-3.5",
  {
    variants: {
      tone: {
        neutral: "bg-muted text-fg-secondary",
        brand: "bg-brand-subtle text-fg-brand",
        success: "bg-success-subtle text-fg-success",
        danger: "bg-danger-subtle text-fg-danger",
        warning: "bg-warning-subtle text-fg-warning",
        info: "bg-info-subtle text-fg-info",
      },
      size: { s: "h-5 px-2 text-caption", m: "h-6 px-2.5 text-caption" },
    },
    defaultVariants: { tone: "neutral", size: "m" },
  },
)

/** Статус-метка. Зелёный (success) — только «успех». */
export function Badge({
  className,
  tone,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ tone, size }), className)} {...props} />
}
