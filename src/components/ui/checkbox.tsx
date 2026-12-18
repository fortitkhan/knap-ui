import * as React from "react"
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox"
import { Check, Minus } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"

/** Чекбокс 20×20. Поддерживает indeterminate. */
export function Checkbox({ className, ...props }: React.ComponentProps<typeof BaseCheckbox.Root>) {
  return (
    <BaseCheckbox.Root
      data-slot="checkbox"
      className={cn(
        "peer inline-flex size-5 shrink-0 align-middle items-center justify-center rounded-sm border-[1.5px] border-line-input bg-page text-fg-inverse cursor-pointer transition-colors",
        "hover:border-line-input-hover data-checked:border-action data-checked:bg-action data-indeterminate:border-action data-indeterminate:bg-action",
        "data-disabled:cursor-not-allowed data-disabled:border-line data-disabled:bg-disabled data-disabled:text-fg-disabled",
        "aria-invalid:border-line-danger",
        focusRing,
        className,
      )}
      {...props}
    >
      <BaseCheckbox.Indicator
        className="flex data-unchecked:hidden"
        render={(p, state) => (
          <span {...p}>{state.indeterminate ? <Minus className="size-3.5" strokeWidth={3} /> : <Check className="size-3.5" strokeWidth={3} />}</span>
        )}
      />
    </BaseCheckbox.Root>
  )
}
