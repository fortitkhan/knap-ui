import * as React from "react"
import { Toast as BaseToast } from "@base-ui/react/toast"
import { X } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"

/** Подключите один раз в корне приложения. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <BaseToast.Provider>
      {children}
      <BaseToast.Portal>
        <BaseToast.Viewport className="fixed bottom-6 right-6 z-[60] flex w-[min(380px,calc(100vw-32px))] flex-col gap-2">
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  )
}

const toneBar: Record<string, string> = {
  success: "before:bg-action-success",
  danger: "before:bg-action-danger",
  info: "before:bg-action",
}

function ToastList() {
  const { toasts } = BaseToast.useToastManager()
  return toasts.map((t) => (
    <BaseToast.Root
      key={t.id}
      toast={t}
      className={cn(
        "relative flex items-start gap-3 overflow-hidden rounded-md bg-fg py-3 pl-4 pr-2 text-fg-inverse shadow-lg",
        "before:absolute before:inset-y-0 before:left-0 before:w-1",
        toneBar[t.type ?? "info"] ?? toneBar.info,
        "transition-[transform,opacity] duration-300 ease-standard data-starting-style:translate-y-4 data-starting-style:opacity-0 data-ending-style:opacity-0",
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <BaseToast.Title className="text-body-m font-medium" />
        <BaseToast.Description className="text-body-m opacity-80" />
      </div>
      <BaseToast.Close aria-label="Закрыть" className={cn("flex size-7 shrink-0 items-center justify-center rounded-sm cursor-pointer hover:bg-white/10", focusRing)}>
        <X className="size-4" />
      </BaseToast.Close>
    </BaseToast.Root>
  ))
}

/** Хук для показа уведомлений: const toast = useToast(); toast.add({ title, type: "success" }) */
export const useToast = BaseToast.useToastManager
