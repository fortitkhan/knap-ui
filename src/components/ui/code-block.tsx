import * as React from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "../../lib/utils"
import { IconButton } from "./button"

export interface CodeBlockProps extends Omit<React.ComponentProps<"div">, "children" | "title"> {
  code: string
  title?: React.ReactNode
  /** Номера строк. */
  lineNumbers?: boolean
  /** Подсветить строки (с 1). */
  highlight?: number[]
  /** Режим diff: строки с + и − подсвечиваются. */
  diff?: boolean
  wrap?: boolean
  size?: "s" | "m"
}

/** Код, вывод терминала, логи или diff. Кнопка «Скопировать» в шапке. */
export function CodeBlock({ code, title, lineNumbers, highlight = [], diff, wrap, size = "m", className, ...props }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false)
  const lines = code.replace(/\n$/, "").split("\n")
  const copy = async () => {
    await navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <div className={cn("overflow-hidden rounded-md border border-line bg-tray", className)} {...props}>
      <div className={cn("flex items-center justify-between gap-2 border-b border-line pl-3 pr-1", size === "s" ? "h-8" : "h-10")}>
        <span className="truncate text-caption font-medium text-fg-secondary">{title}</span>
        <IconButton variant="ghost" size="s" aria-label={copied ? "Скопировано" : "Скопировать"} onClick={copy} className="size-7 text-icon-secondary">
          {copied ? <Check /> : <Copy />}
        </IconButton>
      </div>
      <pre className={cn("overflow-x-auto py-2 font-mono text-fg", size === "s" ? "text-caption" : "text-body-m")}>
        <code className="grid">
          {lines.map((line, i) => {
            const kind = diff ? (line.startsWith("+") ? "add" : line.startsWith("-") ? "del" : null) : null
            return (
              <span
                key={i}
                className={cn(
                  "flex px-3",
                  highlight.includes(i + 1) && "bg-brand-subtle",
                  kind === "add" && "bg-success-subtle text-fg-success",
                  kind === "del" && "bg-danger-subtle text-fg-danger",
                )}
              >
                {lineNumbers && <span aria-hidden className="mr-4 w-6 shrink-0 select-none text-right text-fg-tertiary tabular-nums">{i + 1}</span>}
                <span className={wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre"}>{line || " "}</span>
              </span>
            )
          })}
        </code>
      </pre>
    </div>
  )
}
