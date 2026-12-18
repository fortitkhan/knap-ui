import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn, focusRing } from "../../lib/utils"

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium select-none cursor-pointer",
    "transition-[color,background-color,scale] duration-fast ease-out active:scale-[0.97] disabled:active:scale-100 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    "disabled:cursor-not-allowed disabled:bg-disabled disabled:text-fg-disabled",
    focusRing,
  ],
  {
    variants: {
      variant: {
        primary: "bg-action text-fg-inverse hover:bg-action-hover active:bg-action-pressed",
        secondary: "bg-action-secondary text-fg hover:bg-action-secondary-hover",
        ghost: "bg-transparent text-fg-brand hover:bg-hover disabled:bg-transparent",
        danger: "bg-action-danger text-fg-inverse hover:bg-action-danger-hover",
      },
      size: {
        s: "h-control-s gap-1 px-3 text-body-m [&_svg]:size-4",
        m: "h-control-m px-4 text-body-m [&_svg]:size-4",
        l: "h-control-l px-6 text-body-l [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "primary", size: "m" },
  },
)

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  /** Иконка слева (Lucide). */
  leadingIcon?: React.ReactNode
  /** Иконка справа (Lucide). */
  trailingIcon?: React.ReactNode
}

/** Кнопка КНАП. Варианты: primary, secondary, ghost, danger. Размеры: s (32), m (40), l (44). */
export function Button({
  className,
  variant,
  size,
  leadingIcon,
  trailingIcon,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {leadingIcon}
      {children}
      {trailingIcon}
    </button>
  )
}

const iconSizes = { s: "w-control-s rounded-full px-0", m: "w-control-m rounded-full px-0", l: "w-control-l rounded-full px-0" } as const

export interface IconButtonProps
  extends Omit<ButtonProps, "leadingIcon" | "trailingIcon" | "aria-label"> {
  /** Обязательное текстовое имя для скринридера. */
  "aria-label": string
}

/** Круглая кнопка с одной иконкой (32/40/44). aria-label обязателен. */
export function IconButton({ className, size = "m", ...props }: IconButtonProps) {
  return <Button size={size} className={cn(iconSizes[size ?? "m"], className)} {...props} />
}
