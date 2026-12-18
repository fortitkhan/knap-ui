import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const itemVariants = cva("flex items-center gap-3 rounded-md text-body-m text-fg", {
  variants: {
    variant: { plain: "", outline: "border border-line bg-page", muted: "bg-tray" },
    size: { s: "px-3 py-2", m: "p-4" },
  },
  defaultVariants: { variant: "plain", size: "m" },
})

/**
 * Строка списка: медиа слева, заголовок и описание, действия справа.
 * Для ссылки: <Item render={<a href="…" />} /> не нужен — оберните Item в <a>.
 */
export function Item({ className, variant, size, ...props }: React.ComponentProps<"div"> & VariantProps<typeof itemVariants>) {
  return <div data-slot="item" className={cn(itemVariants({ variant, size }), className)} {...props} />
}

export function ItemMedia({ className, variant = "icon", ...props }: React.ComponentProps<"div"> & { variant?: "icon" | "image" }) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center",
        variant === "icon" ? "size-10 rounded-md bg-brand-subtle text-icon-brand [&_svg]:size-5" : "size-10 overflow-hidden rounded-md [&_img]:size-full [&_img]:object-cover",
        className,
      )}
      {...props}
    />
  )
}

export function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex min-w-0 flex-1 flex-col gap-1", className)} {...props} />
}
export function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("truncate font-medium", className)} {...props} />
}
export function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("line-clamp-2 text-fg-secondary", className)} {...props} />
}
export function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex shrink-0 items-center gap-2", className)} {...props} />
}
export function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="list" className={cn("flex flex-col gap-2", className)} {...props} />
}
