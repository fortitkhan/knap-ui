import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      shadow: ["focus", "focus-offset", "focus-offset-danger"],
    },
    classGroups: {
      "font-size": [{ text: ["caption", "body-m", "body-l", "h3", "h2", "h1", "display"] }],
      duration: [{ duration: ["instant", "fast", "base", "slow"] }],
    },
  },
})

/** Склеивает классы и убирает конфликты Tailwind. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Общее кольцо фокуса КНАП (стиль focus/ring-offset в Figma): белый зазор 2px + обводка 2px border/focus. */
export const focusRing =
  "outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-line-focus"
