import * as React from "react"
import { cn } from "../../lib/utils"

/** Готовые текстовые стили КНАП. Можно передать as, чтобы сменить тег. */
type P<T extends React.ElementType> = { as?: T } & Omit<React.ComponentProps<T>, "as">

function make<D extends React.ElementType>(def: D, cls: string, name: string) {
  function C<T extends React.ElementType = D>({ as, className, ...props }: P<T>) {
    const Tag = (as ?? def) as React.ElementType
    return <Tag className={cn(cls, className)} {...props} />
  }
  C.displayName = name
  return C
}

export const Display = make("h1", "text-display font-medium text-balance", "Display")
export const H1 = make("h1", "text-h1 font-medium text-balance", "H1")
export const H2 = make("h2", "text-h2 font-medium text-balance", "H2")
export const H3 = make("h3", "text-h3 font-medium text-balance", "H3")
export const Text = make("p", "text-body-m text-pretty", "Text")
export const Lead = make("p", "text-body-l text-fg-secondary text-pretty", "Lead")
export const Caption = make("span", "text-caption text-fg-secondary", "Caption")
/** Цифры: суммы, счётчики, таблицы. Моноширинные цифры, чтобы не прыгали. */
export const NumberText = make("span", "font-medium tabular-nums", "NumberText")
export const InlineCode = make("code", "rounded-sm bg-track px-1 py-0.5 font-mono text-[0.9em]", "InlineCode")
export const Blockquote = make("blockquote", "border-l-2 border-line-brand pl-4 text-body-l text-fg-secondary", "Blockquote")
