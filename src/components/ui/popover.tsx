import * as React from "react"
import { Popover as BasePopover } from "@base-ui/react/popover"
import { cn } from "../../lib/utils"
import { popupSurface, popupInner } from "./popup"

export const Popover = BasePopover.Root
export const PopoverTrigger = BasePopover.Trigger
export const PopoverClose = BasePopover.Close

export function PopoverContent({
  className,
  children,
  sideOffset = 8,
  side = "bottom",
  align = "center",
  ...props
}: React.ComponentProps<typeof BasePopover.Popup> & {
  sideOffset?: number
  side?: "top" | "bottom" | "left" | "right"
  align?: "start" | "center" | "end"
}) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner sideOffset={sideOffset} side={side} align={align} className="z-50">
        <BasePopover.Popup className={cn(popupSurface, "w-80", className)} {...props}>
          <div className={cn(popupInner, "flex flex-col gap-2 p-4")}>{children}</div>
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}

export function PopoverTitle({ className, ...props }: React.ComponentProps<typeof BasePopover.Title>) {
  return <BasePopover.Title className={cn("text-body-l font-medium", className)} {...props} />
}
export function PopoverDescription({ className, ...props }: React.ComponentProps<typeof BasePopover.Description>) {
  return <BasePopover.Description className={cn("text-body-m text-fg-secondary", className)} {...props} />
}
