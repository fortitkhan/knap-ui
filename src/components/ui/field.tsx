import * as React from "react"
import { Field as BaseField } from "@base-ui/react/field"
import { cn } from "../../lib/utils"

/** Обёртка поля: связывает подпись, контрол, подсказку и ошибку. */
export function Field({ className, ...props }: React.ComponentProps<typeof BaseField.Root>) {
  return <BaseField.Root className={cn("flex flex-col gap-1.5", className)} {...props} />
}

export function FieldLabel({ className, ...props }: React.ComponentProps<typeof BaseField.Label>) {
  return (
    <BaseField.Label
      className={cn("text-body-m font-medium text-fg data-disabled:text-fg-disabled", className)}
      {...props}
    />
  )
}

export function FieldDescription({
  className,
  ...props
}: React.ComponentProps<typeof BaseField.Description>) {
  return <BaseField.Description className={cn("text-caption text-fg-tertiary", className)} {...props} />
}

export function FieldError({ className, ...props }: React.ComponentProps<typeof BaseField.Error>) {
  return <BaseField.Error className={cn("text-caption text-fg-danger", className)} {...props} />
}
