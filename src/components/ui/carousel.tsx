import * as React from "react"
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { cn } from "../../lib/utils"
import { IconButton } from "./button"

type Api = UseEmblaCarouselType[1]
type Options = Parameters<typeof useEmblaCarousel>[0]

const Ctx = React.createContext<{ api: Api; viewportRef: UseEmblaCarouselType[0]; canPrev: boolean; canNext: boolean } | null>(null)
const useCarousel = () => {
  const c = React.useContext(Ctx)
  if (!c) throw new Error("Используйте внутри <Carousel>")
  return c
}

/** Карусель на Embla: свайп, стрелки, клавиатура. */
export function Carousel({ opts, className, children, ...props }: React.ComponentProps<"div"> & { opts?: Options }) {
  const [viewportRef, api] = useEmblaCarousel(opts)
  const [canPrev, setPrev] = React.useState(false)
  const [canNext, setNext] = React.useState(false)
  React.useEffect(() => {
    if (!api) return
    const update = () => { setPrev(api.canScrollPrev()); setNext(api.canScrollNext()) }
    update()
    api.on("select", update).on("reInit", update)
    return () => { api.off("select", update).off("reInit", update) }
  }, [api])
  return (
    <Ctx.Provider value={{ api, viewportRef, canPrev, canNext }}>
      <div
        role="region"
        aria-roledescription="карусель"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); api?.scrollPrev() }
          if (e.key === "ArrowRight") { e.preventDefault(); api?.scrollNext() }
        }}
        className={cn("relative", className)}
        {...props}
      >
        {children}
      </div>
    </Ctx.Provider>
  )
}

export function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { viewportRef } = useCarousel()
  return (
    <div ref={viewportRef} className="overflow-hidden">
      <div className={cn("-ml-4 flex", className)} {...props} />
    </div>
  )
}

export function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="group" aria-roledescription="слайд" className={cn("min-w-0 shrink-0 grow-0 basis-full pl-4", className)} {...props} />
}

export function CarouselPrevious({ className }: { className?: string }) {
  const { api, canPrev } = useCarousel()
  return (
    <IconButton variant="secondary" size="s" aria-label="Предыдущий слайд" disabled={!canPrev} onClick={() => api?.scrollPrev()} className={cn("absolute left-2 top-1/2 -translate-y-1/2 bg-surface shadow-md", className)}>
      <ArrowLeft />
    </IconButton>
  )
}

export function CarouselNext({ className }: { className?: string }) {
  const { api, canNext } = useCarousel()
  return (
    <IconButton variant="secondary" size="s" aria-label="Следующий слайд" disabled={!canNext} onClick={() => api?.scrollNext()} className={cn("absolute right-2 top-1/2 -translate-y-1/2 bg-surface shadow-md", className)}>
      <ArrowRight />
    </IconButton>
  )
}
