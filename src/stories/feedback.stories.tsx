import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Alert, Progress, Spinner, Button, Modal, ModalTrigger, ModalContent, ModalTitle, ModalDescription, ModalFooter, ModalClose,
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
