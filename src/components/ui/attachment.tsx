import * as React from "react"
import { FileText, X, CircleAlert } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"
import { Spinner } from "./spinner"

export interface AttachmentProps extends Omit<React.ComponentProps<"div">, "children"> {
  name: string
  size?: string
  /** Превью картинки: тогда показывается миниатюра. */
  src?: string
  status?: "uploading" | "done" | "error"
  onRemove?: () => void
}

/** Вложение в сообщении или поле ввода: файл или картинка, с состоянием загрузки. */
export function Attachment({ name, size, src, status = "done", onRemove, className, ...props }: AttachmentProps) {
  return (
    <div
      data-status={status}
      className={cn(
        "relative flex w-60 items-center gap-3 rounded-md border border-line bg-page p-2 pr-3",
        status === "error" && "border-line-danger",
        className,
      )}
      {...props}
    >
      <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-brand-subtle text-icon-brand">
        {src ? <img src={src} alt="" className="size-full object-cover" /> : <FileText className="size-5" aria-hidden />}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-body-m font-medium text-fg">{name}</span>
        <span className={cn("flex items-center gap-1 text-caption", status === "error" ? "text-fg-danger" : "text-fg-tertiary")}>
          {status === "uploading" && <><Spinner size={12} label="Загрузка" /> Загрузка…</>}
          {status === "error" && <><CircleAlert className="size-3" aria-hidden /> Не загрузилось</>}
          {status === "done" && size}
        </span>
      </span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Убрать ${name}`}
          className={cn("absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-fg text-fg-inverse cursor-pointer", focusRing)}
        >
          <X className="size-3" />
        </button>
      )}
    </div>
  )
}
