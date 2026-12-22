import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  MenuArchiveIcon, MenuChatIcon, MenuHelpIcon, MenuHouseIcon,
  MenuLedgerIcon, MenuPhoneIcon, MenuSettingsIcon, MenuStatsIcon,
} from "../components/ui"

const meta: Meta = { title: "Основы" }
export default meta
type S = StoryObj

const colors = [
  ["action", "Действие"], ["action-hover", "Действие hover"], ["brand", "Бренд #7B61FF"], ["brand-subtle", "Бренд светлый"],
  ["fg", "Текст основной"], ["fg-secondary", "Текст вторичный"], ["fg-tertiary", "Текст третичный"], ["fg-disabled", "Недоступно"],
  ["success-subtle", "Успех фон"], ["fg-success", "Успех текст"], ["danger-subtle", "Ошибка фон"], ["fg-danger", "Ошибка текст"],
  ["warning-subtle", "Предупреждение фон"], ["fg-warning", "Предупреждение текст"], ["info-subtle", "Инфо фон"], ["fg-info", "Инфо текст"],
  ["canvas", "Подложка #F5F5F7"], ["surface", "Поверхность"], ["tray", "Лоток"], ["track", "Трек"],
  ["hover", "Наведение"], ["muted", "Фон приглушённый"], ["line", "Граница"], ["line-subtle", "Граница пунктир"],
  ["line-input", "Граница поля"], ["line-input-hover", "Граница поля hover"], ["line-strong", "Граница сильная"], ["subtle", "Фон секций (старый, тёплый)"],
]

export const Цвета: S = {
  render: () => (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {colors.map(([k, l]) => (
        <div key={k} className="flex flex-col gap-2">
          <div className="h-14 rounded-md border border-line" style={{ background: `var(--color-${k})` }} />
          <span className="text-caption font-medium">{l}</span>
          <code className="text-caption text-fg-tertiary">{k}</code>
        </div>
      ))}
    </div>
  ),
}

const type = [
  ["text-display font-medium", "Дисплей · 44/48, −2,5%"],
  ["text-h1 font-medium", "Заголовок 1 · 32/40, −2%"],
  ["text-h2 font-medium", "Заголовок 2 · 24/32, −1,5%"],
  ["text-h3 font-medium", "Заголовок 3 · 20/28, −1%"],
  ["text-body-l", "Текст L · 16/24"],
  ["text-body-m", "Текст M · 14/20"],
  ["text-body-l font-medium", "Label L · 16/24 medium"],
  ["text-body-m font-medium", "Label M · 14/20 medium"],
  ["text-caption font-medium", "Label S / XS · 12/16 medium"],
  ["text-caption", "Подпись · 12/16"],
  ["text-body-m font-medium tabular-nums", "Number M · 1 204 ₽"],
  ["text-h3 font-medium tabular-nums", "Number L · 1 204 ₽"],
]

export const Типографика: S = {
  render: () => (
    <div className="flex flex-col gap-4">
      {type.map(([k, l]) => (
        <p key={l} className={k}>{l}</p>
      ))}
    </div>
  ),
}

export const Радиусы_и_тени: S = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      {[["rounded-sm", "sm · 4"], ["rounded-md", "md · 8"], ["rounded-lg", "lg · 12"], ["rounded-full", "full"]].map(([c, l]) => (
        <div key={c} className="flex flex-col items-center gap-2">
          <div className={`size-20 border-2 border-action bg-brand-subtle ${c}`} />
          <code className="text-caption">{l}</code>
        </div>
      ))}
      {[["shadow-sm", "shadow-sm"], ["shadow-md", "shadow-md"], ["shadow-lg", "shadow-lg"], ["shadow-focus-offset", "focus/ring-offset"]].map(([c, l]) => (
        <div key={c} className="flex flex-col items-center gap-2">
          <div className={`size-20 rounded-md bg-surface ${c}`} />
          <code className="text-caption">{l}</code>
        </div>
      ))}
    </div>
  ),
}

const menuIcons = [
  [MenuHouseIcon, "Главная", "MenuHouseIcon"], [MenuLedgerIcon, "Проводки", "MenuLedgerIcon"],
  [MenuArchiveIcon, "Архив", "MenuArchiveIcon"], [MenuChatIcon, "Чат", "MenuChatIcon"],
  [MenuStatsIcon, "Статистика", "MenuStatsIcon"], [MenuSettingsIcon, "Настройки", "MenuSettingsIcon"],
  [MenuHelpIcon, "Помощь", "MenuHelpIcon"], [MenuPhoneIcon, "Телефон", "MenuPhoneIcon"],
] as const

export const Значки_меню: S = {
  render: () => (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {menuIcons.map(([Icon, l, k]) => (
        <div key={k} className="flex flex-col gap-2">
          <div className="flex items-end gap-4 text-fg-secondary">
            <Icon className="size-12" />
            <Icon />
            <Icon className="text-action" />
          </div>
          <span className="text-caption font-medium">{l}</span>
          <code className="text-caption text-fg-tertiary">{k}</code>
        </div>
      ))}
    </div>
  ),
}
