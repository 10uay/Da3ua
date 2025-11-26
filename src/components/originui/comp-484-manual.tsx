import { useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import type {
  ColumnDef,
  PaginationState,
  SortingState
} from "@tanstack/react-table"
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
} from "lucide-react"
import { usePagination } from "@/hooks/use-pagination"
import { cn } from "@/lib/utils"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "@/components/ui/pagination"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "../ui/input"
import { Button } from "@/components/ui/button";
import type { Recipient } from "@/pages/certificate/types/recipient.type"
import type { Certificate } from "@/pages/certificate/types/certificate.type"
import { useTranslation } from "react-i18next"

type Item = {
  id: string
  username: string
  email: string
  text1?: string
  text2?: string
  text3?: string
  text4?: string
  text5?: string
}

const baseColumns: ColumnDef<Item>[] = [
  {
    header: "username",
    accessorKey: "username",
    cell: ({ row }) => <div className="font-medium">{row.getValue("username")}</div>,
    size: 180,
  },
  {
    header: "email",
    accessorKey: "email",
    size: 200,
  },
];

type RecipientsTableProps = {
  certificate: Certificate;
  // recipients: Recipient[];
  setRecipients: React.Dispatch<React.SetStateAction<Recipient[]>>;
  setSingleRecipient: React.Dispatch<React.SetStateAction<Recipient>>;
}

