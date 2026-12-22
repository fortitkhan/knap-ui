# @knap/ui — дизайн-система КНАП

Токены, тема и React-компоненты КНАП. Основа: [shadcn/ui](https://ui.shadcn.com) на [Base UI](https://base-ui.com), стили на Tailwind CSS v4, иконки [Lucide](https://lucide.dev).

- Figma-библиотека: «КНАП — Дизайн-система» (команда «Кнопка»)
- Единый источник правды: `tokens/tokens.json` (формат W3C DTCG)
- Витрина компонентов: Storybook — https://fortitkhan.github.io/knap-ui/ (обновляется после каждого слияния в `main`), локально `npm run storybook`

## Как это устроено

```
tokens/tokens.json ──Style Dictionary──► src/styles/tokens.css   (--knap-* переменные)
                                    └──► src/tokens/tokens.js     (те же значения для TS)
src/styles/theme.css  — связывает токены с Tailwind и стандартными именами shadcn/ui
src/components/ui/*   — компоненты (код наш, его можно менять)
```

Цвета, радиусы, тени и шрифты нигде не пишутся вручную. Компоненты используют только классы темы: `bg-action`, `text-fg-secondary`, `border-line-input`, `rounded-md`, `h-control-m` и т. д.

## Подключение в проект

Требования: React 19+, Tailwind CSS v4.

```bash
npm i @knap/ui
```

В главном CSS-файле приложения:

```css
@import "tailwindcss";
@import "@knap/ui/theme.css";
@source "../node_modules/@knap/ui/dist"; /* чтобы Tailwind увидел классы компонентов */
```

Один раз в корне приложения:

```tsx
import { TooltipProvider, ToastProvider } from "@knap/ui"

<TooltipProvider>
  <ToastProvider>
    <App />
  </ToastProvider>
</TooltipProvider>
```

Использование:

```tsx
import { Button, Field, FieldLabel, Input, DataTable, Badge } from "@knap/ui"

<Field>
  <FieldLabel>ФИО</FieldLabel>
  <Input placeholder="Иванов Иван Иванович" />
</Field>
<Button variant="primary" size="l">Отправить</Button>
```

Шрифт TT Norms Pro подключите в приложении сами (`@font-face`), пакет его не содержит. Нужна коммерческая лицензия, не Trial.

## Компоненты

| Группа | Компоненты |
|---|---|
| Формы | Button, IconButton, ButtonGroup, Toggle, ToggleGroup, Field, Label, Input, InputGroup, InputOTP, NumberField, Textarea, Select, NativeSelect, Combobox, Checkbox, RadioGroup/Radio, Switch, Slider, FileUpload, FileItem, DatePicker, Calendar |
| Данные | DataTable (TanStack Table), Table*, Pagination, Badge, Tag, Avatar, Tooltip, Skeleton, EmptyState, Menu, Chart (Recharts), PeriodRibbon |
| Навигация | Link, Tabs, Breadcrumbs, Stepper, Sidebar, Header, Logo, NavigationMenu, Menubar, Command / CommandDialog (⌘K) |
| Обратная связь и оверлеи | Alert, Toast (useToast), Progress, Spinner, PageLoader, Modal, AlertDialog, Drawer, Sheet, Popover, HoverCard, ContextMenu |
| Контент | Card, Accordion, Collapsible, Item, Separator, ScrollArea, AspectRatio, Resizable, Carousel (Embla), Kbd, CodeBlock, типографика (H1–H3, Text, Lead, Blockquote, InlineCode…) |
| Значки меню | MenuHouseIcon, MenuLedgerIcon, MenuArchiveIcon, MenuChatIcon, MenuStatsIcon, MenuSettingsIcon, MenuHelpIcon, MenuPhoneIcon |
| Чат | Message, Bubble, MessageScroller, Marker, Attachment, Trace, Questionnaire |

Размеры контролов: `s` = 32 px, `m` = 40 px (сервисы), `l` = 44 px (сайт).

## Правила

- Доступность: WCAG 2.2 AA. Storybook проверяет каждую историю аддоном a11y.
- Зелёный цвет — только «успех».
- Иконки Lucide. Исключение: разделы бокового меню кабинета, там свои сплошные значки `Menu*Icon` (18 px, `currentColor`).
- `IconButton` требует `aria-label`.
- Анимации отключаются при `prefers-reduced-motion`.
- Сквирклы: в Figma corner smoothing 60%, в CSS `corner-shape` (токен `corner.shape`). Где браузер не поддерживает, остаётся обычное скругление. Кнопки и `rounded-full` не затрагиваются.
- Анимированные иконки: [lucide-animated](https://lucide-animated.com) (MIT), только для акцентов.

## Как менять

**Поменять цвет, радиус, шрифт.** Правьте `tokens/tokens.json` (или выгрузите из Figma), затем `npm run tokens`. Компоненты подхватят изменения сами.

**Тёмная тема.** Переопределите `--knap-semantic-*` в `[data-theme="dark"]` в `theme.css`.

**Новый компонент.** Положите файл в `src/components/ui/`, используйте Base UI для поведения и классы темы для вида. Добавьте экспорт в `index.ts` и историю в `src/stories/`.

## Команды

| Команда | Что делает |
|---|---|
| `npm run tokens` | Собирает токены в CSS и TS |
| `npm run storybook` | Запускает Storybook на :6006 |
| `npm run build` | Собирает пакет в `dist/` |
| `npm run typecheck` | Проверка типов |

## Публикация

Пакет приватный. Варианты:
1. **GitHub Packages** (бесплатно для приватных репозиториев в пределах лимитов). Имя пакета должно совпадать с владельцем репозитория: для организации `knap` это `@knap/ui`.
2. **Свой npm-реестр** (Verdaccio, Nexus) во внутренней сети.

## Дальше

- Figma Code Connect: связать компоненты Figma с этим кодом.
- Заменить `Logo` на настоящий SVG.
