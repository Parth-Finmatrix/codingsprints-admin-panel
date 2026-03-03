import React, { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { BusinessCompanyTypes } from "@/utils/types/user-management.types";
import { CalendarIcon, Check, ChevronsUpDown, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";

interface FilterProps {
  setSearchBy: React.Dispatch<React.SetStateAction<string>>;
  setPaymentStatus: React.Dispatch<React.SetStateAction<string>>;
  paymentStatus: string;
  searchBy: string;
  data?: any;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  fromDate: Date;
  toDate: Date;
  setFromDate: React.Dispatch<React.SetStateAction<Date>>;
  setToDate: React.Dispatch<React.SetStateAction<Date>>;

  referenceNo: string;
  setReferenceNo: React.Dispatch<React.SetStateAction<string>>;
  isAdmin: boolean;
}

const TopupWalletFilter = ({
  searchBy,
  paymentStatus,
  data,
  setSearchBy,
  setPaymentStatus,
  setPage,
  fromDate,
  toDate,
  setFromDate,
  setToDate,
  referenceNo,
  setReferenceNo,
  isAdmin,
}: FilterProps) => {
  const [open, setOpen] = useState<boolean>(false);
  const today = new Date();

  const selectedLabel =
    data?.find((opt: BusinessCompanyTypes) => opt._id === searchBy)
      ?.businessName ?? "";

  const handleRefresh = () => {
    setSearchBy("");
    setPaymentStatus("");
    setFromDate(today);
    setToDate(today);
    setPage(1);
  };

  return (
    <div className="w-full rounded-xl border bg-background p-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 items-end">
        {isAdmin && (
          <div className="w-full space-y-1">
            <label className="text-xs font-medium text-muted-foreground">
              Company Name
            </label>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  className="w-full justify-between"
                >
                  {selectedLabel || "Select Company Name"}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>

              <PopoverContent className="w-full p-0" align="start">
                <Command>
                  <CommandInput placeholder="Search company..." />
                  <CommandEmpty>No option found.</CommandEmpty>
                  <CommandGroup>
                    {data?.map((option: BusinessCompanyTypes) => (
                      <CommandItem
                        key={option._id}
                        value={option._id}
                        onSelect={(value) => {
                          setSearchBy(value);
                          setOpen(false);
                          setPage(1);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            searchBy === option._id
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        {option.businessName}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </Command>
              </PopoverContent>
            </Popover>
          </div>
        )}
        {/* From Date */}
        <div className="w-full space-y-1">
          <label className="text-xs font-medium text-muted-foreground">
            From Date
          </label>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(fromDate, "PPP")}
              </Button>
            </PopoverTrigger>

            <PopoverContent className="p-0">
              <Calendar
                mode="single"
                selected={fromDate}
                onSelect={(date) => date && setFromDate(date)}
                disabled={(date) =>
                  date > today || (toDate ? date > toDate : false)
                }
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* To Date */}
        <div className="w-full space-y-1">
          <label className="text-xs font-medium text-muted-foreground">
            To Date
          </label>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(toDate, "PPP")}
              </Button>
            </PopoverTrigger>

            <PopoverContent className="p-0">
              <Calendar
                mode="single"
                selected={toDate}
                onSelect={(date) => date && setToDate(date)}
                disabled={(date) =>
                  date > today || (fromDate ? date < fromDate : false)
                }
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Payment Status */}
        <div className="w-full space-y-1">
          <label className="text-xs font-medium text-muted-foreground">
            Payment Status
          </label>

          <Select
            value={paymentStatus}
            onValueChange={(value) => {
              setPaymentStatus(value);
              setPage(1);
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PENDING">Pending</SelectItem>
              <SelectItem value="APPROVE">Approve</SelectItem>
              <SelectItem value="REJECT">Reject</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {/* Reference Number */}
        <div className="w-full space-y-1">
          <label className="text-xs font-medium text-muted-foreground">
            Reference No
          </label>

          <Input
            placeholder="Enter reference number"
            value={referenceNo}
            onChange={(e) => {
              setReferenceNo(e.target.value);
              setPage(1);
            }}
          />
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          {/* <Button onClick={handleSearch}>
            <Search className="h-4 w-4" />
          </Button> */}
          <Button
            variant="default"
            size="icon"
            aria-label="Refresh"
            onClick={handleRefresh}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
          {/* <Button variant="outline" onClick={onDownload}>
            <Download className="h-4 w-4" />
          </Button> */}
        </div>
      </div>
    </div>
  );
};

export default TopupWalletFilter;
