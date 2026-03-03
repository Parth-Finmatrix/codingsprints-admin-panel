import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { UserRow } from "@/utils/types/data-table-type";
import {
  BusinessCompanyRowTypes,
  BusinessCompanyTypes,
} from "@/utils/types/user-management.types";
import { format } from "date-fns";
import { WalletHistoryDtoTypes } from "@/utils/types/topup-request.types";
// import { CellAction } from "./user-cellAction";

export const walletHistoryColumn = (
  isAdmin: boolean,
  currentPage: number,
  pageSize: number,
): ColumnDef<WalletHistoryDtoTypes>[] => [
  {
    id: "srNo", // use `id` instead of accessorKey
    header: "S.No",
    cell: ({ row }) => {
      return (currentPage - 1) * pageSize + row.index + 1;
    },
    meta: { sticky: true }, // optional meta flag
  },
  {
    accessorKey: "businessName",
    header: "Business Name",
  },

  {
    accessorKey: "transactionType",
    header: "Transaction Type",
    cell: ({ row }) => {
      const type = row.original.transactionType;
      return (
        <Badge
          className={`${
            type === "CREDIT"
              ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
              : "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"
          }`}
        >
          {type}
        </Badge>
      );
    },
  },
  {
    accessorKey: "openingBalance",
    header: "Opening Balance",
  },

  {
    accessorKey: "amount",
    header: "Amount",
  },
  {
    accessorKey: "closingBalance",
    header: "Close Balance",
  },

  {
    accessorKey: "createdAt",
    header: "Transaction Timedate",
    cell: ({ row }) => {
      const date = row.original.createdAt;
      if (!date) return "N/A";
      try {
        return format(new Date(date), "dd/MM/yyyy - HH:MM:SS"); // changed format
      } catch {
        return "Invalid Date";
      }
    },
  },
  {
    accessorKey: "referenceNo",
    header: "Reference No",
  },
];
