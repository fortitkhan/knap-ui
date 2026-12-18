import * as React from "react"
import { cn } from "../../lib/utils"

const heights = { s: "h-control-s", m: "h-control-m", l: "h-control-l" } as const

/**
 * Поле с дополнениями: иконка, префикс, суффикс или кнопка внутри рамки.
 * <InputGroup><InputGroupAddon><Search /></InputGroupAddon><InputGroupInput placeholder="Поиск" /></InputGroup>
 */
export function InputGroup({ className, size = "m", ...props }: React.ComponentProps<"div"> & { size?: keyof typeof heights }) {
  return (
    <div
      data-slot="input-group"
      className={cn(
        "flex w-full items-center gap-2 rounded-md border border-line-input bg-page px-3 text-body-m text-fg transition-[border-color,box-shadow] hover:border-line-input-hover",
        "focus-within:border-line-focus focus-within:shadow-[inset_0_0_0_0.5px_var(--color-line-focus),var(--knap-shadow-focus)]",
        "has-[[aria-invalid=true]]:border-line-danger has-[:disabled]:bg-disabled has-[:disabled]:text-fg-disabled",
        heights[size],
        "has-[>button:last-child]:pr-1",
        className,
      )}
      {...props}
    />
  )
}

export function InputGroupInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn("h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-fg-tertiary disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

/** Иконка или текст внутри поля (₽, @, .ru, иконка поиска). */
export function InputGroupAddon({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("flex shrink-0 items-center text-fg-tertiary [&_svg]:size-4 [&_svg]:text-icon-secondary", className)} {...props} />
}
