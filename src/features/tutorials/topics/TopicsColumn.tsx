import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { TopicDtoTypes } from "@/utils/types/tutorials.Types";
import { TopicsCellAction } from "./TopicsCellAction";
// import { CellAction } from "./user-cellAction";

export const topicsColumn = (
  isAdmin: boolean,
  handleDeleteCategory: (value: string) => void,
): ColumnDef<TopicDtoTypes>[] => {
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
      header: "Technology",
      cell: ({ row }) => (
        <Badge variant="default">{row.original.technologyTitle}</Badge>
      ),
    },
    {
      accessorKey: "sectionTitle",
      header: "Section",
      cell: ({ row }) => (
        <Badge variant="default">{row.original.sectionTitle}</Badge>
      ),
    },
    ...(isAdmin
      ? [
          {
            id: "actions",
            header: "Actions",
            cell: ({ row }: { row: any }) => {
              return (
                <TopicsCellAction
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
