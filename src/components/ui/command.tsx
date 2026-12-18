import * as React from "react"
import { Autocomplete } from "@base-ui/react/autocomplete"
import { Dialog as BaseDialog } from "@base-ui/react/dialog"
import { Search } from "lucide-react"
import { cn } from "../../lib/utils"
import { listItem } from "./popup"
import { Kbd } from "./kbd"

export type CommandItem = { value: string; label: string; icon?: React.ReactNode; shortcut?: string; onSelect?: () => void }
export type CommandGroup = { value: string; items: CommandItem[] }

export interface CommandProps {
  groups: CommandGroup[]
  placeholder?: string
  emptyText?: string
  onSelect?: (item: CommandItem) => void
  className?: string
}

/** Список команд с поиском. Внутри страницы или в CommandDialog (⌘K). */
export function Command({ groups, placeholder = "Найти команду или раздел…", emptyText = "Ничего не найдено", onSelect, className }: CommandProps) {
  return (
    <Autocomplete.Root open inline items={groups} autoHighlight="always" keepHighlight itemToStringValue={(i: CommandItem) => i.label}>
      <div className={cn("flex flex-col overflow-hidden rounded-md bg-surface", className)}>
        <Autocomplete.InputGroup className="flex h-12 items-center gap-2 border-b border-line px-4">
          <Search className="size-4 shrink-0 text-icon-secondary" aria-hidden />
          <Autocomplete.Input aria-label={placeholder} placeholder={placeholder} className="h-full w-full bg-transparent text-body-m text-fg outline-none placeholder:text-fg-tertiary" />
        </Autocomplete.InputGroup>
        <div className="max-h-80 overflow-y-auto p-1">
          <Autocomplete.Empty className="px-3 py-6 text-center text-body-m text-fg-tertiary empty:hidden">{emptyText}</Autocomplete.Empty>
          <Autocomplete.List>
            {(group: CommandGroup) => (
              <Autocomplete.Group key={group.value} items={group.items} className="not-last:mb-1">
                <Autocomplete.GroupLabel className="px-3 pt-2 pb-1 text-caption font-medium text-fg-tertiary">{group.value}</Autocomplete.GroupLabel>
                <Autocomplete.Collection>
                  {(item: CommandItem) => (
                    <Autocomplete.Item
                      key={item.value}
                      value={item}
                      onClick={() => { item.onSelect?.(); onSelect?.(item) }}
                      className={listItem}
                    >
                      {item.icon}
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.shortcut && <Kbd>{item.shortcut}</Kbd>}
                    </Autocomplete.Item>
                  )}
                </Autocomplete.Collection>
              </Autocomplete.Group>
            )}
          </Autocomplete.List>
        </div>
      </div>
    </Autocomplete.Root>
  )
}

/** Командная палитра в окне. Откройте по ⌘K: см. историю в Storybook. */
export function CommandDialog({
  open,
  onOpenChange,
  ...props
}: CommandProps & { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-overlay transition-opacity duration-fast data-starting-style:opacity-0 data-ending-style:opacity-0" />
        <BaseDialog.Popup
          aria-label="Командная палитра"
          className="fixed left-1/2 top-[15vh] z-50 w-[calc(100vw-32px)] max-w-[560px] -translate-x-1/2 rounded-lg bg-tray p-1 shadow-lg outline-none"
        >
          <Command
            {...props}
            className="shadow-sm"
            onSelect={(item) => { props.onSelect?.(item); onOpenChange(false) }}
          />
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}
