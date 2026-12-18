import * as React from "react"
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip"
import { cn } from "../../lib/utils"

export const TooltipProvider = BaseTooltip.Provider

export interface TooltipProps {
  content: React.ReactNode
  children: React.ReactElement
  side?: "top" | "bottom" | "left" | "right"
}

/** Подсказка при наведении и фокусе. Ребёнок должен принимать ref и фокус. */
export function Tooltip({ content, children, side = "top" }: TooltipProps) {
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} sideOffset={8} className="z-50">
          <BaseTooltip.Popup
            className={cn(
              "max-w-64 rounded-sm bg-fg px-2 py-1 text-caption text-fg-inverse origin-[var(--transform-origin)] transition-[transform,opacity] duration-instant ease-out data-instant:duration-0",
              "data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:opacity-0",
            )}
          >
            {content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  )
}