export default function RecipientsManualTable({ certificate,  setRecipients, setSingleRecipient }: RecipientsTableProps) {
  const { t } = useTranslation()

  // Dynamically add text columns only if certificate.texts has content
  const textColumns: ColumnDef<Item>[] = certificate.texts
    ?.map((text, index) => {
      if (!text.content) return null; // skip empty texts

      const key = `text${index + 1}` as keyof Item;
      return {
        header: `text ${index + 1}`,
        accessorKey: key,
        cell: ({ row }: { row: any }) => (
          <div>
            <span className="text-md leading-none">{row.original[key]}</span>{" "}
            {/* {row.getValue(key)} */}
          </div>
        ),
        size: 180,
      };
    })
    .filter(Boolean) as ColumnDef<Item>[]; // remove nulls

  // Final columns array
  const columns: ColumnDef<Item>[] = [...baseColumns, ...textColumns];

  const pageSize = 5

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: pageSize,
  })

  const [sorting, setSorting] = useState<SortingState>([
    {
      id: "username",
      desc: false,
    },
  ])

  const [data, setData] = useState<Item[]>([])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    enableSortingRemoval: false,
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      sorting,
      pagination,
    },
  })

  const { pages, showLeftEllipsis, showRightEllipsis } = usePagination({
    currentPage: table.getState().pagination.pageIndex + 1,
    totalPages: table.getPageCount(),
    paginationItemsToDisplay: 5,
  })

  // console.log(recipients)

  const handleAddRecipient = async () => {
    const newRecipient: Item = {
      id: String(data.length),
      username: "",
      email: "",
      text1: "",
      text2: "",
      text3: "",
      text4: "",
      text5: "",
    }

    setData((data) => data.concat(newRecipient))
  }

  const handleChangeRecipientDetails = (
    e: React.ChangeEvent<HTMLInputElement>,
    rowId: string,
    key: keyof Recipient
  ) => {
    const value = e.target.value;

    setData((prev) => {
      const updated = prev.map((recipient, index) =>
        String(index) === rowId
          ? { ...recipient, [key]: value }
          : recipient
      );

      // Now sync recipients without id
      setRecipients(updated.map(({ id, ...rest }) => rest as Recipient));
      // Update singleRecipient to the edited row
      const editedRecipient = updated.find((_, index) => String(index) === rowId);
      if (editedRecipient) {
        const { id, ...rest } = editedRecipient;
        setSingleRecipient(rest as Recipient);
      }
      return updated;
    });
  };

  return (
    <div className="space-y-4">
      <div className="bg-background rounded-md border ">
        <Table className="table-fixed overflow-scroll">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      key={header.id}
                      style={{ width: `${header.getSize()}px` }}
                      className="h-11"
                    >
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <div
                          className={cn(
                            header.column.getCanSort() &&
                            "flex h-full cursor-pointer items-center justify-between gap-2 select-none"
                          )}
                          onClick={header.column.getToggleSortingHandler()}
                          onKeyDown={(e) => {
                            // Enhanced keyboard handling for sorting
                            if (
                              header.column.getCanSort() &&
                              (e.key === "Enter" || e.key === " ")
                            ) {
                              e.preventDefault()
                              header.column.getToggleSortingHandler()?.(e)
                            }
                          }}
                          tabIndex={header.column.getCanSort() ? 0 : undefined}
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          {{
                            asc: (
                              <ChevronUpIcon
                                className="shrink-0 opacity-60"
                                size={16}
                                aria-hidden="true"
                              />
                            ),
                            desc: (
                              <ChevronDownIcon
                                className="shrink-0 opacity-60"
                                size={16}
                                aria-hidden="true"
                              />
                            ),
                          }[header.column.getIsSorted() as string] ?? null}
                        </div>
                      ) : (
                        flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )
                      )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      <Input
                        id={cell.id}
                        type="text"
                        // value={cell.getValue() as string} 
                        className="placeholder:text-gray-800 dark:placeholder:text-gray-400"
                        onChange={(e) =>
                          handleChangeRecipientDetails(
                            e,
                            row.id,
                            cell.column.id as keyof Recipient
                          )
                        }
                      />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  {t(`common.no_results_found`)}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between gap-3 max-sm:flex-col">
        {/* Page number information */}
        <p
          className="text-muted-foreground flex-1 text-sm whitespace-nowrap"
          aria-live="polite"
        >
          {t(`common.page`)}{" "}
          <span className="text-foreground">
            {table.getState().pagination.pageIndex + 1}
          </span>{" "}
          {t(`common.of`)} <span className="text-foreground">{table.getPageCount()}</span>
        </p>

        {/* Pagination buttons */}
        <div className="grow">
          <Pagination>
            <PaginationContent>
              {/* Previous page button */}
              <PaginationItem>
                <Button
                  size="icon"
                  variant="outline"
                  className="disabled:pointer-events-none disabled:opacity-50"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  aria-label="Go to previous page"
                >
                  <ChevronLeftIcon size={16} aria-hidden="true" />
                </Button>
              </PaginationItem>

              {/* Left ellipsis (...) */}
              {showLeftEllipsis && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              {/* Page number buttons */}
              {pages.map((page) => {
                const isActive =
                  page === table.getState().pagination.pageIndex + 1
                return (
                  <PaginationItem key={page}>
                    <Button
                      size="icon"
                      variant={`${isActive ? "outline" : "ghost"}`}
                      onClick={() => table.setPageIndex(page - 1)}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {page}
                    </Button>
                  </PaginationItem>
                )
              })}

              {/* Right ellipsis (...) */}
              {showRightEllipsis && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              {/* Next page button */}
              <PaginationItem>
                <Button
                  size="icon"
                  variant="outline"
                  className="disabled:pointer-events-none disabled:opacity-50"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  aria-label="Go to next page"
                >
                  <ChevronRightIcon size={16} aria-hidden="true" />
                </Button>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>

        {/* Results per page */}
        <div className="flex flex-1 justify-end">
          <Select
            value={table.getState().pagination.pageSize.toString()}
            onValueChange={(value) => {
              table.setPageSize(Number(value))
            }}
            aria-label="Results per page"
          >
            <SelectTrigger
              id="results-per-page"
              className="w-fit whitespace-nowrap"
            >
              <SelectValue placeholder="Select number of results" />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 25, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={pageSize.toString()}>
                  {pageSize} / {t(`common.page`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="max-w-[300px] mx-auto flex flex-col items-center justify-center gap-1  mt-10">
        <Button
          className="capitalize cursor-pointer text-md"
          onClick={handleAddRecipient}
        >
          {t(`common.add_recipient`)}
        </Button>
      </div>
    </div >
  )
}
