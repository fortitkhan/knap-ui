import * as React from "react"
import { CloudUpload, FileText, X, RotateCcw, CircleCheck, CircleAlert } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"
import { Button } from "./button"
import { Progress } from "./progress"
import { Spinner } from "./spinner"

export interface FileUploadProps {
  onFiles: (files: File[]) => void
  accept?: string
  multiple?: boolean
  disabled?: boolean
  /** Текст ошибки (например, неверный формат). */
  error?: string
  hint?: string
  className?: string
}

/** Зона загрузки файлов: перетаскивание или выбор. Доступна с клавиатуры. */
export function FileUpload({ onFiles, accept, multiple = true, disabled, error, hint = "PDF, DOCX, JPG до 20 МБ", className }: FileUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [over, setOver] = React.useState(false)
  const id = React.useId()

  const pick = (list: FileList | null) => list && list.length && onFiles(Array.from(list))

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (!disabled) pick(e.dataTransfer.files) }}
        data-state={disabled ? "disabled" : error ? "error" : over ? "over" : "default"}
        className="group rounded-md bg-tray p-1"
      >
        <div
          className={cn(
            "flex flex-col items-center gap-3 rounded-sm border-[1.5px] border-dashed border-line-subtle bg-surface px-6 py-8 text-center transition-colors",
            "group-data-[state=over]:border-action group-data-[state=over]:bg-brand-subtle",
            "group-data-[state=error]:border-line-danger",
            "group-data-[state=disabled]:bg-disabled group-data-[state=disabled]:text-fg-disabled",
          )}
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-brand-subtle text-icon-brand group-data-[state=disabled]:bg-disabled group-data-[state=disabled]:text-fg-disabled">
            <CloudUpload className="size-6" aria-hidden />
          </span>
          <div className="flex flex-col gap-1">
            <p className="text-body-l font-medium text-fg group-data-[state=disabled]:text-fg-disabled">Перетащите файлы сюда</p>
            <p id={`${id}-hint`} className="text-body-m text-fg-secondary group-data-[state=disabled]:text-fg-disabled">{hint}</p>
          </div>
          <Button
            variant="secondary"
            size="m"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            aria-describedby={`${id}-hint`}
          >
            Выбрать файлы
          </Button>
          <input ref={inputRef} type="file" hidden accept={accept} multiple={multiple} disabled={disabled} onChange={(e) => { pick(e.target.files); e.target.value = "" }} />
        </div>
      </div>
      {error && <p role="alert" className="text-caption text-fg-danger">{error}</p>}
    </div>
  )
}

export type FileItemStatus = "uploading" | "processing" | "done" | "error"

export interface FileItemProps {
  name: string
  size?: string
  status: FileItemStatus
  progress?: number
  error?: string
  onRemove?: () => void
  onRetry?: () => void
}

/** Строка загруженного файла со статусом. */
export function FileItem({ name, size, status, progress = 0, error, onRemove, onRetry }: FileItemProps) {
  const btn = cn("flex size-8 items-center justify-center rounded-full text-icon-secondary cursor-pointer hover:bg-hover", focusRing)
  return (
    <div className={cn("flex min-h-17 items-center gap-3 rounded-md border border-line bg-page py-3 pl-3 pr-2", status === "error" && "border-line-danger")}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-subtle text-icon-brand">
        <FileText className="size-5" aria-hidden />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-body-m font-medium text-fg">{name}</span>
          {status === "done" && <CircleCheck className="size-4 shrink-0 text-fg-success" aria-label="Загружен" />}
          {status === "error" && <CircleAlert className="size-4 shrink-0 text-fg-danger" aria-hidden />}
        </div>
        {status === "uploading" && <Progress value={progress} label={`Загрузка ${progress}%`} />}
        {status === "processing" && (
          <span className="flex items-center gap-2 text-caption text-fg-secondary"><Spinner size={16} label="Обработка" /> Обработка…</span>
        )}
        {status === "done" && size && <span className="text-caption text-fg-tertiary">{size}</span>}
        {status === "error" && <span className="text-caption text-fg-danger">{error ?? "Не удалось загрузить"}</span>}
      </div>
      {status === "error" && onRetry && (
        <button type="button" className={btn} onClick={onRetry} aria-label={`Повторить загрузку ${name}`}><RotateCcw className="size-4" /></button>
      )}
      {onRemove && (
        <button type="button" className={btn} onClick={onRemove} aria-label={`Удалить ${name}`}><X className="size-4" /></button>
      )}
    </div>
  )
}
