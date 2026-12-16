import * as React from "react"
import { CloudUpload, FileText, X, RotateCcw, CircleCheck, CircleAlert } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"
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
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (!disabled) pick(e.dataTransfer.files) }}
        data-state={disabled ? "disabled" : error ? "error" : over ? "over" : "default"}
        className={cn(
          "flex flex-col items-center gap-3 rounded-lg border-2 border-dashed border-line-strong bg-subtle px-6 py-8 text-center transition-colors",
          "data-[state=over]:border-action data-[state=over]:bg-brand-subtle",
          "data-[state=error]:border-line-danger data-[state=error]:bg-danger-subtle",
          "data-[state=disabled]:bg-disabled data-[state=disabled]:text-fg-disabled",
        )}
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-page text-icon-brand shadow-sm">
          <CloudUpload className="size-6" aria-hidden />
        </span>
        <div className="flex flex-col gap-1">
          <p className="text-body-l font-medium text-fg">
            Перетащите файлы сюда или{" "}
            <button
              type="button"
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
              aria-describedby={`${id}-hint`}
              className={cn("rounded-xs text-fg-brand underline underline-offset-4 cursor-pointer disabled:cursor-not-allowed disabled:text-fg-disabled", focusRing)}
            >
              выберите на компьютере
            </button>
          </p>
          <p id={`${id}-hint`} className="text-caption text-fg-tertiary">{hint}</p>
        </div>
        <input ref={inputRef} type="file" hidden accept={accept} multiple={multiple} disabled={disabled} onChange={(e) => { pick(e.target.files); e.target.value = "" }} />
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
  const btn = cn("flex size-8 items-center justify-center rounded-sm text-icon-secondary cursor-pointer hover:bg-action-secondary", focusRing)
  return (
    <div className={cn("flex items-center gap-3 rounded-md border border-line bg-page p-3", status === "error" && "border-line-danger")}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-brand-subtle text-icon-brand">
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
          <span className="flex items-center gap-1.5 text-caption text-fg-secondary"><Spinner size={14} label="Обработка" /> Обработка…</span>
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
