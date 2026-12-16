import * as React from "react"
import { cn } from "../../lib/utils"

/** Заглушка во время загрузки. */
export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return <div aria-hidden className={cn("animate-pulse rounded-sm bg-muted", className)} {...props} />
}
