"use client";

import { Spinner } from "@/components/ui/spinner";
import { useGetWalletHistoryByUser } from "@/utils/services/Frontend/topup.service";
import React, { useEffect, useState } from "react";
import { Role, SKELETON } from "@/utils/constant/common-constant";
import { useSession } from "next-auth/react";
import { parseAsInteger, useQueryState } from "nuqs";
import { format } from "date-fns";
import { TableSkeleton } from "@/components/common/TableSkeleton";
import { topupRequestColumn } from "../components/topup-wallet/topup-wallet-column";
import { DataTable } from "@/components/data-table/DataTable";
import { TransactionStatus } from "@/utils/types/topup-request.types";
import WalletHistoryFilter from "../components/wallet-history/wallet-history-filter";
import { walletHistoryColumn } from "../components/wallet-history/wallet-history-column";

const UserWalletHistoryTable = () => {
  /* ───────── QUERY STATE (ALWAYS FIRST) ───────── */
  const { data: session } = useSession();
  const isAdmin = session?.user?.roles === Role.ADMIN;
  const today = new Date();

  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [limit] = useQueryState("limit", parseAsInteger.withDefault(2));

  /* ───────── LOCAL STATE ───────── */
  const [businessId, setBusinessId] = useState<string>("");
  const [transactionType, setTransactionType] = useState<
    TransactionStatus | string
  >("");
  const [referenceNo, setReferenceNo] = useState<string>("");
  const [fromDate, setFromDate] = useState<Date>(today);
  const [toDate, setToDate] = useState<Date>(today);

  /* ───────── DATA FETCH ───────── */

  const {
    data: walletHistoryData,
    isLoading: isLoadingWalletHistory,
    refetch,
  } = useGetWalletHistoryByUser({
    businessId: session?.user?.businessId || "",
    fromDate: format(fromDate, "yyyy-MM-dd"),
    toDate: format(toDate, "yyyy-MM-dd"),
    transactionType,
    referenceNo,
    page,
    limit,
  });

  useEffect(() => {
    refetch();
    setPage(1);
  }, [transactionType, referenceNo, businessId]);

  return (
    <div className="flex flex-col gap-6">
      <div className="@container/main flex flex-1 flex-col gap-6">
        <section className="rounded-xl border bg-card p-4 md:p-6">
          <div className="mb-4">
            <h1 className="text-lg font-semibold">
              Wallet Transaction History
            </h1>
            <p className="text-sm text-muted-foreground">
              Use the filters below to search your wallet transactions by date,
              reference number, or transaction type.
            </p>
          </div>
          {/* {isLoadingWalletHistory ? ( */}
          {/* <div className="flex justify-center">
            <Spinner className="size-8" />
          </div> */}
          {/* ) : ( */}
          <WalletHistoryFilter
            searchBy={businessId}
            setSearchBy={setBusinessId}
            transactionType={transactionType}
            setTransactionType={setTransactionType}
            setPage={setPage}
            fromDate={fromDate}
            toDate={toDate}
            setFromDate={setFromDate}
            setToDate={setToDate}
            referenceNo={referenceNo}
            setReferenceNo={setReferenceNo}
            isAdmin={isAdmin}
          />
          {/* )} */}
        </section>

        <section className="rounded-xl border bg-card p-4 md:p-6">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold">
                Filter Wallet Transactions
              </h2>
              <p className="text-sm text-muted-foreground">
                This table displays your wallet transaction history with opening
                balance, transaction amount, closing balance, and reference
                details.
              </p>
            </div>
          </div>
          {isLoadingWalletHistory ? (
            <TableSkeleton columns={SKELETON.COLUMNS} rows={SKELETON.ROWS} />
          ) : (
            <div
              className="my-2 rounded-lg border p-4 bg-background"
              style={{ height: "500px", overflowY: "auto" }}
            >
              <DataTable
                columns={walletHistoryColumn(isAdmin, page, limit)}
                data={walletHistoryData?.data?.walletHistoryDto}
                totalItems={walletHistoryData?.data?.pagination?.totalRecords}
                pageSizeOptions={[2, 5, 10]}
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default UserWalletHistoryTable;
