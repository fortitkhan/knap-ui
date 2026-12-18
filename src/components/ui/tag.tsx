import * as React from "react"
import { X } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"

export interface TagProps extends React.ComponentProps<"span"> {
  /** Если задан, показывается кнопка удаления. */
  onRemove?: () => void
  removeLabel?: string
  /** Выбранный фильтр: фиолетовая рамка и фон. */
  selected?: boolean
}

/** Метка-фильтр с возможностью удаления. */
export function Tag({ className, children, onRemove, removeLabel = "Удалить", selected, ...props }: TagProps) {
  return (
    <span
      data-slot="tag"
      data-selected={selected || undefined}
      className={cn("inline-flex h-8 items-center gap-1 rounded-full border border-line bg-page pl-3 text-body-m font-medium text-fg data-selected:border-line-brand data-selected:bg-brand-subtle data-selected:text-fg-brand", onRemove ? "pr-2" : "pr-3", className)}
      {...props}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`${removeLabel}: ${typeof children === "string" ? children : ""}`.trim()}
          className={cn("flex size-5 items-center justify-center rounded-full text-icon-secondary cursor-pointer hover:bg-hover", focusRing)}
        >
          <X className="size-3.5" />
        </button>
      )}
    </span>
  )
}
