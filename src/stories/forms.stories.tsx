import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { Plus, ArrowRight, Trash2, Settings, Search, Bold, Italic, List, LayoutGrid, ChevronDown } from "lucide-react"
import * as X from "@/components/ui"
import {
  Button, IconButton, Field, FieldLabel, FieldDescription, FieldError, Input, Textarea, Select, Combobox,
  Checkbox, RadioGroup, Radio, Switch, FileUpload, FileItem, DatePicker, Calendar,
} from "@/components/ui"

const meta: Meta = { title: "Формы" }
export default meta
type S = StoryObj

const row = "flex flex-wrap items-center gap-3"

export const Кнопки: S = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["primary", "secondary", "ghost", "danger"] as const).map((v) => (
        <div key={v} className={row}>
          <Button variant={v} size="s">Кнопка S</Button>
          <Button variant={v} size="m" leadingIcon={<Plus />}>Кнопка M</Button>
          <Button variant={v} size="l" trailingIcon={<ArrowRight />}>Кнопка L</Button>
          <Button variant={v} disabled>Недоступна</Button>
          <IconButton variant={v} aria-label="Настройки"><Settings /></IconButton>
        </div>
      ))}
      <div className={row}>
        <Button variant="danger" leadingIcon={<Trash2 />}>Удалить</Button>
      </div>
    </div>
  ),
}

export const ТекстовыеПоля: S = {
  render: () => (
    <div className="grid max-w-md gap-5">
      <Field>
        <FieldLabel>ФИО</FieldLabel>
        <Input placeholder="Иванов Иван Иванович" />
        <FieldDescription>Как в паспорте</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel>Электронная почта</FieldLabel>
        <Input defaultValue="ivanov@" aria-invalid />
        <FieldError match>Проверьте адрес почты</FieldError>
      </Field>
      <Field disabled>
        <FieldLabel>Номер заявки</FieldLabel>
        <Input defaultValue="2026-00125" />
      </Field>
      <Field>
        <FieldLabel>Комментарий</FieldLabel>
        <Textarea placeholder="Опишите вопрос" />
      </Field>
      <div className={row}>
        <Input size="s" placeholder="Размер S" className="w-40" aria-label="Размер S" />
        <Input size="m" placeholder="Размер M" className="w-40" aria-label="Размер M" />
        <Input size="l" placeholder="Размер L" className="w-40" aria-label="Размер L" />
      </div>
    </div>
  ),
}

const services = [
  { value: "passport", label: "Замена паспорта" },
  { value: "inn", label: "Получение ИНН" },
  { value: "snils", label: "Оформление СНИЛС" },
  { value: "tax", label: "Налоговый вычет" },
  { value: "pension", label: "Назначение пенсии" },
]

function ListsDemo() {
    const [d, setD] = useState<Date>()
    return (
      <div className="grid max-w-md gap-5">
        <Field>
          <FieldLabel>Услуга</FieldLabel>
          <Select options={services} placeholder="Выберите услугу" aria-label="Услуга" />
        </Field>
        <Field>
          <FieldLabel>Поиск услуги</FieldLabel>
          <Combobox items={services} aria-label="Поиск услуги" />
        </Field>
        <Field>
          <FieldLabel>Дата приёма</FieldLabel>
          <DatePicker value={d} onChange={setD} />
        </Field>
      </div>
    )
}

export const Списки: S = { render: () => <ListsDemo /> }

export const Календарь: S = { render: () => <Calendar mode="single" className="w-fit rounded-md border border-line" /> }

export const ВыборИПереключатели: S = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-2 text-body-m"><Checkbox defaultChecked /> Согласен с условиями</label>
        <label className="flex items-center gap-2 text-body-m"><Checkbox indeterminate /> Выбраны не все</label>
        <label className="flex items-center gap-2 text-body-m"><Checkbox /> Получать уведомления</label>
        <label className="flex items-center gap-2 text-body-m text-fg-disabled"><Checkbox disabled /> Недоступно</label>
      </div>
      <RadioGroup defaultValue="online" aria-label="Способ получения">
        <label className="flex items-center gap-2 text-body-m"><Radio value="online" /> Онлайн</label>
        <label className="flex items-center gap-2 text-body-m"><Radio value="office" /> В офисе</label>
        <label className="flex items-center gap-2 text-body-m text-fg-disabled"><Radio value="mail" disabled /> Почтой</label>
      </RadioGroup>
      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-2 text-body-m"><Switch defaultChecked /> SMS-уведомления</label>
        <label className="flex items-center gap-2 text-body-m"><Switch /> Email-уведомления</label>
      </div>
    </div>
  ),
}

