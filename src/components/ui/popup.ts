/**
 * Всплывающие поверхности, как в Figma: внешний «лоток» (tray, r8, p4, shadow/lg)
 * и вложенная белая поверхность (surface, r4, shadow/sm), внутри которой пункты.
 */
export const popupSurface =
  "rounded-md bg-tray p-1 text-fg shadow-lg outline-none origin-[var(--transform-origin)] transition-[transform,opacity] duration-fast ease-out data-ending-style:duration-instant data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0"

/** Вложенная поверхность внутри popupSurface. */
export const popupInner = "rounded-sm bg-surface p-1 shadow-sm"

/** Пункт списка/меню: h36, r4, px12, gap8, body/m. */
export const listItem =
  "relative flex min-h-9 cursor-pointer items-center gap-2 rounded-sm px-3 py-2 text-body-m text-fg outline-none select-none data-highlighted:bg-hover data-selected:bg-brand-subtle data-selected:text-fg-brand data-disabled:cursor-not-allowed data-disabled:text-fg-disabled [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-secondary"
