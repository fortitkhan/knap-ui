import * as React from "react"
import { Accordion as BaseAccordion } from "@base-ui/react/accordion"
import { ChevronDown } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"

export function Accordion({ className, ...props }: React.ComponentProps<typeof BaseAccordion.Root>) {
  return <BaseAccordion.Root className={cn("flex flex-col", className)} {...props} />
}

/** Пункт аккордеона (FAQ, разделы настроек). */
export function AccordionItem({
  title,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseAccordion.Item>, "title"> & { title: React.ReactNode }) {
  return (
    <BaseAccordion.Item className={cn("border-b border-line", className)} {...props}>
      <BaseAccordion.Header>
        <BaseAccordion.Trigger className={cn("group flex w-full items-center justify-between gap-4 py-5 text-left text-body-l font-medium cursor-pointer", focusRing)}>
          {title}
          <ChevronDown className="size-5 shrink-0 text-icon-secondary transition-transform duration-base ease-out group-data-panel-open:rotate-180" />
        </BaseAccordion.Trigger>
      </BaseAccordion.Header>
      <BaseAccordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden text-body-m text-fg-secondary transition-[height] duration-base ease-out data-starting-style:h-0 data-ending-style:h-0">
        <div className="pb-5">{children}</div>
      </BaseAccordion.Panel>
    </BaseAccordion.Item>
  )
}
