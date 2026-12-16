import * as React from "react"
import { X } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"

export interface TagProps extends React.ComponentProps<"span"> {
  /** Если задан, показывается кнопка удаления. */
  onRemove?: () => void
  removeLabel?: string
}

/** Метка-фильтр с возможностью удаления. */
export function Tag({ className, children, onRemove, removeLabel = "Удалить", ...props }: TagProps) {
  return (
    <span
      data-slot="tag"
      className={cn("inline-flex h-7 items-center gap-1 rounded-sm border border-line bg-subtle pl-2.5 text-body-m text-fg", onRemove ? "pr-1" : "pr-2.5", className)}
      {...props}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`${removeLabel}: ${typeof children === "string" ? children : ""}`.trim()}
          className={cn("flex size-5 items-center justify-center rounded-xs text-icon-secondary cursor-pointer hover:bg-action-secondary", focusRing)}
        >
          <X className="size-3.5" />
        </button>
      )}
    </span>
  )
}
