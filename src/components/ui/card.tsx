import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const cardVariants = cva("flex flex-col gap-4 rounded-xl p-6", {
  variants: {
    variant: {
      outlined: "border border-line bg-page",
      elevated: "bg-page shadow-md",
      subtle: "bg-subtle",
    },
  },
  defaultVariants: { variant: "outlined" },
})

export function Card({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof cardVariants>) {
  return <div data-slot="card" className={cn(cardVariants({ variant }), className)} {...props} />
}
export function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 className={cn("text-h3 font-medium", className)} {...props} />
}
export function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-body-m text-fg-secondary", className)} {...props} />
}
export function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mt-auto flex gap-2", className)} {...props} />
}
