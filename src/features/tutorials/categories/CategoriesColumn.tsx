import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { CategoryDtoTypes } from "@/utils/types/tutorials.Types";
import { CategoriesCellAction } from "./CategoriesCellAction";
// import { CellAction } from "./user-cellAction";

export const categoriesColumn = (
  isAdmin: boolean,
  handleDeleteCategory: (value: string) => void,
): ColumnDef<CategoryDtoTypes>[] => {
  return [
    {
      accessorKey: "title",
      header: "title",
    },
    {
      accessorKey: "slug",
      header: "slug",
      cell: ({ row }) => <Badge variant="default">{row.original.slug}</Badge>,
    },

    ...(isAdmin
      ? [
          {
            id: "actions",
            header: "Actions",
            cell: ({ row }: { row: any }) => {
              return (
                <CategoriesCellAction
                  data={row.original}
                  handleDelete={handleDeleteCategory}
                />
              );
            },
          },
        ]
      : []),
  ];
};
