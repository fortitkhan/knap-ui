import * as React from "react"
import { Check } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"
import { Button } from "./button"
import { Progress } from "./progress"
import { Textarea } from "./textarea"

export type Question =
  | { id: string; title: string; description?: string; type: "single" | "multiple"; options: { value: string; label: string }[]; optional?: boolean }
  | { id: string; title: string; description?: string; type: "text"; placeholder?: string; optional?: boolean }

export type Answers = Record<string, string | string[]>

export interface QuestionnaireProps {
  questions: Question[]
  onSubmit: (answers: Answers) => void
  submitLabel?: string
  className?: string
}

/** Пошаговые вопросы: один или несколько вариантов, свободный ответ, «Пропустить», «Назад/Далее». Цифры 1–9 выбирают вариант. */
export function Questionnaire({ questions, onSubmit, submitLabel = "Отправить", className }: QuestionnaireProps) {
  const [step, setStep] = React.useState(0)
  const [answers, setAnswers] = React.useState<Answers>({})
  const q = questions[step]
  const last = step === questions.length - 1
  const value = answers[q.id]
  const filled = Array.isArray(value) ? value.length > 0 : !!value?.toString().trim()
  const set = (v: string | string[]) => setAnswers((a) => ({ ...a, [q.id]: v }))
  const toggle = (v: string) => {
    if (q.type === "single") return set(v)
    const cur = (value as string[] | undefined) ?? []
    set(cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v])
  }
  const next = () => (last ? onSubmit(answers) : setStep((s) => s + 1))

  return (
    <div
      className={cn("flex flex-col gap-4", className)}
      onKeyDown={(e) => {
        if (q.type === "text" || e.target instanceof HTMLTextAreaElement) return
        const n = Number(e.key)
        if (n >= 1 && n <= q.options.length) toggle(q.options[n - 1].value)
        if (e.key === "Enter" && (filled || q.optional)) next()
      }}
    >
      <div className="flex items-center gap-3">
        <Progress value={((step + 1) / questions.length) * 100} className="flex-1" />
        <span className="shrink-0 text-caption text-fg-tertiary tabular-nums">{step + 1} из {questions.length}</span>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-body-l font-medium text-fg">{q.title}</p>
        {q.description && <p className="text-body-m text-fg-secondary">{q.description}</p>}
      </div>
      {q.type === "text" ? (
        <Textarea value={(value as string) ?? ""} placeholder={q.placeholder} onChange={(e) => set(e.target.value)} aria-label={q.title} />
      ) : (
        <div role={q.type === "single" ? "radiogroup" : "group"} aria-label={q.title} className="flex flex-col gap-2">
          {q.options.map((o, i) => {
            const on = Array.isArray(value) ? value.includes(o.value) : value === o.value
            return (
              <button
                key={o.value}
                type="button"
                role={q.type === "single" ? "radio" : "checkbox"}
                aria-checked={on}
                onClick={() => toggle(o.value)}
                className={cn(
                  "flex items-center gap-3 rounded-md border border-line bg-page px-3 py-3 text-left text-body-m text-fg cursor-pointer transition-colors hover:border-line-input-hover",
                  on && "border-line-brand bg-brand-subtle",
                  focusRing,
                )}
              >
                <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-sm bg-track text-caption font-medium text-fg-secondary", on && "bg-action text-fg-inverse")}>
                  {on ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}
                </span>
                {o.label}
              </button>
            )
          })}
        </div>
      )}
      <div className="flex items-center gap-2">
        {step > 0 && <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>Назад</Button>}
        <span className="flex-1" />
        {q.optional && !filled && <Button variant="secondary" onClick={next}>Пропустить</Button>}
        <Button disabled={!filled && !q.optional} onClick={next}>{last ? submitLabel : "Далее"}</Button>
      </div>
    </div>
  )
}
