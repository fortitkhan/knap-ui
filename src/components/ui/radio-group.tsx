import * as React from "react"
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group"
import { Radio as BaseRadio } from "@base-ui/react/radio"
import { cn, focusRing } from "../../lib/utils"

export function RadioGroup({ className, ...props }: React.ComponentProps<typeof BaseRadioGroup>) {
  return <BaseRadioGroup className={cn("flex flex-col gap-3", className)} {...props} />
}

/** Радиокнопка 20×20. Используйте внутри RadioGroup. */
export function Radio({ className, ...props }: React.ComponentProps<typeof BaseRadio.Root>) {
  return (
    <BaseRadio.Root
      data-slot="radio"
      className={cn(
        "inline-flex size-5 shrink-0 align-middle items-center justify-center rounded-full border-[1.5px] border-line-input bg-page cursor-pointer transition-colors",
        "hover:border-line-input-hover data-checked:border-action data-checked:bg-action",
        "data-disabled:cursor-not-allowed data-disabled:border-line data-disabled:bg-disabled",
        focusRing,
        className,
      )}
      {...props}
    >
      <BaseRadio.Indicator className="size-2 rounded-full bg-page data-unchecked:hidden" />
    </BaseRadio.Root>
  )
}
