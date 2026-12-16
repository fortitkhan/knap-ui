// Песочница для локальной разработки: npm run dev. Основная витрина — Storybook.
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./styles/index.css"
import { Button, TooltipProvider, ToastProvider } from "./index"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TooltipProvider>
      <ToastProvider>
        <main className="p-8">
          <Button>Кнопка КНАП</Button>
        </main>
      </ToastProvider>
    </TooltipProvider>
  </StrictMode>,
)
