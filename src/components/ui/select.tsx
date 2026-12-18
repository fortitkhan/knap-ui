import * as React from "react"
import { Select as BaseSelect } from "@base-ui/react/select"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "../../lib/utils"
import { inputVariants } from "./input"
import { popupSurface, popupInner, listItem } from "./popup"

export type SelectOption = { value: string; label: React.ReactNode; disabled?: boolean }

export interface SelectProps<V extends string>
  extends Omit<React.ComponentProps<typeof BaseSelect.Root<V>>, "children" | "items"> {
  options: SelectOption[]
  placeholder?: string
  size?: "s" | "m" | "l"
  className?: string
  "aria-label"?: string
}

/** Выпадающий список. Для длинных списков с поиском используйте Combobox. */
export function Select<V extends string>({
  options,
  placeholder = "Выберите",
  size = "m",
  className,
  "aria-label": ariaLabel,
  ...props
}: SelectProps<V>) {
  return (
    <BaseSelect.Root items={options} {...props}>
      <BaseSelect.Trigger
        aria-label={ariaLabel}
        className={cn(
          inputVariants({ size }),
          "flex items-center justify-between gap-2 text-left cursor-pointer data-popup-open:border-line-focus data-disabled:cursor-not-allowed data-disabled:bg-disabled data-disabled:text-fg-disabled",
          className,
        )}
      >
        <BaseSelect.Value className="truncate data-placeholder:text-fg-tertiary" placeholder={placeholder} />
        <BaseSelect.Icon className="text-icon-secondary transition-transform data-popup-open:rotate-180">
          <ChevronDown className="size-4" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={4} alignItemWithTrigger={false} className="z-50">
          <BaseSelect.Popup className={cn(popupSurface, "min-w-[var(--anchor-width)]")}>
            <BaseSelect.List className={cn(popupInner, "max-h-[min(20rem,var(--available-height))] overflow-y-auto")}>
              {options.map((o) => (
                <BaseSelect.Item key={o.value} value={o.value} disabled={o.disabled} className={cn(listItem, "pr-8")}>
                  <BaseSelect.ItemText>{o.label}</BaseSelect.ItemText>
                  <BaseSelect.ItemIndicator className="absolute right-2">
                    <Check className="!text-icon-brand" />
                  </BaseSelect.ItemIndicator>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  )
}
