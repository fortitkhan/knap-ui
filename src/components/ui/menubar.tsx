import * as React from "react"
import { Menubar as BaseMenubar } from "@base-ui/react/menubar"
import { Menu as BaseMenu } from "@base-ui/react/menu"
import { cn, focusRing } from "../../lib/utils"

/**
 * Строка меню как в настольных приложениях: Файл, Правка, Вид.
 * Внутри — <Menu><MenubarTrigger>Файл</MenubarTrigger><MenuContent>…</MenuContent></Menu>.
 */
export function Menubar({ className, ...props }: React.ComponentProps<typeof BaseMenubar>) {
  return <BaseMenubar className={cn("flex w-fit items-center gap-1 rounded-md bg-tray p-1", className)} {...props} />
}

export function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof BaseMenu.Trigger>) {
  return (
    <BaseMenu.Trigger
      className={cn(
        "flex h-8 items-center rounded-sm px-3 text-body-m font-medium text-fg cursor-pointer select-none hover:bg-hover data-popup-open:bg-surface data-popup-open:shadow-sm",
        focusRing,
        className,
      )}
      {...props}
    />
  )
}
