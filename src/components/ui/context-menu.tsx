import * as React from "react"
import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu"
import { cn } from "../../lib/utils"
import { popupSurface, popupInner, listItem } from "./popup"

export const ContextMenu = BaseContextMenu.Root
export const ContextMenuTrigger = BaseContextMenu.Trigger

/** Меню по правому клику. Пункты — как у Menu. */
export function ContextMenuContent({ className, children, ...props }: React.ComponentProps<typeof BaseContextMenu.Popup>) {
  return (
    <BaseContextMenu.Portal>
      <BaseContextMenu.Positioner className="z-50">
        <BaseContextMenu.Popup className={cn(popupSurface, "min-w-48", className)} {...props}>
          <div className={popupInner}>{children}</div>
        </BaseContextMenu.Popup>
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  )
}

export function ContextMenuItem({
  className,
  danger,
  icon,
  shortcut,
  children,
  ...props
}: React.ComponentProps<typeof BaseContextMenu.Item> & { danger?: boolean; icon?: React.ReactNode; shortcut?: React.ReactNode }) {
  return (
    <BaseContextMenu.Item className={cn(listItem, danger && "text-fg-danger [&_svg]:!text-fg-danger", className)} {...props}>
      {icon}
      <span className="flex-1">{children}</span>
      {shortcut && <span className="ml-4 text-caption text-fg-tertiary">{shortcut}</span>}
    </BaseContextMenu.Item>
  )
}

export function ContextMenuSeparator({ className, ...props }: React.ComponentProps<typeof BaseContextMenu.Separator>) {
  return <BaseContextMenu.Separator className={cn("-mx-1 my-1 h-px bg-line", className)} {...props} />
}
