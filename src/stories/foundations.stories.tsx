import type { Meta, StoryObj } from "@storybook/react-vite"

const meta: Meta = { title: "Основы" }
export default meta
type S = StoryObj

const colors = [
  ["action", "Действие"], ["action-hover", "Действие hover"], ["brand", "Бренд #7B61FF"], ["brand-subtle", "Бренд светлый"],
  ["fg", "Текст основной"], ["fg-secondary", "Текст вторичный"], ["fg-tertiary", "Текст третичный"], ["fg-disabled", "Недоступно"],
  ["success-subtle", "Успех фон"], ["fg-success", "Успех текст"], ["danger-subtle", "Ошибка фон"], ["fg-danger", "Ошибка текст"],
  ["warning-subtle", "Предупреждение фон"], ["fg-warning", "Предупреждение текст"], ["info-subtle", "Инфо фон"], ["fg-info", "Инфо текст"],
  ["subtle", "Фон секций"], ["muted", "Фон приглушённый"], ["line-input", "Граница поля"], ["line-strong", "Граница сильная"],
]

export const Цвета: S = {
  render: () => (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {colors.map(([k, l]) => (
        <div key={k} className="flex flex-col gap-1.5">
          <div className="h-14 rounded-md border border-line" style={{ background: `var(--color-${k})` }} />
          <span className="text-caption font-medium">{l}</span>
          <code className="text-caption text-fg-tertiary">{k}</code>
        </div>
      ))}
    </div>
  ),
}

const type = [["display", "Дисплей 44/48"], ["h1", "Заголовок 1 · 32/40"], ["h2", "Заголовок 2 · 24/30"], ["h3", "Заголовок 3 · 20/26"], ["body-l", "Текст L · 16/24"], ["body-m", "Текст M · 14/20"], ["caption", "Подпись · 12/16"]]

export const Типографика: S = {
  render: () => (
    <div className="flex flex-col gap-4">
      {type.map(([k, l]) => (
        <p key={k} className={`text-${k} ${["display", "h1", "h2", "h3"].includes(k) ? "font-medium" : ""}`}>{l}</p>
      ))}
    </div>
  ),
}

export const Радиусы_и_тени: S = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      {["xs", "sm", "md", "lg", "xl", "full"].map((r) => (
        <div key={r} className="flex flex-col items-center gap-2">
          <div className={`size-20 border-2 border-action bg-brand-subtle rounded-${r}`} />
          <code className="text-caption">rounded-{r}</code>
        </div>
      ))}
      {["sm", "md", "lg"].map((s) => (
        <div key={s} className="flex flex-col items-center gap-2">
          <div className={`size-20 rounded-md bg-page shadow-${s}`} />
          <code className="text-caption">shadow-{s}</code>
        </div>
      ))}
    </div>
  ),
}
