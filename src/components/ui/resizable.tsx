import * as React from "react"
import { Group, Panel, Separator } from "react-resizable-panels"
import { cn } from "../../lib/utils"

/** Панели, которые пользователь растягивает мышью или стрелками (список + карточка). */
export function ResizablePanelGroup({ className, ...props }: React.ComponentProps<typeof Group>) {
  return <Group className={cn("flex size-full aria-[orientation=vertical]:flex-col", className)} {...props} />
}

export const ResizablePanel = Panel

/** Разделитель между панелями; withHandle — показать ручку. */
export function ResizableHandle({ className, withHandle, ...props }: React.ComponentProps<typeof Separator> & { withHandle?: boolean }) {
  return (
    <Separator
      className={cn(
        "group relative flex items-center justify-center bg-line outline-none transition-colors",
        "aria-[orientation=vertical]:w-px aria-[orientation=horizontal]:h-px",
        "after:absolute aria-[orientation=vertical]:after:inset-y-0 aria-[orientation=vertical]:after:-inset-x-1 aria-[orientation=horizontal]:after:inset-x-0 aria-[orientation=horizontal]:after:-inset-y-1",
        "hover:bg-line-focus focus-visible:bg-line-focus data-[separator=active]:bg-line-focus",
        className,
      )}
      {...props}
    >
      {withHandle && <span className="z-10 h-8 w-2 rounded-full border border-line-input bg-surface shadow-sm group-aria-[orientation=horizontal]:h-2 group-aria-[orientation=horizontal]:w-8" />}
    </Separator>
  )
}
