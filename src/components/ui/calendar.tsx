import { DayPicker, type DayPickerProps } from "react-day-picker"
import { ru } from "react-day-picker/locale"
import { cn } from "../../lib/utils"

/** Календарь на react-day-picker с русской локалью. */
export function Calendar({ className, classNames, ...props }: DayPickerProps) {
  return (
    <DayPicker
      locale={ru}
      showOutsideDays
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col gap-4",
        month: "flex flex-col gap-3",
        month_caption: "flex h-8 items-center px-1 text-body-m font-medium capitalize",
        nav: "absolute right-3 top-3 flex gap-1",
        button_previous: "flex size-8 items-center justify-center rounded-sm cursor-pointer hover:bg-action-secondary [&_svg]:size-4 [&_svg]:fill-icon-secondary",
        button_next: "flex size-8 items-center justify-center rounded-sm cursor-pointer hover:bg-action-secondary [&_svg]:size-4 [&_svg]:fill-icon-secondary",
        month_grid: "border-collapse",
        weekdays: "flex",
        weekday: "w-9 text-caption font-normal text-fg-tertiary capitalize",
        week: "mt-1 flex",
        day: "size-9 p-0 text-center text-body-m",
        day_button: "size-9 rounded-sm cursor-pointer hover:bg-action-secondary outline-none focus-visible:outline-2 focus-visible:outline-line-focus",
        today: "font-semibold text-fg-brand",
        selected: "[&>button]:bg-action [&>button]:text-fg-inverse [&>button]:hover:bg-action-hover",
        outside: "text-fg-disabled",
        disabled: "text-fg-disabled [&>button]:cursor-not-allowed",
        range_middle: "[&>button]:!bg-brand-subtle [&>button]:!text-fg",
        hidden: "invisible",
        root: "relative",
        ...classNames,
      }}
      {...props}
    />
  )
}
