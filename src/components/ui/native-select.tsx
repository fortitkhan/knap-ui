import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "../../lib/utils"
import { inputVariants } from "./input"

/** Системный <select>: для мобильных и длинных форм, где не нужен кастомный список. */
export function NativeSelect({
  className,
  size = "m",
  children,
  ...props
}: Omit<React.ComponentProps<"select">, "size"> & { size?: "s" | "m" | "l" }) {
  return (
    <div className={cn("relative w-full", className)}>
      <select className={cn(inputVariants({ size }), "appearance-none pr-9 cursor-pointer")} {...props}>
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-icon-secondary" />
    </div>
  )
}
