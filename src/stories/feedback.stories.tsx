import type { Meta, StoryObj } from "@storybook/react-vite"
import * as X from "@/components/ui"
import { Copy, Download, Pencil, Trash2 } from "lucide-react"
import {
  Alert, Progress, Spinner, PageLoader, Button, Modal, ModalTrigger, ModalContent, ModalTitle, ModalDescription, ModalFooter, ModalClose,
  Drawer, DrawerTrigger, DrawerContent, DrawerTitle, DrawerDescription, Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription,
  useToast, Field, FieldLabel, Input,
} from "@/components/ui"

const meta: Meta = { title: "Обратная связь" }
export default meta
type S = StoryObj

export const Сообщения: S = {
  render: () => (
    <div className="grid max-w-xl gap-3">
      <Alert tone="info" title="Приём по записи">Запишитесь заранее, чтобы не ждать в очереди.</Alert>
      <Alert tone="success" title="Заявление отправлено">Мы пришлём ответ на почту в течение 3 дней.</Alert>
      <Alert tone="warning" title="Проверьте данные">Срок действия паспорта истекает через месяц.</Alert>
      <Alert tone="danger" title="Не удалось отправить" action={<Button size="s" variant="secondary">Повторить</Button>}>Проверьте подключение к интернету.</Alert>
    </div>
  ),
}

function ToastDemo() {
    const toast = useToast()
    return (
      <div className="flex gap-2">
        <Button onClick={() => toast.add({ title: "Документ сохранён", type: "success" })}>Успех</Button>
        <Button variant="secondary" onClick={() => toast.add({ title: "Новое сообщение", description: "Оператор ответил на вопрос" })}>Информация</Button>
        <Button variant="danger" onClick={() => toast.add({ title: "Ошибка загрузки", type: "danger" })}>Ошибка</Button>
      </div>
    )
}

export const Уведомления: S = { render: () => <ToastDemo /> }

export const Прогресс: S = {
  render: () => (
    <div className="grid max-w-md gap-4">
      <Progress value={40} label="Загрузка документов" showValue />
      <Progress value={100} tone="success" label="Готово" />
      <Progress value={null} label="Обработка" />
      <Spinner />
    </div>
  ),
}

export const ЗагрузкаСтраницы: S = {
  name: "Загрузка страницы",
  render: () => (
    <div className="grid gap-4">
      <PageLoader />
      <PageLoader size="m" label="Загрузка раздела" />
    </div>
  ),
}

export const Окна: S = {
  render: () => (
    <div className="flex gap-2">
      <Modal>
        <ModalTrigger render={<Button />}>Модальное окно</ModalTrigger>
        <ModalContent>
          <ModalTitle>Удалить документ?</ModalTitle>
          <ModalDescription>Документ «Договор аренды» будет удалён без возможности восстановления.</ModalDescription>
          <ModalFooter>
            <ModalClose render={<Button variant="secondary" />}>Отмена</ModalClose>
            <Button variant="danger">Удалить</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
      <Drawer>
        <DrawerTrigger render={<Button variant="secondary" />}>Боковая панель</DrawerTrigger>
        <DrawerContent>
          <DrawerTitle>Фильтры</DrawerTitle>
          <DrawerDescription>Уточните параметры поиска.</DrawerDescription>
          <Field><FieldLabel>Заявитель</FieldLabel><Input /></Field>
          <Button className="mt-auto">Применить</Button>
        </DrawerContent>
      </Drawer>
      <Popover>
        <PopoverTrigger render={<Button variant="ghost" />}>Поповер</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Что такое КНАП?</PopoverTitle>
          <PopoverDescription>Короткое пояснение рядом с элементом.</PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  ),
}

export const Подтверждение: S = {
  render: () => (
    <X.AlertDialog>
      <X.AlertDialogTrigger render={<Button variant="danger" />}>Удалить документ</X.AlertDialogTrigger>
      <X.AlertDialogContent>
        <X.AlertDialogTitle>Удалить «Договор аренды»?</X.AlertDialogTitle>
        <X.AlertDialogDescription>Документ нельзя будет восстановить.</X.AlertDialogDescription>
        <X.AlertDialogFooter>
          <X.AlertDialogClose render={<Button variant="secondary" />}>Отмена</X.AlertDialogClose>
          <X.AlertDialogClose render={<Button variant="danger" />}>Удалить</X.AlertDialogClose>
        </X.AlertDialogFooter>
      </X.AlertDialogContent>
    </X.AlertDialog>
  ),
}

export const Панели_со_всех_сторон: S = {
  render: () => (
    <div className="flex gap-2">
      {(["left", "right", "top", "bottom"] as const).map((side) => (
        <X.Sheet key={side}>
          <X.SheetTrigger render={<Button variant="secondary" />}>{{ left: "Слева", right: "Справа", top: "Сверху", bottom: "Снизу" }[side]}</X.SheetTrigger>
          <X.SheetContent side={side}>
            <X.SheetTitle>Фильтры</X.SheetTitle>
            <X.SheetDescription>Панель выезжает с выбранной стороны.</X.SheetDescription>
          </X.SheetContent>
        </X.Sheet>
      ))}
    </div>
  ),
}

export const Карточка_при_наведении: S = {
  render: () => (
    <p className="text-body-m">
      Документ проверил{" "}
      <X.HoverCard>
        <X.HoverCardTrigger href="#" className="font-medium text-fg-brand underline underline-offset-4">Иван Смирнов</X.HoverCardTrigger>
        <X.HoverCardContent>
          <div className="flex items-center gap-3">
            <X.Avatar name="Иван Смирнов" size="l" />
            <div className="flex flex-col"><span className="text-body-m font-medium">Иван Смирнов</span><span className="text-caption text-fg-secondary">Бухгалтер · онлайн</span></div>
          </div>
          <p className="text-body-m text-fg-secondary">Проверил 1 204 документа за месяц.</p>
        </X.HoverCardContent>
      </X.HoverCard>
    </p>
  ),
}

export const Меню_по_правому_клику: S = {
  render: () => (
    <X.ContextMenu>
      <X.ContextMenuTrigger className="flex h-40 w-80 items-center justify-center rounded-md border-[1.5px] border-dashed border-line-subtle text-body-m text-fg-secondary">
        Кликните правой кнопкой
      </X.ContextMenuTrigger>
      <X.ContextMenuContent>
        <X.ContextMenuItem icon={<Copy />} shortcut="⌘C">Копировать</X.ContextMenuItem>
        <X.ContextMenuItem icon={<Download />}>Скачать</X.ContextMenuItem>
        <X.ContextMenuItem icon={<Pencil />} shortcut="F2">Переименовать</X.ContextMenuItem>
        <X.ContextMenuSeparator />
        <X.ContextMenuItem icon={<Trash2 />} danger>Удалить</X.ContextMenuItem>
      </X.ContextMenuContent>
    </X.ContextMenu>
  ),
}
