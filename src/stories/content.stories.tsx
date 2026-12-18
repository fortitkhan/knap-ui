import type { Meta, StoryObj } from "@storybook/react-vite"
import * as X from "@/components/ui"
import { Bar, BarChart, CartesianGrid, XAxis, Line, LineChart } from "recharts"
import { FileText, ChevronsUpDown } from "lucide-react"
import { Card, CardTitle, CardDescription, CardFooter, Accordion, AccordionItem, Button } from "@/components/ui"

const meta: Meta = { title: "Контент" }
export default meta
type S = StoryObj

export const Карточки: S = {
  render: () => (
    <div className="grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
      {(["outlined", "elevated", "subtle"] as const).map((v) => (
        <Card key={v} variant={v}>
          <CardTitle>Налоговый вычет</CardTitle>
          <CardDescription>Вернём до 13% от расходов на лечение, обучение и жильё.</CardDescription>
          <CardFooter><Button size="s">Подробнее</Button></CardFooter>
        </Card>
      ))}
    </div>
  ),
}

export const Аккордеон: S = {
  render: () => (
    <Accordion className="max-w-2xl">
      <AccordionItem title="Сколько стоит консультация?">Первая консультация бесплатная.</AccordionItem>
      <AccordionItem title="Какие документы нужны?">Паспорт, СНИЛС и ИНН.</AccordionItem>
      <AccordionItem title="Можно ли подать заявление онлайн?">Да, через личный кабинет.</AccordionItem>
    </Accordion>
  ),
}

export const Разделитель_и_прокрутка: S = {
  render: () => (
    <div className="flex gap-8">
      <X.ScrollArea className="h-56 w-64 rounded-md border border-line">
        <div className="p-4">
          <p className="mb-2 text-body-m font-medium">Документы</p>
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i}><p className="py-2 text-body-m">Документ №{i + 1}</p><X.Separator /></div>
          ))}
        </div>
      </X.ScrollArea>
      <div className="flex h-6 items-center gap-3 text-body-m">Профиль<X.Separator orientation="vertical" />Документы<X.Separator orientation="vertical" />Выход</div>
    </div>
  ),
}

export const Раскрывашка_и_пропорции: S = {
  render: () => (
    <div className="flex max-w-md flex-col gap-6">
      <X.Collapsible className="rounded-md border border-line p-3">
        <X.CollapsibleTrigger className="flex w-full items-center justify-between text-body-m font-medium cursor-pointer">
          Ещё 3 документа <ChevronsUpDown className="size-4 text-icon-secondary" />
        </X.CollapsibleTrigger>
        <X.CollapsibleContent>
          <div className="flex flex-col gap-2 pt-3 text-body-m text-fg-secondary"><span>СНИЛС.jpg</span><span>ИНН.pdf</span><span>Справка 2-НДФЛ.pdf</span></div>
        </X.CollapsibleContent>
      </X.Collapsible>
      <X.AspectRatio ratio={16 / 9} className="rounded-lg bg-brand-subtle">
        <div className="flex size-full items-center justify-center text-body-m text-fg-brand">16 : 9</div>
      </X.AspectRatio>
    </div>
  ),
}

export const Растягиваемые_панели: S = {
  render: () => (
    <div className="h-72 max-w-2xl overflow-hidden rounded-lg border border-line">
      <X.ResizablePanelGroup orientation="horizontal">
        <X.ResizablePanel defaultSize="35"><div className="flex h-full items-center justify-center bg-tray text-body-m">Список</div></X.ResizablePanel>
        <X.ResizableHandle withHandle />
        <X.ResizablePanel defaultSize="65"><div className="flex h-full items-center justify-center text-body-m">Карточка документа</div></X.ResizablePanel>
      </X.ResizablePanelGroup>
    </div>
  ),
}

