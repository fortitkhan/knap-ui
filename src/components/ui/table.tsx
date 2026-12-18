import * as React from "react"
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
  type RowSelectionState,
} from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"
import { cn, focusRing } from "../../lib/utils"
import { Checkbox } from "./checkbox"

/* Примитивы таблицы */
export function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div className="w-full overflow-x-auto rounded-md border border-line bg-surface">
      <table className={cn("w-full border-collapse text-body-m", className)} {...props} />
    </div>
  )
}
export const TableHeader = (p: React.ComponentProps<"thead">) => <thead {...p} className={cn("bg-tray", p.className)} />
export const TableBody = (p: React.ComponentProps<"tbody">) => <tbody {...p} />
export const TableRow = (p: React.ComponentProps<"tr">) => (
  <tr {...p} className={cn("border-b border-line last:border-b-0 hover:bg-hover data-[state=selected]:bg-brand-subtle", p.className)} />
)
export const TableHead = (p: React.ComponentProps<"th">) => (
  <th {...p} className={cn("h-10 px-3 text-left text-caption font-medium text-fg-secondary whitespace-nowrap aria-[sort]:text-fg", p.className)} />
)
export const TableCell = (p: React.ComponentProps<"td">) => <td {...p} className={cn("h-13 px-3 text-fg", p.className)} />

export interface DataTableProps<T> {
  columns: ColumnDef<T, any>[]
  data: T[]
  /** Показывать чекбоксы выбора строк. */
  selectable?: boolean
  onSelectionChange?: (rows: T[]) => void
  empty?: React.ReactNode
  caption?: string
}

/** Таблица данных на TanStack Table: сортировка и выбор строк. */
export function DataTable<T>({ columns, data, selectable, onSelectionChange, empty, caption }: DataTableProps<T>) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})

  const cols = React.useMemo<ColumnDef<T, any>[]>(() => {
    if (!selectable) return columns
    return [
      {
        id: "__select",
        enableSorting: false,
        header: ({ table }) => (
          <Checkbox
            aria-label="Выбрать все строки"
            checked={table.getIsAllRowsSelected()}
            indeterminate={table.getIsSomeRowsSelected()}
            onCheckedChange={(v) => table.toggleAllRowsSelected(!!v)}
          />
        ),
        cell: ({ row }) => (
          <Checkbox aria-label="Выбрать строку" checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(!!v)} />
        ),
      },
      ...columns,
    ]
  }, [columns, selectable])

  const table = useReactTable({
    data,
    columns: cols,
    state: { sorting, rowSelection },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  React.useEffect(() => {
    onSelectionChange?.(table.getSelectedRowModel().rows.map((r) => r.original))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowSelection])

  return (
    <Table>
      {caption && <caption className="sr-only">{caption}</caption>}
      <TableHeader>
        {table.getHeaderGroups().map((hg) => (
          <tr key={hg.id} className="border-b border-line">
            {hg.headers.map((h) => {
              const sort = h.column.getIsSorted()
              const canSort = h.column.getCanSort()
              return (
                <TableHead key={h.id} aria-sort={sort === "asc" ? "ascending" : sort === "desc" ? "descending" : undefined} className={h.column.id === "__select" ? "w-12" : undefined}>
                  {canSort ? (
                    <button type="button" onClick={h.column.getToggleSortingHandler()} className={cn("inline-flex items-center gap-1 rounded-sm cursor-pointer hover:text-fg", focusRing)}>
                      {flexRender(h.column.columnDef.header, h.getContext())}
                      {sort === "asc" ? <ArrowUp className="size-3.5" /> : sort === "desc" ? <ArrowDown className="size-3.5" /> : <ArrowUpDown className="size-3.5 opacity-50" />}
                    </button>
                  ) : (
                    flexRender(h.column.columnDef.header, h.getContext())
                  )}
                </TableHead>
              )
            })}
          </tr>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows.length === 0 ? (
          <tr>
            <td colSpan={cols.length}>{empty ?? <p className="py-10 text-center text-fg-secondary">Нет данных</p>}</td>
          </tr>
        ) : (
          table.getRowModel().rows.map((row) => (
            <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