export const ЗагрузкаФайлов: S = {
  render: () => (
    <div className="grid max-w-xl gap-4">
      <FileUpload onFiles={(f) => console.log(f)} />
      <FileItem name="Паспорт_скан.pdf" status="uploading" progress={64} onRemove={() => {}} />
      <FileItem name="Заявление.docx" status="processing" onRemove={() => {}} />
      <FileItem name="СНИЛС.jpg" size="1,2 МБ" status="done" onRemove={() => {}} />
      <FileItem name="Справка_2НДФЛ.pdf" status="error" error="Файл больше 20 МБ" onRetry={() => {}} onRemove={() => {}} />
      <FileUpload onFiles={() => {}} error="Формат .exe не поддерживается" />
      <FileUpload onFiles={() => {}} disabled />
    </div>
  ),
}

export const Ползунок_и_число: S = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-6">
      <Field><FieldLabel>Сумма вычета</FieldLabel><X.Slider defaultValue={40} /></Field>
      <Field><FieldLabel>Диапазон</FieldLabel><X.Slider defaultValue={[20, 70]} /></Field>
      <Field><FieldLabel>Количество документов</FieldLabel><X.NumberField defaultValue={3} min={0} max={20} /></Field>
    </div>
  ),
}

export const Код_из_SMS: S = {
  render: () => (
    <div className="flex flex-col gap-2">
      <X.Label>Код из SMS</X.Label>
      <X.InputOTP length={6} separatorAfter={3} />
      <p className="text-caption text-fg-secondary">Отправили на +7 900 000-00-00</p>
    </div>
  ),
}

export const Поле_с_дополнениями: S = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-4">
      <X.InputGroup><X.InputGroupAddon><Search /></X.InputGroupAddon><X.InputGroupInput placeholder="Поиск по документам" /><X.Kbd>⌘K</X.Kbd></X.InputGroup>
      <X.InputGroup><X.InputGroupInput placeholder="0" inputMode="decimal" /><X.InputGroupAddon>₽</X.InputGroupAddon></X.InputGroup>
      <X.InputGroup><X.InputGroupAddon>https://</X.InputGroupAddon><X.InputGroupInput placeholder="knap.ru" /><Button size="s" variant="secondary">Проверить</Button></X.InputGroup>
      <X.NativeSelect defaultValue="">
        <option value="" disabled>Выберите регион</option><option>Москва</option><option>Екатеринбург</option>
      </X.NativeSelect>
    </div>
  ),
}

export const Переключатели_и_группы_кнопок: S = {
  render: () => (
    <div className="flex flex-col items-start gap-6">
      <div className="flex gap-2">
        <X.Toggle aria-label="Жирный"><Bold /></X.Toggle>
        <X.Toggle aria-label="Курсив" variant="outline"><Italic /></X.Toggle>
        <X.Toggle defaultPressed>Только мои</X.Toggle>
      </div>
      <X.ToggleGroup defaultValue={["list"]}>
        <X.Toggle value="list" aria-label="Списком"><List /></X.Toggle>
        <X.Toggle value="grid" aria-label="Плиткой"><LayoutGrid /></X.Toggle>
      </X.ToggleGroup>
      <X.ButtonGroup>
        <Button variant="secondary">Скачать</Button>
        <IconButton variant="secondary" aria-label="Другие форматы"><ChevronDown /></IconButton>
      </X.ButtonGroup>
      <X.ButtonGroup>
        <Button variant="secondary" size="s">День</Button><Button variant="secondary" size="s">Неделя</Button><Button variant="secondary" size="s">Месяц</Button>
      </X.ButtonGroup>
    </div>
  ),
}
