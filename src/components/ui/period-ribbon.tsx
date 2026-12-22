import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import {
  addDays, addMonths, differenceInCalendarDays, differenceInCalendarMonths, endOfMonth, endOfQuarter, endOfYear,
  format, getQuarter, isSameDay, isSameMonth, isSameYear, max as maxDate, min as minDate,
  startOfDay, startOfMonth, startOfQuarter, startOfYear,
} from "date-fns"
import { ru } from "date-fns/locale"
import { cn, focusRing } from "../../lib/utils"
import { IconButton } from "./button"

export interface Period {
  from: Date
  to: Date
}

export interface PeriodPreset {
  label: string
  period: Period
}

export interface PeriodRibbonProps {
  value: Period
  /** Вызывается на каждое изменение, в том числе пока край тянут. */
  onChange: (period: Period) => void
  /** Вызывается, когда выбор закончен. Здесь загружайте данные. */
  onCommit?: (period: Period) => void
  /** Значения по дням для столбиков. Без них лента показывает ровную шкалу. */
  data?: { date: Date; value: number }[]
  /** Быстрый выбор справа от названия периода. */
  presets?: PeriodPreset[]
  /** Первый доступный день, например дата первого документа. Если истории меньше года, лента короче. */
  min?: Date
  /** Последний доступный день, по умолчанию сегодня. */
  max?: Date
  className?: string
  "aria-label"?: string
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const samePeriod = (a: Period, b: Period) => isSameDay(a.from, b.from) && isSameDay(a.to, b.to)
const dayForms: Record<string, string> = { one: "день", few: "дня" }
const plural = new Intl.PluralRules("ru")

function formatDays({ from, to }: Period) {
  const n = differenceInCalendarDays(to, from) + 1
  return `${n}\u00a0${dayForms[plural.select(n)] ?? "дней"}`
}

function formatDates({ from, to }: Period, today: Date) {
  const withYear = !isSameYear(from, to) || !isSameYear(to, today)
  const end = format(to, withYear ? "d\u00a0MMMM\u00a0yyyy" : "d\u00a0MMMM", { locale: ru })
  if (isSameDay(from, to)) return end
  if (isSameMonth(from, to)) return `${format(from, "d")}–${end}`
  return `${format(from, isSameYear(from, to) ? "d\u00a0MMMM" : "d\u00a0MMMM\u00a0yyyy", { locale: ru })} – ${end}`
}

/** «Октябрь», «III квартал», «2026 год». Незаконченный период тоже получает название. */
function periodName(p: Period, today: Date) {
  const covers = (start: Date, end: Date) => isSameDay(p.from, start) && isSameDay(p.to, minDate([end, today]))
  const year = isSameYear(p.from, today) ? "" : format(p.from, " yyyy")
  if (covers(startOfMonth(p.from), endOfMonth(p.from))) return capitalize(format(p.from, "LLLL", { locale: ru })) + year
  if (covers(startOfQuarter(p.from), endOfQuarter(p.from))) return `${["I", "II", "III", "IV"][getQuarter(p.from) - 1]} квартал${year}`
  if (covers(startOfYear(p.from), endOfYear(p.from))) return format(p.from, "yyyy 'год'")
}

type Drag = { kind: "edge"; anchor: Date } | { kind: "move"; grabbed: number; start: Period }

/** Лента периода: столбики по дням, месяцы нажимаются, края выделения тянутся. */
export function PeriodRibbon({
  value, onChange, onCommit, data, presets = [], min, max, className, "aria-label": ariaLabel = "Период",
}: PeriodRibbonProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const plotRef = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<Drag | null>(null)
  const latest = React.useRef(value)
  const [capacity, setCapacity] = React.useState(12)

  const [now] = React.useState(() => new Date())
  const today = startOfDay(max ?? now)
  const first = min && startOfDay(min)
  const [lastMonth, setLastMonth] = React.useState(() => startOfMonth(today))

  // На узком экране год не помещается: показываем полгода.
  React.useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setCapacity(entry.contentRect.width < 600 ? 6 : 12))
    observer.observe(rootRef.current!)
    return () => observer.disconnect()
  }, [])

  // У нового клиента показываем только прожитые месяцы, без пустого года.
  const history = first ? Math.max(1, differenceInCalendarMonths(today, first) + 1) : Infinity
  const months = Math.min(capacity, history)
  const start = addMonths(lastMonth, 1 - months)
  const total = differenceInCalendarDays(addMonths(lastMonth, 1), start)
  const indexOf = (d: Date) => differenceInCalendarDays(d, start)
  const clamp = (d: Date) => minDate([today, first ? maxDate([first, d]) : d])

  // Период выбрали вне видимой части (пресет, стрелки клавиатуры, значение снаружи): сдвигаем ленту к нему.
  const fromTime = startOfDay(value.from).getTime()
  const toTime = startOfDay(value.to).getTime()
  React.useEffect(() => {
    latest.current = { from: new Date(fromTime), to: new Date(toTime) }
    if (drag.current) return
    setLastMonth((shown) => {
      const visible = toTime >= addMonths(shown, 1 - months).getTime() && fromTime < addMonths(shown, 1).getTime()
      return visible ? shown : startOfMonth(new Date(toTime))
    })
  }, [fromTime, toTime, months])

  const change = (a: Date, b: Date) => {
    const period = { from: clamp(minDate([a, b])), to: clamp(maxDate([a, b])) }
    if (!samePeriod(period, latest.current)) {
      latest.current = period
      onChange(period)
    }
  }
  const select = (a: Date, b: Date) => {
    change(a, b)
    onCommit?.(latest.current)
  }

  const startTime = start.getTime()
  const heights = React.useMemo(() => {
    const byDay = new Map(data?.map((d) => [format(d.date, "yyyy-MM-dd"), d.value]))
    const values = Array.from({ length: total }, (_, i) => byDay.get(format(addDays(startTime, i), "yyyy-MM-dd")) ?? 0)
    const top = Math.max(...values)
    return values.map((v) => (top ? Math.max(3, (v / top) * 92) : 24))
  }, [data, total, startTime])

  const dayAt = (e: React.PointerEvent) => {
    const box = plotRef.current!.getBoundingClientRect()
    const i = Math.floor(((e.clientX - box.left) / box.width) * total)
    return clamp(addDays(start, Math.min(total - 1, Math.max(0, i))))
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || drag.current) return
    const day = dayAt(e)
    const part = (e.target as HTMLElement).dataset.part
    if (part === "from") drag.current = { kind: "edge", anchor: value.to }
    else if (part === "to") drag.current = { kind: "edge", anchor: value.from }
    else if (part === "window") drag.current = { kind: "move", grabbed: indexOf(day), start: value }
    else {
      drag.current = { kind: "edge", anchor: day }
      change(day, day)
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    const day = dayAt(e)
    if (d.kind === "edge") return change(d.anchor, day)
    // Выделение двигается целиком и не меняет длину у границ.
    let shift = Math.min(indexOf(day) - d.grabbed, differenceInCalendarDays(today, d.start.to))
    if (first) shift = Math.max(shift, differenceInCalendarDays(first, d.start.from))
    change(addDays(d.start.from, shift), addDays(d.start.to, shift))
  }

  const onPointerEnd = () => {
    if (!drag.current) return
    drag.current = null
    onCommit?.(latest.current)
  }

  const onEdgeKeyDown = (edge: "from" | "to") => (e: React.KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -7, PageUp: 7 }[e.key]
    if (!step) return
    e.preventDefault()
    if (edge === "from") select(minDate([addDays(value.from, step), value.to]), value.to)
    else select(value.from, maxDate([addDays(value.to, step), value.from]))
  }

  const from = indexOf(value.from)
  const to = indexOf(value.to)
  const percent = (i: number) => `${(Math.min(total, Math.max(0, i)) / total) * 100}%`
  const preset = presets.find((p) => samePeriod(p.period, value))
  const name = preset?.label ?? periodName(value, today)
  const dates = formatDates(value, today)

  const edge = (part: "from" | "to", i: number) =>
    i >= 0 && i <= total && (
      <div
        data-part={part}
        role="slider"
        tabIndex={0}
        aria-label={part === "from" ? "Начало периода" : "Конец периода"}
        aria-valuemin={first ? indexOf(first) : Math.min(0, from)}
        aria-valuemax={indexOf(today)}
        aria-valuenow={part === "from" ? from : to}
        aria-valuetext={format(value[part], "d MMMM yyyy", { locale: ru })}
        onKeyDown={onEdgeKeyDown(part)}
        className={cn(
          "absolute inset-y-0 -ml-3.5 w-7 touch-none cursor-ew-resize rounded-md",
          "before:pointer-events-none before:absolute before:inset-y-0 before:left-3 before:w-1 before:rounded-full before:bg-action",
          "after:pointer-events-none after:absolute after:top-1/2 after:left-2 after:h-7 after:w-3 after:-translate-y-1/2 after:rounded-sm after:border-2 after:border-action after:bg-surface",
          focusRing,
        )}
        style={{ left: percent(i) }}
      />
    )

  return (
    <div ref={rootRef} data-slot="period-ribbon" role="group" aria-label={ariaLabel} className={cn("w-full rounded-lg bg-surface px-6 pt-4 pb-2 shadow-sm", className)}>
      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-3">
          <span className="text-h3 font-medium">{name ?? dates}</span>
          <span className="text-body-m text-fg-secondary tabular-nums">{name ? `${dates}, ${formatDays(value)}` : formatDays(value)}</span>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              aria-pressed={p === preset}
              onClick={() => select(p.period.from, p.period.to)}
              className={cn(
                "h-8 cursor-pointer rounded-full bg-canvas px-3 text-body-m font-medium transition-[background-color,scale] hover:bg-track active:scale-[.97] aria-pressed:bg-brand-subtle aria-pressed:text-fg-brand motion-reduce:transition-none",
                focusRing,
              )}
            >
              {p.label}
            </button>
          ))}
          {history > capacity && <div className="flex">
            <IconButton variant="ghost" size="s" aria-label="Показать более ранние месяцы" disabled={!!first && start <= first} onClick={() => setLastMonth(addMonths(lastMonth, -months))}>
              <ChevronLeft />
            </IconButton>
            <IconButton variant="ghost" size="s" aria-label="Показать более поздние месяцы" disabled={lastMonth >= startOfMonth(today)} onClick={() => setLastMonth(minDate([addMonths(lastMonth, months), startOfMonth(today)]))}>
              <ChevronRight />
            </IconButton>
          </div>}
        </div>
      </div>

      <div
        ref={plotRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        className="relative h-26 cursor-crosshair touch-pan-y select-none"
      >
        <svg className="absolute inset-0 size-full" viewBox={`0 0 ${total} 100`} preserveAspectRatio="none" aria-hidden>
          {heights.map((h, i) =>
            i <= indexOf(today) && (!first || i >= indexOf(first)) ? (
              <rect key={i} x={i + 0.14} y={100 - h} width={0.72} height={h} className={i >= from && i <= to ? "fill-action" : "fill-line-subtle"} />
            ) : null,
          )}
        </svg>
        {to >= 0 && from < total && (
          <div
            data-part="window"
            className="absolute inset-y-0 cursor-grab touch-none rounded-sm bg-action/10 active:cursor-grabbing"
            style={{ left: percent(from), right: `calc(100% - ${percent(to + 1)})` }}
          />
        )}
        {edge("from", from)}
        {edge("to", to + 1)}
      </div>

      <div className="mt-1 flex">
        {Array.from({ length: differenceInCalendarMonths(lastMonth, start) + 1 }, (_, i) => {
          const month = addMonths(start, i)
          const end = endOfMonth(month)
          return (
            <button
              key={i}
              type="button"
              disabled={month > today || (!!first && end < first)}
              aria-label={capitalize(format(month, "LLLL yyyy", { locale: ru }))}
              title="Shift + нажатие добавит месяц к выбранному периоду"
              onClick={(e) => (e.shiftKey ? select(minDate([value.from, month]), maxDate([value.to, startOfDay(end)])) : select(month, startOfDay(end)))}
              className={cn(
                "h-9 min-w-0 cursor-pointer rounded-md text-body-m whitespace-nowrap text-fg-secondary hover:bg-hover disabled:cursor-default disabled:bg-transparent disabled:text-fg-disabled",
                value.from <= end && value.to >= month && "font-medium text-fg-brand",
                focusRing,
              )}
              style={{ flex: `${end.getDate()} 1 0` }}
            >
              {format(month, "LLL", { locale: ru }).replace(".", "").slice(0, 3)}
              {month.getMonth() === 0 && !isSameYear(month, today) && <span className="hidden sm:inline"> {format(month, "yyyy")}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
