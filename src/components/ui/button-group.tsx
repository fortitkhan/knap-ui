import * as React from "react"
import { cn } from "../../lib/utils"

/**
 * Склеивает соседние кнопки в одну группу: общие скругления только по краям.
 * <ButtonGroup><Button variant="secondary">Копировать</Button><IconButton … /></ButtonGroup>
 */
export function ButtonGroup({ className, orientation = "horizontal", ...props }: React.ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }) {
  return (
    <div
      role="group"
      data-orientation={orientation}
      className={cn(
        "inline-flex w-fit items-stretch [&>*]:focus-visible:z-10",
        orientation === "horizontal"
          ? "gap-px [&>*]:rounded-md! [&>*:not(:first-child)]:rounded-l-none! [&>*:not(:last-child)]:rounded-r-none!"
          : "flex-col gap-px [&>*]:rounded-md! [&>*:not(:first-child)]:rounded-t-none! [&>*:not(:last-child)]:rounded-b-none!",
        className,
      )}
      {...props}
    />
  )
}
