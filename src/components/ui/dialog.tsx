import * as React from "react"
import { Dialog as BaseDialog } from "@base-ui/react/dialog"
import { X } from "lucide-react"
import { cn } from "../../lib/utils"
import { IconButton } from "./button"

export const Modal = BaseDialog.Root
export const ModalTrigger = BaseDialog.Trigger
export const ModalClose = BaseDialog.Close

/** Модальное окно. Фокус удерживается внутри, Esc закрывает. */
export function ModalContent({
  className,
  children,
  size = "m",
  ...props
}: React.ComponentProps<typeof BaseDialog.Popup> & { size?: "s" | "m" | "l" }) {
  const width = { s: "max-w-[400px]", m: "max-w-[560px]", l: "max-w-[720px]" }[size]
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-overlay transition-opacity duration-base data-starting-style:opacity-0 data-ending-style:opacity-0" />
      <BaseDialog.Popup
        className={cn(
          "fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-48px)] w-[calc(100vw-32px)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-lg bg-tray p-1 shadow-lg outline-none",
          "transition-[transform,opacity] duration-base ease-out data-ending-style:duration-fast data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0",
          width,
          className,
        )}
        {...props}
      >
        <div className="relative flex min-h-0 flex-col gap-4 overflow-auto rounded-md bg-surface p-6 shadow-sm">
          {children}
          <BaseDialog.Close render={<IconButton variant="ghost" size="s" aria-label="Закрыть" className="absolute right-4 top-4 text-icon-secondary" />}>
            <X />
          </BaseDialog.Close>
        </div>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  )
}

export function ModalTitle({ className, ...props }: React.ComponentProps<typeof BaseDialog.Title>) {
  return <BaseDialog.Title className={cn("pr-10 text-h3 font-medium", className)} {...props} />
}
export function ModalDescription({ className, ...props }: React.ComponentProps<typeof BaseDialog.Description>) {
  return <BaseDialog.Description className={cn("text-body-m text-fg-secondary", className)} {...props} />
}
export function ModalFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mt-2 flex flex-wrap justify-end gap-2", className)} {...props} />
}
