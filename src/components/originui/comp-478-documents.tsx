"use client";

import { useId, useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  useReactTable,
  type Column,
  type ColumnDef,
  type ColumnFiltersState,
  type PaginationState,
} from "@tanstack/react-table";
import {
  ChevronFirstIcon,
  ChevronLastIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  SearchIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import type { Document } from "@/pages/document/types/Document.type";
import { useTranslation } from "react-i18next";

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData, TValue> {
    filterVariant?: "text" | "range" | "select";
  }
}

// type Item = Document & {
//   id: string;
//   success: Array<"true" | "false">;
// };

// ✅ Columns are stable — no re-creation every render
const columns: ColumnDef<{ id: string; success: "true"[]; username: string; email: string; path: string; }>[] = [
  {
    header: "username",
    accessorKey: "username",
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue("username")}</div>
    ),
  },
  {
    header: "email",
    accessorKey: "email",
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue("email")}</div>
    ),
  },
  {
    header: "success",
    accessorKey: "success",
    enableSorting: false,
    meta: {
      filterVariant: "select",
    },
    cell: ({ row }) => {
      const success = row.getValue("success") as string[];
      return (
        <div className="flex gap-1">
          {success.map((intent) => {
            const styles = {
              false: "bg-indigo-400/20 text-indigo-500",
              true: "bg-emerald-400/20 text-emerald-500",
            }[intent];

            return (
              <div
                key={intent}
                className={cn(
                  "flex size-5 items-center justify-center rounded text-xs font-medium capitalize",
                  styles
                )}
              >
                {intent.charAt(0)}
              </div>
            );
          })}
        </div>
      );
    },
    filterFn: (row, id, value) => {
      const rowValue = row.getValue(id);
      return Array.isArray(rowValue) && rowValue.includes(value);
    },
  },
  {
    header: "path",
    accessorKey: "path",
    enableSorting: false,
    cell: ({ row }) => (
      <a
        className="inline-flex items-center gap-1 hover:underline flex-wrap justify-center"
        href={row.getValue("path")}
        target="_blank"
        rel="noopener noreferrer"
      >
        {row.getValue("path")} <ExternalLinkIcon size={20} aria-hidden="true" />
      </a>
    ),
  },
];

export default function DocumentsTable({ documents }: { documents: Document[] }) {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  });

  // ✅ Memoize items so table rows are not recreated unnecessarily
  const items = useMemo<{ id: string; success: "true"[]; username: string; email: string; path: string; }[]>(
    () =>
      documents.map((doc, i) => ({
        ...doc,
        id: String(i),
        success: ["true"],
      })),
    [documents]
  );

  const table = useReactTable({
    data: items,
    columns,
    state: {
      columnFilters,
      pagination,
    },
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    enableSortingRemoval: false,
  });

  const id = useId();
  const { t } = useTranslation()

  return (
    <div className="space-y-6 w-full px-2">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 px-2">
        <div className="w-44">
          <Filter column={table.getColumn("username")!} />
        </div>
        <div className="w-36">
          <Filter column={table.getColumn("email")!} />
        </div>
        {/* <div className="w-36">
          <Filter column={table.getColumn("success")!} />
        </div> */}
      </div>

      {/* Table */}
      <div className="bg-background overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="bg-muted/50">
                {headerGroup.headers.map((header) => (
                  <TableHead className="!text-center" key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : t(`common.${header.column.columnDef.header}`)
                    }
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow className="!text-center" key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  {t("common.no_results")}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between gap-8">
        {/* Results per page */}
        <div className="flex items-center gap-3">
          <Label htmlFor={id}>{t('common.rows_per_page')}</Label>
          <Select
            value={pagination.pageSize.toString()}
            onValueChange={(value) => table.setPageSize(Number(value))}
          >
            <SelectTrigger id={id} className="w-fit whitespace-nowrap">
              <SelectValue placeholder="Select number of results" />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 25, 50].map((size) => (
                <SelectItem key={size} value={size.toString()}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Page info */}
        <div className="text-sm text-muted-foreground flex grow justify-end">
          <p className="flex gap-2">
            <span className="text-foreground">
              {pagination.pageIndex * pagination.pageSize + 1}-
              {Math.min(
                (pagination.pageIndex + 1) * pagination.pageSize,
                table.getRowCount()
              )}
            </span>{" "}
            {t("common.of")}{" "}
            <span className="text-foreground">{table.getRowCount()}</span>
          </p>
        </div>

        {/* Buttons */}
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <Button
                size="icon"
                variant="outline"
                onClick={() => table.firstPage()}
                disabled={!table.getCanPreviousPage()}
              >
                <ChevronFirstIcon size={16} />
              </Button>
            </PaginationItem>
            <PaginationItem>
              <Button
                size="icon"
                variant="outline"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                <ChevronLeftIcon size={16} />
              </Button>
            </PaginationItem>
            <PaginationItem>
              <Button
                size="icon"
                variant="outline"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                <ChevronRightIcon size={16} />
              </Button>
            </PaginationItem>
            <PaginationItem>
              <Button
                size="icon"
                variant="outline"
                onClick={() => table.lastPage()}
                disabled={!table.getCanNextPage()}
              >
                <ChevronLastIcon size={16} />
              </Button>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

function Filter({ column }: { column: Column<any, unknown> }) {
  const { t } = useTranslation()

  const id = useId();
  const columnFilterValue = column.getFilterValue();
  const { filterVariant } = column.columnDef.meta ?? {};
  const columnHeader =
    typeof column.columnDef.header === "string" ? column.columnDef.header : "";

  const sortedUniqueValues = useMemo(() => {
    if (filterVariant === "range") return [];
    const values = Array.from(column.getFacetedUniqueValues().keys());
    const flattened = values.reduce((acc: string[], curr) => {
      if (Array.isArray(curr)) return [...acc, ...curr];
      return [...acc, curr];
    }, []);
    return Array.from(new Set(flattened)).sort();
  }, [column, filterVariant]);

  if (filterVariant === "select") {
    return (
      <div>
        <Label htmlFor={`${id}-select`}>{t(`common.${columnHeader}`)}</Label>
        <Select
          value={columnFilterValue?.toString() ?? "all"}
          onValueChange={(value) =>
            column.setFilterValue(value === "all" ? undefined : value)
          }
        >
          <SelectTrigger id={`${id}-select`} />
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            {sortedUniqueValues.map((value, index) => (
              <SelectItem key={index} value={String(value)}>
                {String(value)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  }


  return (
    <div>
      <Label htmlFor={`${id}-input`}>{t(`common.${columnHeader}`)}</Label>
      <div className="relative">
        <Input
          id={`${id}-input`}
          className="ps-9"
          value={(columnFilterValue ?? "") as string}
          onChange={(e) => column.setFilterValue(e.target.value)}
          placeholder={t('common.search')}
        />
        <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
          <SearchIcon size={16} />
        </div>
      </div>
    </div>
  );
}