export const Карусель: S = {
  render: () => (
    <X.Carousel className="max-w-md">
      <X.CarouselContent>
        {["Паспорт", "СНИЛС", "ИНН", "2-НДФЛ"].map((t) => (
          <X.CarouselItem key={t}><div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-tray text-h3 font-medium">{t}</div></X.CarouselItem>
        ))}
      </X.CarouselContent>
      <X.CarouselPrevious />
      <X.CarouselNext />
    </X.Carousel>
  ),
}

const chartData = [
  { month: "Июль", docs: 186, questions: 80 }, { month: "Авг", docs: 305, questions: 120 }, { month: "Сен", docs: 237, questions: 95 },
  { month: "Окт", docs: 273, questions: 60 }, { month: "Ноя", docs: 209, questions: 130 }, { month: "Дек", docs: 314, questions: 110 },
]
const chartConfig = { docs: { label: "Документы" }, questions: { label: "Вопросы" } } satisfies X.ChartConfig

export const Графики: S = {
  render: () => (
    <div className="grid max-w-4xl grid-cols-2 gap-6">
      <X.Card><X.CardTitle>Документы и вопросы</X.CardTitle>
        <X.ChartContainer config={chartConfig}>
          <BarChart data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} interval={0} />
            <X.ChartTooltip content={<X.ChartTooltipContent />} />
            <X.ChartLegend content={<X.ChartLegendContent />} />
            <Bar dataKey="docs" fill="var(--color-docs)" radius={4} />
            <Bar dataKey="questions" fill="var(--color-questions)" radius={4} />
          </BarChart>
        </X.ChartContainer>
      </X.Card>
      <X.Card><X.CardTitle>Динамика</X.CardTitle>
        <X.ChartContainer config={chartConfig}>
          <LineChart data={chartData} margin={{ left: 16, right: 16 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} interval={0} />
            <X.ChartTooltip content={<X.ChartTooltipContent />} />
            <Line dataKey="docs" stroke="var(--color-docs)" strokeWidth={2} dot={false} />
            <Line dataKey="questions" stroke="var(--color-questions)" strokeWidth={2} dot={false} />
          </LineChart>
        </X.ChartContainer>
      </X.Card>
    </div>
  ),
}

export const Строки_списка: S = {
  render: () => (
    <X.ItemGroup className="max-w-md">
      <X.Item variant="outline">
        <X.ItemMedia><FileText /></X.ItemMedia>
        <X.ItemContent><X.ItemTitle>Справка 2-НДФЛ</X.ItemTitle><X.ItemDescription>Нужна для вычета за 2026 год</X.ItemDescription></X.ItemContent>
        <X.ItemActions><Button size="s" variant="secondary">Загрузить</Button></X.ItemActions>
      </X.Item>
      <X.Item variant="muted" size="s">
        <X.ItemContent><X.ItemTitle>Двухфакторный вход</X.ItemTitle></X.ItemContent>
        <X.ItemActions><X.Switch defaultChecked aria-label="Двухфакторный вход" /></X.ItemActions>
      </X.Item>
    </X.ItemGroup>
  ),
}

export const Типографика_и_код: S = {
  render: () => (
    <div className="flex max-w-2xl flex-col gap-4">
      <X.H2>Налоговый вычет</X.H2>
      <X.Lead>Вернём до 13 % от расходов на лечение, обучение и жильё.</X.Lead>
      <X.Text>Сумма к возврату: <X.NumberText>52 000 ₽</X.NumberText>. Нажмите <X.Kbd>⌘</X.Kbd> <X.Kbd>K</X.Kbd>, чтобы найти раздел. Ключ в коде: <X.InlineCode>deduction.total</X.InlineCode></X.Text>
      <X.Blockquote>Всё сделали за 3 дня, деньги пришли через месяц.</X.Blockquote>
      <X.CodeBlock title="Установка" code={"npm install @knap/ui\nimport \"@knap/ui/styles/theme.css\""} lineNumbers highlight={[2]} />
      <X.CodeBlock title="Изменения" size="s" diff code={"- rounded-xl\n+ rounded-lg\n  p-6"} />
    </div>
  ),
}
