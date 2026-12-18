import { Combobox as BaseCombobox } from "@base-ui/react/combobox"
import { Check, ChevronDown, X } from "lucide-react"
import { cn } from "../../lib/utils"
import { inputVariants } from "./input"
import { popupSurface, popupInner, listItem } from "./popup"

export type ComboboxItem = { value: string; label: string }

export interface ComboboxProps {
  items: ComboboxItem[]
  value?: ComboboxItem | null
  defaultValue?: ComboboxItem | null
  onValueChange?: (value: ComboboxItem | null) => void
  placeholder?: string
  emptyText?: string
  size?: "s" | "m" | "l"
  disabled?: boolean
  className?: string
  id?: string
  "aria-label"?: string
}

/** Поле с поиском по списку. */
export function Combobox({
  items,
  placeholder = "Начните вводить",
  emptyText = "Ничего не найдено",
  size = "m",
  className,
  id,
  "aria-label": ariaLabel,
  ...props
}: ComboboxProps) {
  return (
    <BaseCombobox.Root items={items} itemToStringLabel={(i: ComboboxItem) => i.label} {...props}>
      <BaseCombobox.InputGroup className={cn("relative", className)}>
        <BaseCombobox.Input
          id={id}
          aria-label={ariaLabel}
          placeholder={placeholder}
          className={cn(inputVariants({ size }), "pr-16")}
        />
        <div className="absolute inset-y-0 right-1 flex items-center text-icon-secondary">
          <BaseCombobox.Clear aria-label="Очистить" className="flex size-8 items-center justify-center rounded-full cursor-pointer hover:bg-hover">
            <X className="size-4" />
          </BaseCombobox.Clear>
          <BaseCombobox.Trigger aria-label="Открыть список" className="flex size-8 items-center justify-center rounded-full cursor-pointer hover:bg-hover">
            <ChevronDown className="size-4" />
          </BaseCombobox.Trigger>
        </div>
      </BaseCombobox.InputGroup>
      <BaseCombobox.Portal>
        <BaseCombobox.Positioner sideOffset={4} className="z-50">
          <BaseCombobox.Popup className={cn(popupSurface, "w-[var(--anchor-width)]")}>
            <BaseCombobox.Empty className={cn(popupInner, "px-3 py-2 text-body-m text-fg-tertiary empty:hidden")}>{emptyText}</BaseCombobox.Empty>
            <BaseCombobox.List className={cn(popupInner, "max-h-[min(20rem,var(--available-height))] overflow-y-auto empty:hidden")}>
              {(item: ComboboxItem) => (
                <BaseCombobox.Item key={item.value} value={item} className={cn(listItem, "pr-8")}>
                  {item.label}
                  <BaseCombobox.ItemIndicator className="absolute right-2">
                    <Check className="!text-icon-brand" />
                  </BaseCombobox.ItemIndicator>
                </BaseCombobox.Item>
              )}
            </BaseCombobox.List>
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
    </BaseCombobox.Root>
  )
}
