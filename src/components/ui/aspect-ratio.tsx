import * as React from "react"
import { cn } from "../../lib/utils"

/** Держит пропорции содержимого (картинка, видео, карта): ratio={16 / 9}. */
export function AspectRatio({ ratio = 1, className, style, ...props }: React.ComponentProps<"div"> & { ratio?: number }) {
  return <div className={cn("relative w-full overflow-hidden [&>img]:size-full [&>img]:object-cover", className)} style={{ aspectRatio: ratio, ...style }} {...props} />
}
