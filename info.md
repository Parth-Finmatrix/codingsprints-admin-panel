Route protection with admin and user role base using middleware.ts
when admin role and success login then redirect to /admin/dashboard
when user role and success login then redirect to /user/dashboard
when token expire or not have token then redirect to /login routes

```js

// middleware
import { NextRequest, NextResponse } from "next/server";
import { verifyAccessToken } from "@/utils/common/jwt-edge";
import { ROLE_PERMISSIONS, Role } from "@/utils/common/rbac";

const PUBLIC_ROUTES = ["/login", "/register"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (PUBLIC_ROUTES.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  const token = req.cookies.get("accessToken")?.value;

  if (!token) {
    return redirectToLogin(req);
  }

  const payload = await verifyAccessToken(token);

  if (!payload) {
    return redirectToLogin(req);
  }

  const role = payload.role as Role;
  const permissions = ROLE_PERMISSIONS[role];

  if (!permissions) {
    return redirectToLogin(req);
  }

  const isAllowed = permissions.routes.some((route) =>
    pathname.startsWith(route),
  );

  if (!isAllowed) {
    return redirectToHome(req, permissions.home);
  }

  return NextResponse.next();
}

function redirectToLogin(req: NextRequest) {
  const url = req.nextUrl.clone();
  url.pathname = "/login";
  return NextResponse.redirect(url);
}

function redirectToHome(req: NextRequest, home: string) {
  const url = req.nextUrl.clone();
  url.pathname = home;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*", "/portal/:path*"],
};
```

```js
// second logic middleware without jwt verify

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/utils/auth/auth";

const PUBLIC_ROUTES = ["/login", "/register", "/forgot-password"] as const;
const VALID_ROLES = ["admin", "user"] as const;

type Role = (typeof VALID_ROLES)[number];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const path = pathname.toLowerCase();

  let session;
  try {
    session = await auth();
  } catch {
    // 🚨 Auth failure → force re-login
    return redirectToLogin(req);
  }

  /* ───────────────────────────────
     ❌ NOT LOGGED IN
  ─────────────────────────────── */
  if (!session?.user) {
    if (isPublicRoute(path)) {
      return NextResponse.next();
    }
    return redirectToLogin(req);
  }

  const role = session.user.role as Role;

  /* ───────────────────────────────
     🚨 INVALID / TAMPERED ROLE
  ─────────────────────────────── */
  if (!VALID_ROLES.includes(role)) {
    return redirectToLogin(req);
  }

  /* ───────────────────────────────
     🔁 BLOCK PUBLIC ROUTES WHEN LOGGED IN
  ─────────────────────────────── */
  if (isPublicRoute(path)) {
    return redirectByRole(req, role);
  }

  /* ───────────────────────────────
     🔒 ROLE-BASED ROUTE GUARD
  ─────────────────────────────── */
  if (path.startsWith("/admin") && role !== "admin") {
    return redirectByRole(req, role);
  }

  if (path.startsWith("/portal") && role !== "user") {
    return redirectByRole(req, role);
  }

  return NextResponse.next();
}

/* ───────────────────────────────
   Helpers
─────────────────────────────── */
function isPublicRoute(path: string) {
  return PUBLIC_ROUTES.some((route) => path.startsWith(route));
}

function redirectToLogin(req: NextRequest) {
  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.searchParams.set("reason", "auth");
  return NextResponse.redirect(url);
}

function redirectByRole(req: NextRequest, role: Role) {
  const url = req.nextUrl.clone();
  url.pathname = role === "admin" ? "/admin/dashboard" : "/portal/dashboard";
  return NextResponse.redirect(url);
}

/* ───────────────────────────────
   GLOBAL MATCHER
─────────────────────────────── */
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api).*)"],
};

```

```js
//backup middleware

// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/utils/auth/auth";
import { verifyAccessToken } from "./utils/common/jwt";

const PUBLIC_ROUTES = ["/login", "/register", "/forgot-password"] as const;
const VALID_ROLES = ["admin", "user"] as const;

type Role = (typeof VALID_ROLES)[number];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const path = pathname.toLowerCase();

  let session;
  try {
    session = await auth();
  } catch {
    // If NextAuth fails, force login
    return redirectToLogin(req);
  }

  // ✅ Read access token directly from cookie
  const accessToken = req.cookies.get("accessToken")?.value;

  // 🔹 Verify access token if exists
  let payload;
  if (accessToken) {
    payload = verifyAccessToken(accessToken);
  }

  /* ───────────────────────────────
     ❌ NO SESSION AND NO TOKEN
  ─────────────────────────────── */
  if (!session?.user && !payload) {
    if (isPublicRoute(path)) return NextResponse.next();
    return redirectToLogin(req);
  }

  console.log(
    "session and payload =>",
    req.cookies.get("accessToken")?.value,
    req.cookies,
    accessToken,
    payload,
    session,
  );

  // Prefer role from JWT payload, fallback to NextAuth session
  const role: Role = (payload?.role as Role) || (session?.user?.role as Role);

  /* ───────────────────────────────
     🚨 INVALID ROLE
  ─────────────────────────────── */
  if (!VALID_ROLES.includes(role)) {
    return redirectToLogin(req);
  }

  /* ───────────────────────────────
     🔁 BLOCK PUBLIC ROUTES WHEN LOGGED IN
  ─────────────────────────────── */
  if (isPublicRoute(path)) {
    return redirectByRole(req, role);
  }

  /* ───────────────────────────────
     🔒 ROLE-BASED ROUTE GUARD
  ─────────────────────────────── */
  if (path.startsWith("/admin") && role !== "admin") {
    return redirectByRole(req, role);
  }

  if (path.startsWith("/portal") && role !== "user") {
    return redirectByRole(req, role);
  }

  // ✅ Everything okay → allow request
  return NextResponse.next();
}

/* ───────── helpers ───────── */
function isPublicRoute(path: string) {
  return PUBLIC_ROUTES.some((route) => path.startsWith(route));
}

function redirectToLogin(req: NextRequest) {
  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.searchParams.set("reason", "auth");
  return NextResponse.redirect(url);
}

function redirectByRole(req: NextRequest, role: Role) {
  const url = req.nextUrl.clone();
  url.pathname = role === "admin" ? "/admin/dashboard" : "/portal/dashboard";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api).*)"],
};

```

```ts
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
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { parseAsInteger, useQueryState } from "nuqs";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];

  /** REQUIRED for server-side pagination */
  totalItems: number;

  pageSizeOptions?: number[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
  totalItems,
  pageSizeOptions = [10, 20, 30, 40, 50],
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
    state: { pagination: paginationState },
    onPaginationChange: handlePaginationChange,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    manualFiltering: true,
  });

  /* ──────────────────────────────────────────────
     AUTO FIX INVALID PAGE (FILTER / SIZE CHANGE)
  ────────────────────────────────────────────── */
  React.useEffect(() => {
    if (currentPage > pageCount && pageCount > 0) {
      setCurrentPage(pageCount);
    }
  }, [pageCount]);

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
                      <TableHead key={header.id}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>

              <TableBody>
                {table.getRowModel().rows.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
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
        {/* LEFT INFO */}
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

        {/* RIGHT CONTROLS */}
        <div className="flex flex-wrap items-center gap-4">
          {/* PAGE SIZE */}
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

          {/* PAGE INFO */}
          <div className="w-[150px] text-center text-sm font-medium">
            {totalItems > 0
              ? `Page ${paginationState.pageIndex + 1} of ${pageCount}`
              : "No pages"}
          </div>

          {/* NAVIGATION */}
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

```
