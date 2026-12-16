import * as React from "react"
import { ExternalLink } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"

/** Текстовая ссылка. external добавляет иконку и открывает в новой вкладке. */
export function Link({ className, external, children, ...props }: React.ComponentProps<"a"> & { external?: boolean }) {
  return (
    <a
      className={cn("inline-flex items-center gap-1 rounded-xs text-fg-brand underline decoration-1 underline-offset-4 hover:text-action-hover hover:decoration-2", focusRing, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
      {external && (
        <>
          <ExternalLink className="size-3.5" aria-hidden />
          <span className="sr-only">(откроется в новой вкладке)</span>
        </>
      )}
    </a>
  )
}
