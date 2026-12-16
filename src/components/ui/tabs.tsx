import * as React from "react"
import { Tabs as BaseTabs } from "@base-ui/react/tabs"
import { cn, focusRing } from "../../lib/utils"

export const Tabs = BaseTabs.Root

export function TabsList({ className, children, ...props }: React.ComponentProps<typeof BaseTabs.List>) {
  return (
    <BaseTabs.List className={cn("relative flex gap-6 border-b border-line", className)} {...props}>
      {children}
      <BaseTabs.Indicator className="absolute bottom-[-1px] left-[var(--active-tab-left)] h-0.5 w-[var(--active-tab-width)] rounded-full bg-action transition-[left,width] duration-200 ease-standard" />
    </BaseTabs.List>
  )
}

export function Tab({ className, ...props }: React.ComponentProps<typeof BaseTabs.Tab>) {
  return (
    <BaseTabs.Tab
      className={cn(
        "flex h-control-m items-center gap-2 rounded-xs text-body-m font-medium text-fg-secondary cursor-pointer hover:text-fg data-active:text-fg data-disabled:cursor-not-allowed data-disabled:text-fg-disabled",
        focusRing,
        className,
      )}
      {...props}
    />
  )
}

export function TabsPanel({ className, ...props }: React.ComponentProps<typeof BaseTabs.Panel>) {
  return <BaseTabs.Panel className={cn("pt-4 outline-none", className)} {...props} />
}
