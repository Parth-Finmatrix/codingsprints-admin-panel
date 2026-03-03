"use client";

import { DataTable } from "@/components/data-table/DataTable";
import { DataTableFilters } from "@/components/data-table/DataTableFilters";
import { UserRow } from "@/utils/types/data-table-type";
import React, { useEffect, useState } from "react";
import { userColumns } from "./data-table/columns";
import { Role, SKELETON } from "@/utils/constant/common-constant";
import { TableSkeleton } from "@/components/common/TableSkeleton";
import {
  useFetchCompanyList,
  useFetchCompanyListWithoutPagination,
} from "@/utils/services/Frontend/business.service";
import { toast } from "react-toastify";
import {
  BusinessCompanyTypes,
  BusinessFilterTypes,
} from "@/utils/types/user-management.types";
import { UserSessionTypes } from "@/utils/types/auth";
import { format } from "date-fns";
import { parseAsInteger, useQueryState } from "nuqs";
import { Spinner } from "@/components/ui/spinner";
import { useSession } from "next-auth/react";

const UserManagementTable = () => {
  const { data: session } = useSession();
  const isAdmin = session?.user?.roles === Role.ADMIN ? true : false;
  // const today = format(new Date(), "yyyy-MM-dd");

  const [searchBy, setSearchBy] = useState<string>("");
  // const [fromDate, setFromDate] = useState<string>("");
  // const [toDate, setToDate] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [limit] = useQueryState("limit", parseAsInteger.withDefault(2));

  useEffect(() => {
    refetch();
  }, []);

  const {
    data: companyListsData,
    isError: companyListIsError,
    error: companyListError,
    isLoading: companyListIsLoading,
    refetch,
  } = useFetchCompanyList({
    searchBy,
    status,
    page,
    limit,
  });
  const { data: companiesLists, isLoading: companiesListsIsLoading } =
    useFetchCompanyListWithoutPagination();

  console.log("companyListsData =>", companyListsData);

  // if (companyListError) {
  //   console.log("companyListsData =>", companyListError);

  //   return toast.error(companyListError.message);
  // }

  useEffect(() => {
    refetch();
    setPage(1);
  }, [searchBy, status]);

  return (
    <div className="flex flex-col gap-6">
      <div className="@container/main flex flex-1 flex-col gap-6">
        {/* ───────────────── FILTER SECTION ───────────────── */}
        <section className="rounded-xl border bg-card p-4 md:p-6">
          <div className="mb-4">
            <h1 className="text-lg font-semibold">User Management</h1>
            <p className="text-sm text-muted-foreground">
              Search, filter and manage platform users
            </p>
          </div>

          {companiesListsIsLoading ? (
            <div className="flex justify-center">
              <Spinner className="size-8" />
            </div>
          ) : (
            <DataTableFilters
              searchBy={searchBy}
              setSearchBy={setSearchBy}
              status={status}
              setStatus={setStatus}
              setPage={setPage}
              data={companiesLists?.data?.businessDto}
            />
          )}
        </section>

        {/* ───────────────── TABLE SECTION ───────────────── */}
        <section className="rounded-xl border bg-card p-4 md:p-6">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold">Users List</h2>
              <p className="text-sm text-muted-foreground">
                All registered users with role & status
              </p>
            </div>
          </div>

          {companyListIsLoading ? (
            <TableSkeleton columns={SKELETON.COLUMNS} rows={SKELETON.ROWS} />
          ) : (
            <div
              className="my-2 rounded-lg border p-4 bg-background"
              style={{ height: "500px", overflowY: "auto" }}
            >
              <DataTable
                columns={userColumns(isAdmin)}
                data={companyListsData?.data?.businessDto}
                totalItems={companyListsData?.data?.pagination?.totalRecords}
                pageSizeOptions={[2, 5, 10]}
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default UserManagementTable;
