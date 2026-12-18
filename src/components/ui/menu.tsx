import * as React from "react"
import { Menu as BaseMenu } from "@base-ui/react/menu"
import { cn } from "../../lib/utils"
import { popupSurface, popupInner, listItem } from "./popup"

export const Menu = BaseMenu.Root
export const MenuTrigger = BaseMenu.Trigger

/** Выпадающее меню действий. */
export function MenuContent({
  className,
  children,
  sideOffset = 4,
  align = "start",
  ...props
}: React.ComponentProps<typeof BaseMenu.Popup> & { sideOffset?: number; align?: "start" | "center" | "end" }) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner sideOffset={sideOffset} align={align} className="z-50">
        <BaseMenu.Popup className={cn(popupSurface, "min-w-48", className)} {...props}>
          <div className={popupInner}>{children}</div>
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  )
}

export function MenuItem({
  className,
  danger,
  icon,
  children,
  ...props
}: React.ComponentProps<typeof BaseMenu.Item> & { danger?: boolean; icon?: React.ReactNode }) {
  return (
    <BaseMenu.Item className={cn(listItem, danger && "text-fg-danger [&_svg]:!text-fg-danger", className)} {...props}>
      {icon}
      {children}
    </BaseMenu.Item>
  )
}

export function MenuSeparator({ className, ...props }: React.ComponentProps<typeof BaseMenu.Separator>) {
  return <BaseMenu.Separator className={cn("-mx-1 my-1 h-px bg-line", className)} {...props} />
}
