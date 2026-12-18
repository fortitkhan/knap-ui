import * as React from "react"
import { Separator as BaseSeparator } from "@base-ui/react/separator"
import { cn } from "../../lib/utils"

/** Тонкая линия-разделитель 1px (border/default). */
export function Separator({ className, orientation = "horizontal", ...props }: React.ComponentProps<typeof BaseSeparator>) {
  return (
    <BaseSeparator
      orientation={orientation}
      className={cn("shrink-0 bg-line", orientation === "horizontal" ? "h-px w-full" : "w-px self-stretch", className)}
      {...props}
    />
  )
}
