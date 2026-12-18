import * as React from "react"
import { PreviewCard } from "@base-ui/react/preview-card"
import { cn } from "../../lib/utils"
import { popupSurface, popupInner } from "./popup"

export const HoverCard = PreviewCard.Root
export const HoverCardTrigger = PreviewCard.Trigger

/** Карточка-превью при наведении на ссылку или имя (профиль, документ). */
export function HoverCardContent({
  className,
  children,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof PreviewCard.Popup> & { side?: "top" | "bottom" | "left" | "right"; align?: "start" | "center" | "end"; sideOffset?: number }) {
  return (
    <PreviewCard.Portal>
      <PreviewCard.Positioner side={side} align={align} sideOffset={sideOffset} className="z-50">
        <PreviewCard.Popup className={cn(popupSurface, "w-72", className)} {...props}>
          <div className={cn(popupInner, "flex flex-col gap-2 p-4")}>{children}</div>
        </PreviewCard.Popup>
      </PreviewCard.Positioner>
    </PreviewCard.Portal>
  )
}
