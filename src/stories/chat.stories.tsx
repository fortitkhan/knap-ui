import type { Meta, StoryObj } from "@storybook/react-vite"
import { Copy, RotateCcw, ThumbsUp, UserCheck } from "lucide-react"
import * as X from "@/components/ui"

const meta: Meta = { title: "Чат" }
export default meta
type S = StoryObj

export const Переписка: S = {
  render: () => (
    <div className="h-[560px] max-w-2xl rounded-lg border border-line">
      <X.MessageScroller className="h-full">
        <X.Marker>Вчера</X.Marker>
        <X.Message from="assistant">
          <X.Avatar name="Анна Петрова" size="m" />
          <X.MessageContent>
            <X.Bubble>Здравствуйте! Пришлите, пожалуйста, справку 2-НДФЛ за 2026 год.</X.Bubble>
            <X.MessageMeta>18:02</X.MessageMeta>
          </X.MessageContent>
        </X.Message>
        <X.Message from="user">
          <X.MessageContent>
            <X.Attachment name="Справка_2НДФЛ.pdf" size="1,2 МБ" />
            <X.Bubble>Вот, держите.</X.Bubble>
            <X.MessageMeta>18:10 · Прочитано</X.MessageMeta>
          </X.MessageContent>
        </X.Message>
        <X.Marker><UserCheck /> Подключился бухгалтер Иван</X.Marker>
        <X.Message from="assistant">
          <X.Avatar name="Иван Смирнов" size="m" />
          <X.MessageContent>
            <X.Bubble>Спасибо, всё на месте. Сумма вычета — 52 000 ₽, подадим декларацию до пятницы.</X.Bubble>
            <X.BubbleActions>
              <X.IconButton variant="ghost" size="s" aria-label="Копировать"><Copy /></X.IconButton>
              <X.IconButton variant="ghost" size="s" aria-label="Полезно"><ThumbsUp /></X.IconButton>
              <X.IconButton variant="ghost" size="s" aria-label="Повторить"><RotateCcw /></X.IconButton>
            </X.BubbleActions>
          </X.MessageContent>
        </X.Message>
        <X.Message from="user">
          <X.MessageContent>
            <X.Attachment name="Паспорт_скан.jpg" status="uploading" />
            <X.Attachment name="Выписка.exe" status="error" onRemove={() => {}} />
          </X.MessageContent>
        </X.Message>
      </X.MessageScroller>
    </div>
  ),
}

export const Ход_работы: S = {
  render: () => (
    <X.Card className="max-w-lg">
      <X.CardTitle>Читаем документ</X.CardTitle>
      <X.Trace>
        <X.TraceStep title="Распознали текст" meta="0,8 с" />
        <X.TraceStep title="Нашли реквизиты" description="ИНН, КПП, период" meta="1,2 с" defaultOpen>
          <X.TraceStep title="ИНН 7701234567" />
          <X.TraceStep title="Период: 2026 год" />
        </X.TraceStep>
        <X.TraceStep title="Сверяем суммы" status="running" meta="3 из 12 строк" />
        <X.TraceStep title="Готовим декларацию" status="pending" />
        <X.TraceStep title="Не удалось прочитать страницу 4" status="error" description="Загрузите скан получше" />
      </X.Trace>
    </X.Card>
  ),
}

export const Вопросы_по_шагам: S = {
  render: () => (
    <X.Card className="max-w-lg">
      <X.Questionnaire
        onSubmit={(a) => console.log(a)}
        questions={[
          { id: "reason", type: "single", title: "За что хотите вычет?", options: [{ value: "med", label: "Лечение" }, { value: "edu", label: "Обучение" }, { value: "flat", label: "Покупка жилья" }] },
          { id: "docs", type: "multiple", title: "Какие документы уже есть?", description: "Можно выбрать несколько", options: [{ value: "2ndfl", label: "Справка 2-НДФЛ" }, { value: "contract", label: "Договор" }, { value: "checks", label: "Чеки" }] },
          { id: "comment", type: "text", title: "Что ещё нам знать?", placeholder: "Необязательно", optional: true },
        ]}
      />
    </X.Card>
  ),
}
