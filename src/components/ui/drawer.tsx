import * as React from "react"
import { Dialog as BaseDialog } from "@base-ui/react/dialog"
import { X } from "lucide-react"
import { cn } from "../../lib/utils"
import { IconButton } from "./button"

export const Drawer = BaseDialog.Root
export const DrawerTrigger = BaseDialog.Trigger
export const DrawerClose = BaseDialog.Close

/** Боковая панель справа (фильтры, детали записи). */
export function DrawerContent({ className, children, ...props }: React.ComponentProps<typeof BaseDialog.Popup>) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-overlay transition-opacity duration-slow data-starting-style:opacity-0 data-ending-style:opacity-0" />
      <BaseDialog.Popup
        className={cn(
          "fixed inset-y-2 right-2 z-50 flex w-[min(480px,calc(100vw-16px))] flex-col gap-4 overflow-auto rounded-lg bg-page px-6 pt-5 pb-6 shadow-lg outline-none",
          "transition-transform duration-slow ease-out data-ending-style:duration-base data-starting-style:translate-x-[calc(100%+8px)] data-ending-style:translate-x-[calc(100%+8px)]",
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

export function DrawerTitle({ className, ...props }: React.ComponentProps<typeof BaseDialog.Title>) {
  return <BaseDialog.Title className={cn("pr-10 text-h3 font-medium", className)} {...props} />
}
export function DrawerDescription({ className, ...props }: React.ComponentProps<typeof BaseDialog.Description>) {
  return <BaseDialog.Description className={cn("text-body-m text-fg-secondary", className)} {...props} />
}
