"use client";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  CalendarIcon,
  Check,
  ChevronsUpDown,
  Download,
  RefreshCw,
  Search,
} from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { SearchableSelect } from "../common/searchable-select";
import { cn } from "@/lib/utils";
import {
  BusinessCompanyTypes,
  BusinessFilterTypes,
} from "@/utils/types/user-management.types";
import { formatToYMD } from "@/utils/common/commonClientFun";

interface FilterProps {
  setSearchBy: React.Dispatch<React.SetStateAction<string>>;
  setStatus: React.Dispatch<React.SetStateAction<string>>;
  status: string;
  searchBy: string;
  data: any;
  setPage: React.Dispatch<React.SetStateAction<number>>;
}

export function DataTableFilters({
  searchBy,
  status,
  data,
  setSearchBy,
  setStatus,
  setPage,
}: FilterProps) {
  // const today = new Date();
  // const [fromDate, setFromDate] = useState<Date>(today);
  // const [toDate, setToDate] = useState<Date>(today);

  const [open, setOpen] = useState(false);
  const handleSearch = () => {
    setSearchBy(searchBy ?? "");
    setStatus(status);
    setPage(1);
  };

  const handleRefresh = () => {
    setSearchBy("");
    setStatus("");
    setPage(1);
  };

  const selectedLabel =
    data?.find((opt: BusinessCompanyTypes) => opt.businessName === searchBy)
      ?.businessName ?? "";

  return (
    <div className="w-full rounded-xl border bg-background p-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 items-end">
        {/* Search By */}
        <div className="w-full space-y-1">
          {/* <SearchableSelect
            value={searchBy}
            onChange={setSearchBy}
            placeholder="Company Name"
            options={searchOptions}
          /> */}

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
                      value={option.businessName}
                      onSelect={(value) => {
                        setSearchBy(value);
                        setOpen(false);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          searchBy === option.businessName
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

        {/* Status */}
        <div className="w-full space-y-1">
          <label className="text-xs font-medium text-muted-foreground">
            Status
          </label>

          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="true">Active</SelectItem>
              <SelectItem value="false">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* From Date */}
        {/* <div className="w-full space-y-1">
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
        </div> */}

        {/* To Date */}
        {/* <div className="w-full space-y-1">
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
        </div> */}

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
}
