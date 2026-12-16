import { definePreview } from "@storybook/react-vite"
import addonDocs from "@storybook/addon-docs"
import addonA11y from "@storybook/addon-a11y"
import { TooltipProvider } from "../src/components/ui/tooltip"
import { ToastProvider } from "../src/components/ui/toast"
import "../src/styles/index.css"

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
    options: { storySort: { order: ["Основы", "Формы", "Данные", "Навигация", "Обратная связь", "Контент"] } },
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <ToastProvider>
          <Story />
        </ToastProvider>
      </TooltipProvider>
    ),
  ],
})
