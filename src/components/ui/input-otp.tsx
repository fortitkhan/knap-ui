import * as React from "react"
import { OTPField } from "@base-ui/react/otp-field"
import { cn } from "../../lib/utils"

export interface InputOTPProps extends Omit<React.ComponentProps<typeof OTPField.Root>, "children" | "className"> {
  className?: string
  /** После какой ячейки показать разделитель, например 3 для «123–456». */
  separatorAfter?: number
}

/** Поле одноразового кода: по ячейке на символ, вставка из буфера, автозаполнение из SMS. */
export function InputOTP({ length, separatorAfter, className, ...props }: InputOTPProps) {
  return (
    <OTPField.Root length={length} className={cn("flex items-center gap-2", className)} {...props}>
      {Array.from({ length }, (_, i) => (
        <React.Fragment key={i}>
          <OTPField.Input
            aria-label={i === 0 ? undefined : `Символ ${i + 1} из ${length}`}
            className={cn(
              "size-12 rounded-md border border-line-input bg-page text-center text-h3 font-medium tabular-nums text-fg caret-action",
              "transition-[border-color,box-shadow] hover:border-line-input-hover outline-none",
              "focus:border-line-focus focus:shadow-[inset_0_0_0_0.5px_var(--color-line-focus),var(--knap-shadow-focus)]",
              "aria-invalid:border-line-danger data-invalid:border-line-danger",
              "disabled:cursor-not-allowed disabled:bg-disabled disabled:text-fg-disabled",
            )}
          />
          {separatorAfter === i + 1 && i < length - 1 && <OTPField.Separator className="h-0.5 w-3 rounded-full bg-line-strong" />}
        </React.Fragment>
      ))}
    </OTPField.Root>
  )
}
