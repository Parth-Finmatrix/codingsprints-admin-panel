"use client";
import {
  BusinessCompanyRowTypes,
  BusinessCompanyTypes,
} from "@/utils/types/user-management.types";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, MoreHorizontal } from "lucide-react";
import { TopupWalletDtoTypes } from "@/utils/types/topup-request.types";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { useUpdateTopupRequestAction } from "@/utils/services/Frontend/topup.service";
import { toast } from "react-toastify";
import { useSession } from "next-auth/react";
import { useQueryClient } from "@tanstack/react-query";
import { topupWalletQueryEndpoint } from "@/utils/Endpoints/queryEndpoint/topupwallet.queries";

interface CellActionProps {
  data: TopupWalletDtoTypes;
}

export const TopupRequestCellAction: React.FC<CellActionProps> = ({ data }) => {
  const { data: session } = useSession();
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);
  const [selectedStatus, setSelectedStatus] = useState<
    "APPROVE" | "REJECT" | ""
  >("");
  const queryClient = useQueryClient();
  const [remarks, setRemarks] = useState<string>("");

  const { mutate: updateTopupMutate, isPending } = useUpdateTopupRequestAction(
    data?._id,
  );

  const handleConfirm = async () => {
    if (!session?.user?.token || !selectedStatus) {
      toast.error("Please select a status and enter remarks");
      return;
    }

    const details = {
      action: selectedStatus,
      remarks,
    };

    // try {
    updateTopupMutate(details, {
      onSuccess(response) {
        toast.success(response?.message);

        queryClient.invalidateQueries({
          queryKey: [topupWalletQueryEndpoint.getAllTopupWallet],
        });

        setDialogOpen(false);
        setSelectedStatus("");
        setRemarks("");
      },
      onError(error) {
        console.error("Error updating status:", error);
        toast.error(error?.message);
      },
    });
  };

  console.log("Action Data =>", data);

  if (data.paymentStatus.toUpperCase() !== "PENDING") {
    return (
      <span
        className="inline-flex items-center gap-1 rounded bg-blue-900 px-2 py-1 text-sm font-medium text-gray-100"
        title={`Action already performed`}
      >
        <CheckCircle2 className="h-4 w-4 text-gray-100" />
        Action done
      </span>
    );
  }

  return (
    <>
      <Button variant="ghost" size="sm" onClick={() => setDialogOpen(true)}>
        <MoreHorizontal className="h-4 w-4" />
      </Button>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Update Fund Request</DialogTitle>
          </DialogHeader>

          <div className="mt-2 flex flex-col gap-4">
            {/* Status Dropdown */}
            <Select
              value={selectedStatus}
              onValueChange={(value) =>
                setSelectedStatus(value as "APPROVE" | "REJECT")
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="APPROVE">Approve</SelectItem>
                <SelectItem value="REJECT">Reject</SelectItem>
              </SelectContent>
            </Select>

            {/* Remarks Input */}
            <Input
              placeholder="Enter remarks"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
          </div>

          <DialogFooter className="mt-4 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={handleConfirm}
              disabled={isPending}
            >
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isPending ? "confirm..." : "confirm Request"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
