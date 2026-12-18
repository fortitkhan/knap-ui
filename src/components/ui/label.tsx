import * as React from "react"
import { cn } from "../../lib/utils"

/** Подпись к контролу вне <Field>. Внутри Field используйте FieldLabel. */
export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn("text-body-m font-medium text-fg select-none peer-disabled:cursor-not-allowed peer-disabled:text-fg-disabled", className)}
      {...props}
    />
  )
}
