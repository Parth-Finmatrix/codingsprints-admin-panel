import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { UserRow } from "@/utils/types/data-table-type";
import {
  BusinessCompanyRowTypes,
  BusinessCompanyTypes,
} from "@/utils/types/user-management.types";
import { format } from "date-fns";
import { CellAction } from "./user-cellAction";

export const userColumns = (
  isAdmin: boolean,
): ColumnDef<BusinessCompanyTypes>[] => [
  {
    accessorKey: "businessName",
    header: "Business Name",
  },
  {
    accessorKey: "contactPersonName",
    header: "Person Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "contactNo",
    header: "Contact No",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge
        variant={row.original.userStatus === true ? "default" : "secondary"}
      >
        {row.original.userStatus ? "ACTIVE" : "INACTIVE"}
      </Badge>
    ),
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
    cell: ({ row }) => {
      const date = row.original.createdAt;
      if (!date) return "N/A";
      try {
        return format(new Date(date), "dd/MM/yyyy"); // changed format
      } catch {
        return "Invalid Date";
      }
    },
  },
  ...(isAdmin
    ? [
        {
          id: "actions",
          header: "Actions",
          cell: ({ row }: { row: any }) => <CellAction data={row.original} />,
        },
      ]
    : []),
];
