import * as React from "react"
import * as Recharts from "recharts"
import { cn } from "../../lib/utils"

/** Описание серий: ключ данных → подпись и цвет (по умолчанию var(--chart-N)). */
export type ChartConfig = Record<string, { label: React.ReactNode; color?: string }>

const ChartCtx = React.createContext<ChartConfig>({})

/**
 * Обёртка над Recharts: задаёт размеры, шрифт, цвета серий (--color-<ключ>) и стиль осей.
 * Внутри — любой график Recharts: <BarChart data={…}><Bar dataKey="docs" fill="var(--color-docs)" /></BarChart>.
 */
export function ChartContainer({
  config,
  className,
  children,
  style,
  ...props
}: React.ComponentProps<"div"> & { config: ChartConfig; children: React.ComponentProps<typeof Recharts.ResponsiveContainer>["children"] }) {
  const vars = Object.fromEntries(
    Object.entries(config).map(([k, v], i) => [`--color-${k}`, v.color ?? `var(--chart-${(i % 5) + 1})`]),
  ) as React.CSSProperties
  return (
    <ChartCtx.Provider value={config}>
      <div
        className={cn(
          "aspect-video w-full text-caption text-fg-secondary",
          "[&_.recharts-cartesian-axis-tick_text]:fill-fg-tertiary [&_.recharts-cartesian-grid_line]:stroke-line",
          "[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-hover [&_.recharts-curve.recharts-tooltip-cursor]:stroke-line-strong",
          "[&_.recharts-surface]:outline-none [&_.recharts-text]:tabular-nums",
          className,
        )}
        style={{ ...vars, ...style }}
        {...props}
      >
        <Recharts.ResponsiveContainer>{children}</Recharts.ResponsiveContainer>
      </div>
    </ChartCtx.Provider>
  )
}

export const ChartTooltip = Recharts.Tooltip
export const ChartLegend = Recharts.Legend

type TooltipItem = { dataKey?: string | number; name?: string | number; value?: number | string; color?: string }

/** Содержимое подсказки: <ChartTooltip content={<ChartTooltipContent />} />. */
export function ChartTooltipContent({ active, payload, label }: { active?: boolean; payload?: TooltipItem[]; label?: React.ReactNode }) {
  const config = React.useContext(ChartCtx)
  if (!active || !payload?.length) return null
  return (
    <div className="flex min-w-36 flex-col gap-1 rounded-md bg-surface px-3 py-2 text-caption shadow-lg">
      {label != null && <span className="font-medium text-fg">{label}</span>}
      {payload.map((p) => {
        const key = String(p.dataKey ?? p.name)
        return (
          <span key={key} className="flex items-center gap-2">
            <span className="size-2 shrink-0 rounded-full" style={{ background: p.color ?? `var(--color-${key})` }} />
            <span className="flex-1 text-fg-secondary">{config[key]?.label ?? p.name}</span>
            <span className="font-medium tabular-nums text-fg">{typeof p.value === "number" ? p.value.toLocaleString("ru-RU") : p.value}</span>
          </span>
        )
      })}
    </div>
  )
}

/** Легенда: <ChartLegend content={<ChartLegendContent />} />. */
export function ChartLegendContent({ payload }: { payload?: { dataKey?: string | number; value?: string; color?: string }[] }) {
  const config = React.useContext(ChartCtx)
  if (!payload?.length) return null
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 pt-3 text-caption">
      {payload.map((p) => {
        const key = String(p.dataKey ?? p.value)
        return (
          <span key={key} className="flex items-center gap-2 text-fg-secondary">
            <span className="size-2 rounded-full" style={{ background: p.color }} />
            {config[key]?.label ?? p.value}
          </span>
        )
      })}
    </div>
  )
}
