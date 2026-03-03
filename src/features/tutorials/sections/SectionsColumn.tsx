import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { sectionDtoTypes } from "@/utils/types/tutorials.Types";
import { SectionsCellAction } from "./SectionsCellAction";
// import { CellAction } from "./user-cellAction";

export const sectionsColumn = (
  isAdmin: boolean,
  handleDeleteCategory: (value: string) => void,
): ColumnDef<sectionDtoTypes>[] => {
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

    {
      accessorKey: "technologyTitle",
      header: "technology",
      cell: ({ row }) => (
        <Badge variant="default">{row.original.technologyTitle}</Badge>
      ),
    },

    ...(isAdmin
      ? [
          {
            id: "actions",
            header: "Actions",
            cell: ({ row }: { row: any }) => {
              return (
                <SectionsCellAction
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
