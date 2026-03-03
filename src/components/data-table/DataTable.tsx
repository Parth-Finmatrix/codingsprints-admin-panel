"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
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
import {
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from "@radix-ui/react-icons";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  PaginationState,
  useReactTable,
} from "@tanstack/react-table";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { parseAsInteger, useQueryState } from "nuqs";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];

  /** REQUIRED for server-side pagination */
  totalItems: number;

  pageSizeOptions?: number[];

  /** 🔽 SERVER-SIDE SORTING */
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  onSort?: (field: string) => void;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  totalItems,
  pageSizeOptions = [10, 20, 30, 40, 50],
  sortBy,
  sortOrder,
  onSort,
}: DataTableProps<TData, TValue>) {
  /* ──────────────────────────────────────────────
     URL SYNC PAGINATION
  ────────────────────────────────────────────── */
  const [currentPage, setCurrentPage] = useQueryState(
    "page",
    parseAsInteger.withOptions({ shallow: false }).withDefault(1),
  );

  const [pageSize, setPageSize] = useQueryState(
    "limit",
    parseAsInteger
      .withOptions({ shallow: false, history: "push" })
      .withDefault(pageSizeOptions[0]),
  );

  const paginationState: PaginationState = {
    pageIndex: currentPage - 1,
    pageSize,
  };

  const pageCount = Math.max(1, Math.ceil(totalItems / pageSize));

  /* ──────────────────────────────────────────────
     HANDLE PAGINATION
  ────────────────────────────────────────────── */
  const handlePaginationChange = (
    updater: PaginationState | ((old: PaginationState) => PaginationState),
  ) => {
    const next =
      typeof updater === "function" ? updater(paginationState) : updater;

    setCurrentPage(next.pageIndex + 1);
    setPageSize(next.pageSize);
  };

  /* ──────────────────────────────────────────────
     TABLE INSTANCE
  ────────────────────────────────────────────── */
  const table = useReactTable({
    data,
    columns,
    pageCount,
    state: {
      pagination: paginationState,
    },
    onPaginationChange: handlePaginationChange,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true, // ✅ server-side sorting
  });

  /* ──────────────────────────────────────────────
     AUTO FIX INVALID PAGE
  ────────────────────────────────────────────── */
  React.useEffect(() => {
    if (currentPage > pageCount && pageCount > 0) {
      setCurrentPage(pageCount);
    }
  }, [pageCount]);

  /* ──────────────────────────────────────────────
     SORT ICON
  ────────────────────────────────────────────── */
  const SortIcon = ({ field }: { field: string }) => {
    if (!sortBy || sortBy !== field) return null;

    return sortOrder === "asc" ? (
      <ArrowUp className="h-4 w-4" />
    ) : (
      <ArrowDown className="h-4 w-4" />
    );
  };

  return (
    <div className="flex flex-1 flex-col space-y-4">
      {/* ───────────────── TABLE ───────────────── */}
      <div className="relative flex flex-1">
        <div className="w-full overflow-auto rounded-md border">
          <ScrollArea className="flex-1">
            <Table className="relative w-full">
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead
                        key={header.id}
                        className={`border-r text-center ${
                          onSort && header.column.getCanSort()
                            ? "cursor-pointer select-none"
                            : ""
                        }`}
                        onClick={() => {
                          if (!onSort || !header.column.getCanSort()) return;
                          onSort(header.column.id);
                        }}
                      >
                        <div className="flex items-center justify-center gap-1">
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext(),
                              )}
                          {onSort && header.column.getCanSort() && (
                            <SortIcon field={header.column.id} />
                          )}
                        </div>
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>

              <TableBody>
                {table.getRowModel().rows.length ? (
                  table.getRowModel().rows.map((row, rowIndex) => (
                    <TableRow
                      key={row.id}
                      className={
                        rowIndex % 2 === 0
                          ? "bg-gray-50 dark:bg-gray-800 *:border-border [&>:not(:last-child)]:border-r text-center"
                          : "bg-white dark:bg-gray-900 *:border-border [&>:not(:last-child)]:border-r text-center"
                      }
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} className="border-b px-4 py-2">
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center text-muted-foreground"
                    >
                      No results
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      </div>

      {/* ───────────────── PAGINATION ───────────────── */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pb-6">
        <div className="text-sm text-muted-foreground">
          {totalItems > 0 ? (
            <>
              Showing {paginationState.pageIndex * paginationState.pageSize + 1}{" "}
              to{" "}
              {Math.min(
                (paginationState.pageIndex + 1) * paginationState.pageSize,
                totalItems,
              )}{" "}
              of {totalItems} entries
            </>
          ) : (
            "No entries found"
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm whitespace-nowrap">Rows per page</span>
            <Select
              value={`${paginationState.pageSize}`}
              onValueChange={(value) => {
                table.setPageIndex(0);
                table.setPageSize(Number(value));
              }}
            >
              <SelectTrigger className="h-8 w-[70px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent side="top">
                {pageSizeOptions.map((size) => (
                  <SelectItem key={size} value={`${size}`}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-[150px] text-center text-sm font-medium">
            {totalItems > 0
              ? `Page ${paginationState.pageIndex + 1} of ${pageCount}`
              : "No pages"}
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              <DoubleArrowLeftIcon className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <ChevronRightIcon className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              <DoubleArrowRightIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
