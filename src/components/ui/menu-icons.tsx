import { useId, type SVGProps } from "react"
import { cn } from "../../lib/utils"

export type MenuIconProps = Omit<SVGProps<SVGSVGElement>, "children">

/** Общая основа: сплошная заливка currentColor, сетка 24, размер в меню 18 px. */
function MenuIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="currentColor"
      aria-hidden={props["aria-label"] ? undefined : true}
      role={props["aria-label"] ? "img" : undefined}
      className={cn("shrink-0", className)}
      {...props}
    />
  )
}

/** «Главная» */
export function MenuHouseIcon(props: MenuIconProps) {
  return (
    <MenuIcon {...props}>
      <path fillRule="evenodd" d="M3 10.5 12 3l9 7.5V21H3zM9 21h6v-4a3 3 0 0 0-6 0z" />
    </MenuIcon>
  )
}

/** «Проводки» */
export function MenuLedgerIcon(props: MenuIconProps) {
  return (
    <MenuIcon {...props}>
      <path d="M3 3h8v18H3zM13 3h8v8h-8z" />
      <circle cx="17" cy="17" r="4" />
    </MenuIcon>
  )
}

/** «Архив» */
export function MenuArchiveIcon(props: MenuIconProps) {
  return (
    <MenuIcon {...props}>
      <path d="M3 3h18v5H3zM3 10h6a3 3 0 0 0 6 0h6v11H3z" />
    </MenuIcon>
  )
}

/** «Чат» */
export function MenuChatIcon(props: MenuIconProps) {
  return (
    <MenuIcon {...props}>
      <path d="M12 3a9 9 0 0 1 0 18H3v-9a9 9 0 0 1 9-9z" />
    </MenuIcon>
  )
}

/** «Статистика» */
export function MenuStatsIcon(props: MenuIconProps) {
  return (
    <MenuIcon {...props}>
      <path d="M3 13h5v8H3zM9.5 8h5v13h-5zM16 3h5v18h-5z" />
    </MenuIcon>
  )
}

/** «Настройки» */
export function MenuSettingsIcon(props: MenuIconProps) {
  return (
    <MenuIcon {...props}>
      <path d="M3 5.5h7.5v3H3zM13.5 15.5H21v3h-7.5z" />
      <circle cx="16.5" cy="7" r="4.5" />
      <circle cx="7.5" cy="17" r="4.5" />
    </MenuIcon>
  )
}

/** «Помощь». Знак вопроса вырезан маской, поэтому id уникален для каждого экземпляра. */
export function MenuHelpIcon(props: MenuIconProps) {
  const mask = useId()
  return (
    <MenuIcon {...props}>
      <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <path fill="#fff" d="M0 0h24v24H0z" />
        <path
          fill="none"
          stroke="#000"
          strokeWidth="2.4"
          d="M9.2 10a2.8 2.8 0 1 1 4.2 2.4c-.9.5-1.4 1-1.4 1.9M12 15.4v2.2"
        />
      </mask>
      <circle cx="12" cy="12" r="9" mask={`url(#${mask})`} />
    </MenuIcon>
  )
}

/** Телефон поддержки */
export function MenuPhoneIcon(props: MenuIconProps) {
  return (
    <MenuIcon {...props}>
      <path fillRule="evenodd" d="M6 2h12v20H6zM12 16.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5z" />
    </MenuIcon>
  )
}
