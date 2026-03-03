"use client";

import { Spinner } from "@/components/ui/spinner";
import {
  useGetAllTopupWallet,
  useUpdateTopupRequestAction,
} from "@/utils/services/Frontend/topup.service";
import React, { useEffect, useState } from "react";
import TopupWalletFilter from "../components/topup-wallet/topup-wallet-filter";
import {
  useFetchCompanyListWithoutPagination,
  //   useFetchCompanyListWithoutPagination,
} from "@/utils/services/Frontend/business.service";
import { Role, SKELETON } from "@/utils/constant/common-constant";
import { useSession } from "next-auth/react";
import { parseAsInteger, useQueryState } from "nuqs";
import { format } from "date-fns";
import { TableSkeleton } from "@/components/common/TableSkeleton";
import { topupRequestColumn } from "../components/topup-wallet/topup-wallet-column";
import { DataTable } from "@/components/data-table/DataTable";
import { LoadWalletStatus } from "@/utils/types/topup-request.types";

const AdminTopupWalletTable = () => {
  /* ───────── QUERY STATE (ALWAYS FIRST) ───────── */
  const { data: session } = useSession();
  const isAdmin = session?.user?.roles === Role.ADMIN;
  const today = new Date();

  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [limit] = useQueryState("limit", parseAsInteger.withDefault(2));

  /* ───────── LOCAL STATE ───────── */
  const [businessId, setBusinessId] = useState<string>("");
  const [paymentStatus, setPaymentStatus] = useState<LoadWalletStatus | string>(
    "",
  );
  const [referenceNo, setReferenceNo] = useState<string>("");
  const [fromDate, setFromDate] = useState<Date>(today);
  const [toDate, setToDate] = useState<Date>(today);

  /* ───────── DATA FETCH ───────── */
  const { data: merchantLists, isLoading: isLoadingCompaniesLists } =
    useFetchCompanyListWithoutPagination();

  const {
    data: topupWalletList,
    isLoading: isLoadingTopupWallet,
    refetch,
  } = useGetAllTopupWallet({
    businessId,
    paymentStatus,
    referenceNo,
    page,
    limit,
    fromDate: format(fromDate, "yyyy-MM-dd"),
    toDate: format(toDate, "yyyy-MM-dd"),
  });

  useEffect(() => {
    refetch();
    setPage(1);
  }, [paymentStatus, referenceNo, businessId]);

  return (
    <div className="flex flex-col gap-6">
      <div className="@container/main flex flex-1 flex-col gap-6">
        <section className="rounded-xl border bg-card p-4 md:p-6">
          <div className="mb-4">
            <h1 className="text-lg font-semibold">Topup Wallet Management</h1>
            <p className="text-sm text-muted-foreground">
              Search, filter and review wallet topup requests
            </p>
          </div>
          {isLoadingCompaniesLists ? (
            <div className="flex justify-center">
              <Spinner className="size-8" />
            </div>
          ) : (
            <TopupWalletFilter
              searchBy={businessId}
              setSearchBy={setBusinessId}
              paymentStatus={paymentStatus}
              setPaymentStatus={setPaymentStatus}
              setPage={setPage}
              data={merchantLists?.data?.businessDto}
              fromDate={fromDate}
              toDate={toDate}
              setFromDate={setFromDate}
              setToDate={setToDate}
              referenceNo={referenceNo}
              setReferenceNo={setReferenceNo}
              isAdmin={isAdmin}
            />
          )}
        </section>

        <section className="rounded-xl border bg-card p-4 md:p-6">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold">Topup Requests List</h2>
              <p className="text-sm text-muted-foreground">
                All wallet topup requests with user, amount & status details
              </p>
            </div>
          </div>
          {isLoadingTopupWallet ? (
            <TableSkeleton columns={SKELETON.COLUMNS} rows={SKELETON.ROWS} />
          ) : (
            <div
              className="my-2 rounded-lg border p-4 bg-background"
              style={{ height: "500px", overflowY: "auto" }}
            >
              <DataTable
                columns={topupRequestColumn(isAdmin, page, limit)}
                data={topupWalletList?.data?.topupWalletDto}
                totalItems={topupWalletList?.data?.pagination?.totalRecords}
                pageSizeOptions={[2, 5, 10]}
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default AdminTopupWalletTable;
