import * as React from "react"
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area"
import { cn } from "../../lib/utils"

const bar =
  "flex touch-none select-none p-0.5 opacity-0 transition-opacity duration-fast data-hovering:opacity-100 data-scrolling:opacity-100 data-[orientation=vertical]:w-2 data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:flex-col"

/** Область прокрутки с тонкими полосами, которые появляются при наведении и прокрутке. */
export function ScrollArea({ className, children, ...props }: React.ComponentProps<typeof BaseScrollArea.Root>) {
  return (
    <BaseScrollArea.Root className={cn("relative overflow-hidden", className)} {...props}>
      <BaseScrollArea.Viewport className="size-full overscroll-contain rounded-[inherit] outline-none">{children}</BaseScrollArea.Viewport>
      <BaseScrollArea.Scrollbar orientation="vertical" className={bar}>
        <BaseScrollArea.Thumb className="w-full rounded-full bg-line-strong" />
      </BaseScrollArea.Scrollbar>
      <BaseScrollArea.Scrollbar orientation="horizontal" className={bar}>
        <BaseScrollArea.Thumb className="h-full rounded-full bg-line-strong" />
      </BaseScrollArea.Scrollbar>
    </BaseScrollArea.Root>
  )
}
