import * as React from "react"
import { cn } from "../../lib/utils"

/** Клавиша или сочетание: <Kbd>⌘</Kbd><Kbd>K</Kbd>. */
export function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center gap-1 rounded-sm bg-track px-1 font-sans text-caption font-medium text-fg-secondary select-none [&_svg]:size-3",
        className,
      )}
      {...props}
    />
  )
}

export function KbdGroup({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("inline-flex items-center gap-1", className)} {...props} />
}
