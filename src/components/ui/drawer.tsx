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
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-overlay transition-opacity duration-300 data-starting-style:opacity-0 data-ending-style:opacity-0" />
      <BaseDialog.Popup
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[min(480px,100vw)] flex-col gap-4 overflow-auto bg-page p-6 shadow-lg outline-none",
          "transition-transform duration-300 ease-standard data-starting-style:translate-x-full data-ending-style:translate-x-full",
          className,
        )}
        {...props}
      >
        {children}
        <BaseDialog.Close render={<IconButton variant="ghost" size="s" aria-label="Закрыть" className="absolute right-4 top-4" />}>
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
