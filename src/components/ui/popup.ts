/** Общие классы всплывающих поверхностей (меню, список, поповер). */
export const popupSurface =
  "rounded-md border border-line bg-page text-fg shadow-md outline-none origin-[var(--transform-origin)] transition-[transform,opacity] duration-150 ease-standard data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0"

/** Пункт списка/меню. */
export const listItem =
  "relative flex cursor-pointer items-center gap-2 rounded-sm px-3 py-2 text-body-m text-fg outline-none select-none data-highlighted:bg-action-secondary data-disabled:cursor-not-allowed data-disabled:text-fg-disabled [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-secondary"
