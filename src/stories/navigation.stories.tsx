import type { Meta, StoryObj } from "@storybook/react-vite"
import { Home, FileText, Users, Settings, Bell } from "lucide-react"
import { Tabs, TabsList, Tab, TabsPanel, Breadcrumbs, Stepper, Link, Sidebar, Header, Logo, Badge, Button, IconButton, Avatar } from "@/components/ui"

const meta: Meta = { title: "Навигация" }
export default meta
type S = StoryObj

export const Вкладки: S = {
  render: () => (
    <Tabs defaultValue="all">
      <TabsList>
        <Tab value="all">Все</Tab><Tab value="active">Активные</Tab><Tab value="archive">Архив</Tab><Tab value="off" disabled>Недоступно</Tab>
      </TabsList>
      <TabsPanel value="all">Все заявки</TabsPanel>
      <TabsPanel value="active">Активные заявки</TabsPanel>
      <TabsPanel value="archive">Архив</TabsPanel>
    </Tabs>
  ),
}

export const Вкладки_сегменты: S = {
  render: () => (
    <Tabs defaultValue="work">
      <TabsList variant="segmented">
        <Tab value="work">В работе</Tab><Tab value="done">Готово</Tab><Tab value="questions">Вопросы</Tab>
      </TabsList>
    </Tabs>
  ),
}

export const Крошки_шаги_ссылки: S = {
  render: () => (
    <div className="flex flex-col gap-8">
      <Breadcrumbs items={[{ label: "Главная", href: "#" }, { label: "Услуги", href: "#" }, { label: "Налоговый вычет" }]} />
      <Stepper steps={["Данные", "Документы", "Проверка", "Готово"]} current={1} />
      <p className="text-body-m">Подробнее в <Link href="#">правилах сервиса</Link> или на <Link href="https://goknap.com" external>сайте КНАП</Link>.</p>
    </div>
  ),
}

export const Шапка: S = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="flex flex-col gap-6">
      <Header variant="site" nav={<><a href="#">Услуги</a><a href="#">О нас</a><a href="#">Контакты</a></>} actions={<Button size="l">Записаться</Button>} />
      <Header actions={<><IconButton variant="ghost" aria-label="Уведомления"><Bell /></IconButton><Avatar name="Анна Петрова" /></>} />
    </div>
  ),
}

export const БоковоеМеню: S = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="h-[480px]">
      <Sidebar
        header={<Logo />}
        activeHref="/docs"
        items={[
          { label: "Главная", href: "/", icon: <Home /> },
          { label: "Документы", href: "/docs", icon: <FileText />, badge: <Badge tone="brand" size="s">12</Badge> },
          { label: "Клиенты", href: "/clients", icon: <Users /> },
          { label: "Настройки", href: "/settings", icon: <Settings /> },
        ]}
      />
    </div>
  ),
}
