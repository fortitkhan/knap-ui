import { Avatar as BaseAvatar } from "@base-ui/react/avatar"
import { cn } from "../../lib/utils"

const sizes = { s: "size-6 text-caption", m: "size-8 text-caption", l: "size-10 text-body-m" }

/** Аватар: фото или инициалы. */
export function Avatar({
  src,
  name,
  size = "m",
  className,
}: { src?: string; name: string; size?: keyof typeof sizes; className?: string }) {
  const initials = name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase()
  return (
    <BaseAvatar.Root className={cn("inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-subtle font-medium text-fg-brand select-none", sizes[size], className)}>
      {src && <BaseAvatar.Image src={src} alt={name} className="size-full object-cover" />}
      <BaseAvatar.Fallback>{initials}</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  )
}
