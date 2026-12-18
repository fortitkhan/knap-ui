import * as React from "react"
import { Tabs as BaseTabs } from "@base-ui/react/tabs"
import { cn, focusRing } from "../../lib/utils"

export const Tabs = BaseTabs.Root

type TabsVariant = "underline" | "segmented"
const TabsVariantContext = React.createContext<TabsVariant>("underline")

/**
 * Список вкладок.
 * underline — вкладки с бегущей линией (по умолчанию);
 * segmented — таблетки на сером треке с бегущим белым индикатором.
 */
export function TabsList({
  className,
  children,
  variant = "underline",
  ...props
}: React.ComponentProps<typeof BaseTabs.List> & { variant?: TabsVariant }) {
  const segmented = variant === "segmented"
  return (
    <TabsVariantContext.Provider value={variant}>
      <BaseTabs.List
        className={cn(
          "relative flex",
          segmented ? "w-fit gap-0 rounded-full bg-track p-1" : "gap-6 border-b border-line",
          className,
        )}
        {...props}
      >
        {children}
        <BaseTabs.Indicator
          className={cn(
            "absolute left-[var(--active-tab-left)] w-[var(--active-tab-width)] transition-[left,width] duration-base ease-in-out",
            segmented
              ? "top-[var(--active-tab-top)] z-0 h-[var(--active-tab-height)] rounded-full bg-surface shadow-sm"
              : "bottom-[-1px] h-0.5 rounded-full bg-action",
          )}
        />
      </BaseTabs.List>
    </TabsVariantContext.Provider>
  )
}

export function Tab({ className, ...props }: React.ComponentProps<typeof BaseTabs.Tab>) {
  const variant = React.useContext(TabsVariantContext)
  return (
    <BaseTabs.Tab
      className={cn(
        "relative flex items-center gap-2 text-caption font-medium text-fg-secondary cursor-pointer data-disabled:cursor-not-allowed data-disabled:text-fg-disabled",
        variant === "segmented"
          ? "z-10 h-9 rounded-full px-3 hover:text-fg data-active:text-fg"
          : "h-11 rounded-sm px-3 hover:text-fg data-active:text-fg-brand",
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
