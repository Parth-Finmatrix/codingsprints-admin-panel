"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Edit, MoreHorizontal, Trash } from "lucide-react";
import { DeleteConfirmDialog } from "@/components/common/DeleteConfirmDialog";
import { CategoryDtoTypes } from "@/utils/types/tutorials.Types";

interface CellActionProps {
  data: CategoryDtoTypes;
  handleDelete: (value: string) => void;
}

export const TechnologiesCellAction = ({
  data,
  handleDelete,
}: CellActionProps) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>

          {/* UPDATE */}
          <DropdownMenuItem
            onSelect={() =>
              router.push(`/admin/tutorials/technologies/${data?.slug}`)
            }
          >
            <Edit className="mr-2 h-4 w-4" />
            Update
          </DropdownMenuItem>

          {/* DELETE */}
          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            onSelect={(e) => {
              e.preventDefault(); // 🔥 IMPORTANT
              setOpen(true);
            }}
          >
            <Trash className="mr-2 h-4 w-4" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* CONFIRM DELETE DIALOG */}
      <DeleteConfirmDialog
        title={data.title || data.slug}
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => {
          handleDelete(data.slug);
          setOpen(false);
        }}
      />
    </>
  );
};
