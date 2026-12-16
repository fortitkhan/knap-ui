import type { Meta, StoryObj } from "@storybook/react-vite"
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
