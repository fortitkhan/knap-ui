import * as React from "react"
import { Dialog as BaseDialog } from "@base-ui/react/dialog"
import { X } from "lucide-react"
import { cn } from "../../lib/utils"
import { IconButton } from "./button"

export const Sheet = BaseDialog.Root
export const SheetTrigger = BaseDialog.Trigger
export const SheetClose = BaseDialog.Close

const sides = {
  right: "inset-y-2 right-2 w-[min(480px,calc(100vw-16px))] data-starting-style:translate-x-[calc(100%+8px)] data-ending-style:translate-x-[calc(100%+8px)]",
  left: "inset-y-2 left-2 w-[min(480px,calc(100vw-16px))] data-starting-style:-translate-x-[calc(100%+8px)] data-ending-style:-translate-x-[calc(100%+8px)]",
  top: "inset-x-2 top-2 max-h-[80dvh] data-starting-style:-translate-y-[calc(100%+8px)] data-ending-style:-translate-y-[calc(100%+8px)]",
  bottom: "inset-x-2 bottom-2 max-h-[80dvh] data-starting-style:translate-y-[calc(100%+8px)] data-ending-style:translate-y-[calc(100%+8px)]",
} as const

/** Панель, выезжающая с любой стороны экрана. Drawer — то же самое справа. */
export function SheetContent({
  className,
  children,
  side = "right",
  ...props
}: React.ComponentProps<typeof BaseDialog.Popup> & { side?: keyof typeof sides }) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-overlay transition-opacity duration-slow data-starting-style:opacity-0 data-ending-style:opacity-0" />
      <BaseDialog.Popup
        className={cn(
          "fixed z-50 flex flex-col gap-4 overflow-auto rounded-lg bg-page px-6 pt-5 pb-6 shadow-lg outline-none",
          "transition-transform duration-slow ease-out data-ending-style:duration-base",
          sides[side],
          className,
        )}
        {...props}
      >
        {children}
        <BaseDialog.Close render={<IconButton variant="ghost" size="s" aria-label="Закрыть" className="absolute right-4 top-4 text-icon-secondary" />}>
          <X />
        </BaseDialog.Close>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  )
}

export function SheetTitle({ className, ...props }: React.ComponentProps<typeof BaseDialog.Title>) {
  return <BaseDialog.Title className={cn("pr-10 text-h3 font-medium", className)} {...props} />
}
export function SheetDescription({ className, ...props }: React.ComponentProps<typeof BaseDialog.Description>) {
  return <BaseDialog.Description className={cn("text-body-m text-fg-secondary", className)} {...props} />
}
