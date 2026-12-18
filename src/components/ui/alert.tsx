import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CircleCheck, CircleAlert, TriangleAlert, Info } from "lucide-react"
import { cn } from "../../lib/utils"

const alertVariants = cva("flex gap-3 rounded-md border py-3 pl-4 pr-2 text-body-m", {
  variants: {
    tone: {
      info: "border-info-subtle bg-info-subtle [&>svg]:text-fg-info",
      success: "border-success-subtle bg-success-subtle [&>svg]:text-fg-success",
      warning: "border-warning-subtle bg-warning-subtle [&>svg]:text-fg-warning",
      danger: "border-danger-subtle bg-danger-subtle [&>svg]:text-fg-danger",
    },
  },
  defaultVariants: { tone: "info" },
})

const icons = { info: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleAlert }

export interface AlertProps extends Omit<React.ComponentProps<"div">, "title">, VariantProps<typeof alertVariants> {
  title?: React.ReactNode
  action?: React.ReactNode
}

/** Встроенное сообщение на странице. */
export function Alert({ className, tone = "info", title, action, children, ...props }: AlertProps) {
  const Icon = icons[tone ?? "info"]
  return (
    <div role={tone === "danger" ? "alert" : "status"} className={cn(alertVariants({ tone }), className)} {...props}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title && <p className="font-medium text-fg">{title}</p>}
        {children && <div className="text-fg-secondary">{children}</div>}
        {action && <div className="mt-2">{action}</div>}
      </div>
    </div>
  )
}
