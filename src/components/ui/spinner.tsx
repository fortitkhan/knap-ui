import { LoaderCircle } from "lucide-react"
import { cn } from "../../lib/utils"

/** Индикатор загрузки. Передайте label для скринридера. */
export function Spinner({ className, label = "Загрузка", size = 20 }: { className?: string; label?: string; size?: number }) {
  return (
    <span role="status" className={cn("inline-flex text-icon-brand", className)}>
      <LoaderCircle className="animate-spin" style={{ width: size, height: size }} aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  )
}
