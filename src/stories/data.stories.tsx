import type { Meta, StoryObj } from "@storybook/react-vite"
import type { ColumnDef } from "@tanstack/react-table"
import { useState } from "react"
import { FileSearch, MoreHorizontal, Download, Pencil, Trash2 } from "lucide-react"
import {
  DataTable, Badge, Tag, Avatar, Skeleton, EmptyState, Pagination, Button, IconButton, Tooltip,
  Menu, MenuTrigger, MenuContent, MenuItem, MenuSeparator, PeriodRibbon, type Period,
} from "@/components/ui"

const meta: Meta = { title: "Данные" }
export default meta
type S = StoryObj

type Doc = { id: string; name: string; owner: string; date: string; status: "done" | "review" | "rejected" }
const docs: Doc[] = [
  { id: "1", name: "Заявление на вычет", owner: "Анна Петрова", date: "12.12.2026", status: "done" },
  { id: "2", name: "Справка 2-НДФЛ", owner: "Иван Смирнов", date: "11.12.2026", status: "review" },
  { id: "3", name: "Договор аренды", owner: "Ольга Ким", date: "09.12.2026", status: "rejected" },
  { id: "4", name: "Копия паспорта", owner: "Пётр Орлов", date: "05.12.2026", status: "done" },
]
const status = {
  done: <Badge tone="success">Принят</Badge>,
  review: <Badge tone="warning">На проверке</Badge>,
  rejected: <Badge tone="danger">Отклонён</Badge>,
}

const columns: ColumnDef<Doc>[] = [
  { accessorKey: "name", header: "Документ", cell: (c) => <span className="font-medium">{c.getValue<string>()}</span> },
  { accessorKey: "owner", header: "Заявитель", cell: (c) => <span className="flex items-center gap-2"><Avatar name={c.getValue<string>()} size="s" />{c.getValue<string>()}</span> },
  { accessorKey: "date", header: "Дата" },
  { accessorKey: "status", header: "Статус", cell: (c) => status[c.getValue<Doc["status"]>()] },
  {
    id: "actions", header: () => <span className="sr-only">Действия</span>, enableSorting: false,
    cell: () => (
      <Menu>
        <MenuTrigger render={<IconButton variant="ghost" size="s" aria-label="Действия" />}><MoreHorizontal /></MenuTrigger>
        <MenuContent align="end">
          <MenuItem icon={<Download />}>Скачать</MenuItem>
          <MenuItem icon={<Pencil />}>Переименовать</MenuItem>
          <MenuSeparator />
          <MenuItem icon={<Trash2 />} danger>Удалить</MenuItem>
        </MenuContent>
      </Menu>
    ),
  },
]

function TableDemo() {
    const [p, setP] = useState(1)
    return (
      <div className="flex flex-col gap-4">
        <DataTable columns={columns} data={docs} selectable caption="Документы" />
        <Pagination page={p} total={12} onPageChange={setP} className="self-end" />
      </div>
    )
}

export const Таблица: S = { render: () => <TableDemo /> }

export const ПустаяТаблица: S = {
  render: () => (
    <DataTable columns={columns} data={[]} empty={<EmptyState icon={<FileSearch />} title="Документов пока нет" description="Загрузите первый документ, и он появится здесь." action={<Button>Загрузить</Button>} />} />
  ),
}

export const Метки: S = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Badge>Черновик</Badge><Badge tone="brand">Новое</Badge><Badge tone="success">Принят</Badge>
        <Badge tone="warning">На проверке</Badge><Badge tone="danger">Отклонён</Badge><Badge tone="info">Информация</Badge>
      </div>
      <div className="flex flex-wrap gap-2">
        <Tag onRemove={() => {}}>Москва</Tag><Tag onRemove={() => {}}>Физлица</Tag><Tag>Без удаления</Tag><Tag selected>Выбран</Tag>
      </div>
      <div className="flex items-center gap-2">
        <Avatar name="Анна Петрова" size="s" /><Avatar name="Анна Петрова" /><Avatar name="Анна Петрова" size="l" />
        <Tooltip content="Подсказка при наведении"><Button variant="secondary">Наведите</Button></Tooltip>
      </div>
    </div>
  ),
}

export const Загрузка: S = {
  render: () => (
    <div className="flex max-w-md flex-col gap-3">
      <Skeleton className="h-6 w-1/2" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /><Skeleton className="h-32 w-full rounded-md" />
    </div>
  ),
}

const today = new Date(2026, 11, 22)
/** Пример: по воскресеньям пусто, в конце месяца документов больше. */
const byDay = Array.from({ length: 720 }, (_, i) => {
  const date = new Date(2026, 11, 22 - i)
  const noise = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1
  const weekend = date.getDay() === 0 ? 0 : date.getDay() === 6 ? 0.25 : 1
  return { date, value: Math.round(noise * weekend * (date.getDate() > 24 ? 24 : 14)) }
})
const periods = [
  { label: "Платёжный период", period: { from: new Date(2026, 11, 2), to: today } },
  { label: "Предыдущий", period: { from: new Date(2026, 10, 2), to: new Date(2026, 11, 1) } },
  { label: "2026 год", period: { from: new Date(2026, 0, 1), to: today } },
]

function PeriodDemo({ withData = true }: { withData?: boolean }) {
  const [period, setPeriod] = useState<Period>(periods[0].period)
  return (
    <div className="-m-4 bg-canvas p-4">
      <PeriodRibbon value={period} onChange={setPeriod} data={withData ? byDay : undefined} presets={periods} min={new Date(2025, 0, 1)} max={today} />
    </div>
  )
}

export const ЛентаПериода: S = { render: () => <PeriodDemo /> }

export const ЛентаПериодаБезДанных: S = { render: () => <PeriodDemo withData={false} /> }

/** Клиент начал работать 9 декабря: лента показывает только декабрь. */
function NewClientDemo() {
  const start = new Date(2026, 11, 9)
  const presets = [{ label: "Платёжный период", period: { from: start, to: today } }]
  const [period, setPeriod] = useState<Period>(presets[0].period)
  return (
    <div className="-m-4 bg-canvas p-4">
      <PeriodRibbon value={period} onChange={setPeriod} data={byDay} presets={presets} min={start} max={today} />
    </div>
  )
}

export const ЛентаПериодаНовыйКлиент: S = { render: () => <NewClientDemo /> }
