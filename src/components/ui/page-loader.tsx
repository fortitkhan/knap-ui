import { cn } from "../../lib/utils"
import { Logo } from "./logo"

const sizes = { m: "h-6 w-[102px]", l: "h-8 w-[136px]" }

/**
 * Загрузка целой страницы: цвет проходит по логотипу слева направо.
 * `l` для открытия сервиса, `m` для раздела рядом с меню. В кнопках, строках и карточках используйте Spinner.
 * Появляется через 300 мс, чтобы быстрые страницы открывались без мигания.
 */
export function PageLoader({ className, label = "Загрузка", size = "l" }: { className?: string; label?: string; size?: "m" | "l" }) {
  return (
    <div role="status" className={cn("grid h-full min-h-60 w-full place-items-center", className)}>
      <span className="knap-page-loader relative block" aria-hidden>
        <Logo className={cn("block opacity-20", sizes[size])} />
        <Logo className={cn("knap-page-loader-scan absolute inset-0", sizes[size])} />
      </span>
      <span className="sr-only">{label}</span>
    </div>
  )
}
