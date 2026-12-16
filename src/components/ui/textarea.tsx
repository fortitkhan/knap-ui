import * as React from "react"
import { Field } from "@base-ui/react/field"
import { cn } from "../../lib/utils"
import { controlBase } from "./input"

/** Многострочное поле. */
export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <Field.Control
      render={<textarea />}
      data-slot="textarea"
      className={cn(controlBase, "min-h-24 px-3 py-2.5 text-body-m resize-y", className)}
      {...(props as object)}
    />
  )
}
