import * as React from "react"
import { Input as BaseInput } from "@base-ui/react/input"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

export const controlBase = [
  "w-full rounded-md border border-line-input bg-page text-fg placeholder:text-fg-tertiary",
  "transition-[border-color,box-shadow] hover:border-line-input-hover",
  "outline-none focus-visible:border-line-focus focus-visible:shadow-[inset_0_0_0_0.5px_var(--color-line-focus),var(--knap-shadow-focus)]",
  "aria-invalid:border-line-danger data-invalid:border-line-danger",
  "disabled:cursor-not-allowed disabled:bg-disabled disabled:text-fg-disabled disabled:border-line",
].join(" ")

export const inputVariants = cva(controlBase, {
  variants: {
    size: {
      s: "h-control-s px-3 text-body-m",
      m: "h-control-m px-3 text-body-m",
      l: "h-control-l px-3 text-body-l",
    },
  },
  defaultVariants: { size: "m" },
})

export interface InputProps
  extends Omit<React.ComponentProps<typeof BaseInput>, "size">,
    VariantProps<typeof inputVariants> {}

/** Текстовое поле. Внутри <Field> само связывается с подписью и ошибкой. */
export function Input({ className, size, ...props }: InputProps) {
  return <BaseInput data-slot="input" className={cn(inputVariants({ size }), className)} {...props} />
}
