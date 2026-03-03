import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { TechnologyDtoTypes } from "@/utils/types/tutorials.Types";
import { TechnologiesCellAction } from "./TechnologiesCellAction";
// import { CellAction } from "./user-cellAction";

export const technologiesColumn = (
  isAdmin: boolean,
  handleDeleteCategory: (value: string) => void,
): ColumnDef<TechnologyDtoTypes>[] => {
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

    {
      accessorKey: "categoryTitle",
      header: "Category",
      cell: ({ row }) => (
        <Badge variant="default">{row.original.categoryTitle}</Badge>
      ),
    },

    ...(isAdmin
      ? [
          {
            id: "actions",
            header: "Actions",
            cell: ({ row }: { row: any }) => {
              return (
                <TechnologiesCellAction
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
