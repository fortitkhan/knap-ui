import type { Meta, StoryObj } from "@storybook/react-vite"
import * as X from "@/components/ui"
import { useEffect, useState } from "react"
import { Search, Archive, MessageCircle, Upload } from "lucide-react"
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

export const Меню_сайта: S = {
  render: () => (
    <X.NavigationMenu>
      <X.NavigationMenuList>
        <X.NavigationMenuItem>
          <X.NavigationMenuTrigger>Услуги</X.NavigationMenuTrigger>
          <X.NavigationMenuContent>
            <div className="grid grid-cols-2 gap-1">
              <X.NavigationMenuLink href="#" title="Налоговый вычет" description="Вернём 13 % за лечение и учёбу" />
              <X.NavigationMenuLink href="#" title="Бухгалтерия для ИП" description="Отчёты и налоги без визита" />
              <X.NavigationMenuLink href="#" title="Декларация 3-НДФЛ" description="Заполним и отправим за вас" />
              <X.NavigationMenuLink href="#" title="Консультация" description="Ответим за 15 минут" />
            </div>
          </X.NavigationMenuContent>
        </X.NavigationMenuItem>
        <X.NavigationMenuItem>
          <X.NavigationMenuTrigger>О компании</X.NavigationMenuTrigger>
          <X.NavigationMenuContent className="w-80">
            <X.NavigationMenuLink href="#" title="Команда" description="Кто ведёт ваши дела" />
            <X.NavigationMenuLink href="#" title="Отзывы" description="Что говорят клиенты" />
          </X.NavigationMenuContent>
        </X.NavigationMenuItem>
        <X.NavigationMenuItem><X.NavigationMenuLink href="#">Контакты</X.NavigationMenuLink></X.NavigationMenuItem>
      </X.NavigationMenuList>
    </X.NavigationMenu>
  ),
}

export const Строка_меню: S = {
  render: () => (
    <X.Menubar>
      <X.Menu><X.MenubarTrigger>Файл</X.MenubarTrigger><X.MenuContent><X.MenuItem>Новый документ</X.MenuItem><X.MenuItem>Открыть…</X.MenuItem><X.MenuSeparator /><X.MenuItem>Печать</X.MenuItem></X.MenuContent></X.Menu>
      <X.Menu><X.MenubarTrigger>Правка</X.MenubarTrigger><X.MenuContent><X.MenuItem>Отменить</X.MenuItem><X.MenuItem>Повторить</X.MenuItem></X.MenuContent></X.Menu>
      <X.Menu><X.MenubarTrigger>Вид</X.MenubarTrigger><X.MenuContent><X.MenuItem>Списком</X.MenuItem><X.MenuItem>Плиткой</X.MenuItem></X.MenuContent></X.Menu>
    </X.Menubar>
  ),
}

const commandGroups: X.CommandGroup[] = [
  { value: "Разделы", items: [
    { value: "home", label: "Главная", icon: <Home /> },
    { value: "docs", label: "Документы", icon: <FileText />, shortcut: "G D" },
    { value: "questions", label: "Вопросы", icon: <MessageCircle /> },
    { value: "archive", label: "Архив", icon: <Archive /> },
  ] },
  { value: "Действия", items: [
    { value: "upload", label: "Загрузить документ", icon: <Upload />, shortcut: "U" },
    { value: "settings", label: "Настройки", icon: <Settings /> },
  ] },
]

export const Командная_палитра: S = {
  render: function Render() {
    const [open, setOpen] = useState(false)
    useEffect(() => {
      const on = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o) } }
      window.addEventListener("keydown", on)
      return () => window.removeEventListener("keydown", on)
    }, [])
    return (
      <div className="flex flex-col items-start gap-6">
        <Button variant="secondary" onClick={() => setOpen(true)}><Search /> Найти… <X.Kbd>⌘K</X.Kbd></Button>
        <X.CommandDialog open={open} onOpenChange={setOpen} groups={commandGroups} />
        <div className="max-w-md rounded-lg bg-tray p-1 shadow-lg"><X.Command groups={commandGroups} className="shadow-sm" /></div>
      </div>
    )
  },
}
