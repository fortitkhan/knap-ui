import * as React from "react"
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog"
import { cn } from "../../lib/utils"

export const AlertDialog = BaseAlertDialog.Root
export const AlertDialogTrigger = BaseAlertDialog.Trigger
export const AlertDialogClose = BaseAlertDialog.Close

/**
 * Подтверждение необратимого действия. В отличие от Modal не закрывается кликом по фону,
 * нет крестика: пользователь выбирает одну из кнопок.
 */
export function AlertDialogContent({ className, children, ...props }: React.ComponentProps<typeof BaseAlertDialog.Popup>) {
  return (
    <BaseAlertDialog.Portal>
      <BaseAlertDialog.Backdrop className="fixed inset-0 z-50 bg-overlay transition-opacity duration-base data-starting-style:opacity-0 data-ending-style:opacity-0" />
      <BaseAlertDialog.Popup
        className={cn(
          "fixed left-1/2 top-1/2 z-50 w-[calc(100vw-32px)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-lg bg-tray p-1 shadow-lg outline-none",
          "transition-[transform,opacity] duration-base ease-out data-ending-style:duration-fast data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0",
          className,
        )}
        {...props}
      >
        <div className="flex flex-col gap-4 rounded-md bg-surface p-6 shadow-sm">{children}</div>
      </BaseAlertDialog.Popup>
    </BaseAlertDialog.Portal>
  )
}

export function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof BaseAlertDialog.Title>) {
  return <BaseAlertDialog.Title className={cn("text-h3 font-medium", className)} {...props} />
}
export function AlertDialogDescription({ className, ...props }: React.ComponentProps<typeof BaseAlertDialog.Description>) {
  return <BaseAlertDialog.Description className={cn("-mt-2 text-body-m text-fg-secondary", className)} {...props} />
}
export function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mt-2 flex flex-wrap justify-end gap-2", className)} {...props} />
}
