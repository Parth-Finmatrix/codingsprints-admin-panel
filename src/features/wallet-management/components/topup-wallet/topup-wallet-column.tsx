import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { UserRow } from "@/utils/types/data-table-type";
import {
  BusinessCompanyRowTypes,
  BusinessCompanyTypes,
} from "@/utils/types/user-management.types";
import { format } from "date-fns";
import { TopupWalletDtoTypes } from "@/utils/types/topup-request.types";
import { TopupRequestCellAction } from "./topup-request-action";
// import { CellAction } from "./user-cellAction";

export const topupRequestColumn = (
  isAdmin: boolean,
  currentPage: number,
  pageSize: number,
): ColumnDef<TopupWalletDtoTypes>[] => [
  {
    id: "srNo", // use `id` instead of accessorKey
    header: "S.No",
    cell: ({ row }) => {
      return (currentPage - 1) * pageSize + row.index + 1;
    },
  },
  {
    accessorKey: "businessName",
    header: "Business Name",
  },
  {
    accessorKey: "amount",
    header: "Amount",
  },
  {
    accessorKey: "paymentMode",
    header: "Payment Mode",
  },
  {
    accessorKey: "paymentDate",
    header: "Payment Date",
    cell: ({ row }) => {
      const date = row.original.paymentDate;
      if (!date) return "N/A";
      try {
        return format(new Date(date), "dd/MM/yyyy"); // changed format
      } catch {
        return "Invalid Date";
      }
    },
  },
  {
    accessorKey: "referenceNo",
    header: "Reference No",
  },
  {
    accessorKey: "remark",
    header: "Remark",
  },
  {
    accessorKey: "paymentStatus",
    header: "Payment Status",
    cell: ({ row }) => {
      const status = row.original.paymentStatus;
      return (
        <Badge
          className={`${
            status === "APPROVE"
              ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
              : status === "PENDING"
                ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300"
                : "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"
          }`}
        >
          {status}
        </Badge>
      );
    },
  },

  ...(isAdmin
    ? [
        {
          accessorKey: "actions",
          header: "Actions",
          cell: ({ row }: { row: { original: TopupWalletDtoTypes } }) => (
            <TopupRequestCellAction data={row.original} />
          ),
        },
      ]
    : []),

  //   ...(isAdmin
  //     ? [
  //         {
  //           id: "actions",
  //           header: "Actions",
  //           cell: ({ row }: { row: any }) => <CellAction data={row.original} />,
  //         },
  //       ]
  //     : []),
];
