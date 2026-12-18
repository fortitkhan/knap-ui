import * as React from "react"
import { NavigationMenu as BaseNav } from "@base-ui/react/navigation-menu"
import { ChevronDown } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"

/** Меню сайта с выпадающими панелями (Услуги, О компании…). */
export function NavigationMenu({ className, children, ...props }: React.ComponentProps<typeof BaseNav.Root>) {
  return (
    <BaseNav.Root className={cn("relative", className)} {...props}>
      {children}
      <BaseNav.Portal>
        <BaseNav.Positioner
          sideOffset={8}
          collisionPadding={16}
          className="z-50 h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-base ease-out data-instant:transition-none"
        >
          <BaseNav.Popup className="relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] rounded-md bg-tray p-1 shadow-lg outline-none transition-[opacity,scale,width,height] duration-base ease-out data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0">
            <BaseNav.Viewport className="relative h-full w-full overflow-hidden rounded-sm bg-surface shadow-sm" />
          </BaseNav.Popup>
        </BaseNav.Positioner>
      </BaseNav.Portal>
    </BaseNav.Root>
  )
}

export function NavigationMenuList({ className, ...props }: React.ComponentProps<typeof BaseNav.List>) {
  return <BaseNav.List className={cn("flex items-center gap-1", className)} {...props} />
}

export const NavigationMenuItem = BaseNav.Item

const trigger = "flex h-control-m items-center gap-1 rounded-md px-3 text-body-m font-medium text-fg cursor-pointer select-none hover:bg-hover data-popup-open:bg-hover"

export function NavigationMenuTrigger({ className, children, ...props }: React.ComponentProps<typeof BaseNav.Trigger>) {
  return (
    <BaseNav.Trigger className={cn(trigger, focusRing, className)} {...props}>
      {children}
      <BaseNav.Icon className="transition-transform duration-fast ease-out data-popup-open:rotate-180">
        <ChevronDown className="size-4 text-icon-secondary" />
      </BaseNav.Icon>
    </BaseNav.Trigger>
  )
}

export function NavigationMenuContent({ className, ...props }: React.ComponentProps<typeof BaseNav.Content>) {
  return (
    <BaseNav.Content
      className={cn(
        "w-[min(560px,calc(100vw-32px))] p-2 transition-[opacity,transform] duration-base ease-out data-starting-style:opacity-0 data-ending-style:opacity-0",
        "data-starting-style:data-[activation-direction=left]:-translate-x-1/4 data-starting-style:data-[activation-direction=right]:translate-x-1/4",
        "data-ending-style:data-[activation-direction=left]:translate-x-1/4 data-ending-style:data-[activation-direction=right]:-translate-x-1/4",
        className,
      )}
      {...props}
    />
  )
}

/** Ссылка в панели: заголовок и описание, или простая ссылка в строке меню. */
export function NavigationMenuLink({
  className,
  title,
  description,
  children,
  ...props
}: React.ComponentProps<typeof BaseNav.Link> & { title?: React.ReactNode; description?: React.ReactNode }) {
  if (!title) return <BaseNav.Link className={cn(trigger, focusRing, className)} {...props}>{children}</BaseNav.Link>
  return (
    <BaseNav.Link className={cn("flex flex-col gap-1 rounded-sm p-3 hover:bg-hover", focusRing, className)} {...props}>
      <span className="text-body-m font-medium text-fg">{title}</span>
      {description && <span className="text-body-m text-fg-secondary">{description}</span>}
    </BaseNav.Link>
  )
}
