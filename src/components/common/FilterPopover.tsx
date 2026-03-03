import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";

export const FilterPopover = ({
  label,
  placeholder,
  value,
  items,
  selectedSlug,
  onSelect,
}: any) => (
  <div className="space-y-1">
    <label className="text-xs font-medium text-muted-foreground">{label}</label>

    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          className={cn(
            "w-full justify-between",
            !selectedSlug && "text-muted-foreground",
          )}
        >
          {value || placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-72 p-0">
        <Command>
          <CommandInput placeholder={`Search ${label.toLowerCase()}...`} />
          <CommandEmpty>No {label.toLowerCase()} found.</CommandEmpty>

          <CommandGroup>
            <CommandItem onSelect={() => onSelect("")}>
              <Check
                className={cn(
                  "mr-2 h-4 w-4",
                  !selectedSlug ? "opacity-100" : "opacity-0",
                )}
              />
              {placeholder}
            </CommandItem>

            {items?.map((item: any) => (
              <CommandItem
                key={item._id}
                value={item.title}
                onSelect={() => onSelect(item.slug)}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    selectedSlug === item.slug ? "opacity-100" : "opacity-0",
                  )}
                />
                {item.title}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  </div>
);
