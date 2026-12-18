import * as React from "react"
import { Popover as BasePopover } from "@base-ui/react/popover"
import { CalendarDays } from "lucide-react"
import { format } from "date-fns"
import { ru } from "date-fns/locale"
import { cn } from "../../lib/utils"
import { inputVariants } from "./input"
import { popupSurface } from "./popup"
import { Calendar } from "./calendar"

export interface DatePickerProps {
  value?: Date
  onChange?: (d: Date | undefined) => void
  placeholder?: string
  size?: "s" | "m" | "l"
  disabled?: boolean
  className?: string
  id?: string
}

/** Выбор даты: поле + календарь во всплывающем окне. */
export function DatePicker({ value, onChange, placeholder = "дд.мм.гггг", size = "m", disabled, className, id }: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  return (
    <BasePopover.Root open={open} onOpenChange={setOpen}>
      <BasePopover.Trigger
        id={id}
        disabled={disabled}
        className={cn(inputVariants({ size }), "flex items-center justify-between gap-2 text-left cursor-pointer data-popup-open:border-line-focus", className)}
      >
        <span className={value ? "text-fg" : "text-fg-tertiary"}>{value ? format(value, "dd.MM.yyyy", { locale: ru }) : placeholder}</span>
        <CalendarDays className="size-4 text-icon-secondary" aria-hidden />
      </BasePopover.Trigger>
      <BasePopover.Portal>
        <BasePopover.Positioner sideOffset={4} align="start" className="z-50">
          <BasePopover.Popup className={cn(popupSurface, "border border-line bg-page p-0 shadow-md")}>
            <Calendar mode="single" selected={value} onSelect={(d) => { onChange?.(d); setOpen(false) }} autoFocus />
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  )
}
