import * as React from "react"
import { ArrowDown } from "lucide-react"
import { cn } from "../../lib/utils"
import { IconButton } from "./button"

/** Строка переписки. from="user" — справа, from="assistant" — слева. */
export function Message({ from = "assistant", className, ...props }: React.ComponentProps<"div"> & { from?: "user" | "assistant" }) {
  return (
    <div
      data-from={from}
      className={cn("group/message flex w-full items-start gap-3", from === "user" ? "flex-row-reverse" : "flex-row", className)}
      {...props}
    />
  )
}

/** Колонка с пузырём, вложениями и действиями. */
export function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex max-w-[80%] flex-col gap-1 group-data-[from=user]/message:items-end", className)} {...props} />
}

/** Пузырь сообщения: серый у собеседника, фиолетовый светлый у пользователя. */
export function Bubble({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "w-fit rounded-lg px-4 py-3 text-body-m text-pretty whitespace-pre-wrap",
        "bg-tray text-fg group-data-[from=user]/message:bg-brand-subtle group-data-[from=user]/message:text-fg",
        className,
      )}
      {...props}
    />
  )
}

/** Кнопки под пузырём (копировать, повторить, оценить); видны при наведении. */
export function BubbleActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex items-center gap-1 opacity-0 transition-opacity duration-fast group-hover/message:opacity-100 focus-within:opacity-100 [&_button]:text-icon-secondary",
        className,
      )}
      {...props}
    />
  )
}

/** Подпись под сообщением: время, «Прочитано». */
export function MessageMeta({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("px-1 text-caption text-fg-tertiary tabular-nums", className)} {...props} />
}

/** Служебная строка в ленте: дата, «Оператор подключился», статус инструмента. */
export function Marker({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div role="separator" className={cn("flex items-center gap-3 py-2 text-caption text-fg-tertiary", className)} {...props}>
      <span className="h-px flex-1 bg-line" />
      <span className="flex items-center gap-1 [&_svg]:size-3.5">{children}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}

/**
 * Лента сообщений: держится внизу, пока пользователь не прокрутит вверх;
 * тогда показывает кнопку «К последним».
 */
export function MessageScroller({ className, children, ...props }: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [atBottom, setAtBottom] = React.useState(true)
  const stick = React.useRef(true)
  const toBottom = (smooth = true) => ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: smooth ? "smooth" : "auto" })
  React.useLayoutEffect(() => {
    if (stick.current) toBottom(false)
  })
  return (
    <div className={cn("relative min-h-0", className)} {...props}>
      <div
        ref={ref}
        role="log"
        aria-live="polite"
        onScroll={(e) => {
          const el = e.currentTarget
          const bottom = el.scrollHeight - el.scrollTop - el.clientHeight < 24
          stick.current = bottom
          setAtBottom(bottom)
        }}
        className="flex h-full flex-col gap-4 overflow-y-auto overscroll-contain p-4"
      >
        {children}
      </div>
      {!atBottom && (
        <IconButton
          variant="secondary"
          size="s"
          aria-label="К последним сообщениям"
          onClick={() => toBottom()}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-surface shadow-md"
        >
          <ArrowDown />
        </IconButton>
      )}
    </div>
  )
}
