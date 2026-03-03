"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { FetchCompanyListQueryFun } from "@/utils/services/Frontend/business.service";
import { BusinessCompanyTypes } from "@/utils/types/user-management.types";

export interface SelectOption {
  label: string;
  value: string;
}

interface SearchableSelectProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  options: SelectOption[];
  selectlabel: string;
}

export function SearchableSelect({
  value,
  onChange,
  placeholder = "Select option",
  options,
  selectlabel,
}: SearchableSelectProps) {
  const [open, setOpen] = React.useState(false);

  const {
    data: companyListsData,
    isError: companyListIsError,
    error: companyListError,
    isLoading: companyListIsLoading,
    refetch,
  } = FetchCompanyListQueryFun();

  const selectedLabel =
    companyListsData?.data?.businessDto.find(
      (opt: BusinessCompanyTypes) => opt.businessName === value,
    )?.businessName ?? "";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {selectedLabel || placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-full p-0" align="start">
        <Command className="">
          <CommandInput className="" placeholder="Search..." />
          <CommandEmpty>No option found.</CommandEmpty>
          <CommandGroup>
            {options.map((option) => (
              <CommandItem
                key={option.value}
                value={option.value}
                onSelect={(currentValue) => {
                  onChange(currentValue);
                  setOpen(false);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    value === option.value ? "opacity-100" : "opacity-0",
                  )}
                />
                {option.label}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
