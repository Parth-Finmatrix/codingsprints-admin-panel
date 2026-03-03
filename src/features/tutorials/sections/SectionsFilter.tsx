"use client";

import React from "react";
import { RefreshCw, Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DebouncedSearchInput } from "@/components/common/DebouncedSearchInput";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { useGetAllCategoriesWithoutPage } from "@/utils/services/tutorials-services/categories.service";
import { useGetAllTechnologiesWithoutPage } from "@/utils/services/tutorials-services/technologies.service";
import { TechnologyDtoTypes } from "@/utils/types/tutorials.Types";

interface TechnologiesFilterProps {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  categorySlug: string;
  setCategorySlug: React.Dispatch<React.SetStateAction<string>>;
  technologySlug: string;
  setTechnologySlug: React.Dispatch<React.SetStateAction<string>>;
}

const SectionsFilter = ({
  search,
  setSearch,
  setPage,
  categorySlug,
  setCategorySlug,
  technologySlug,
  setTechnologySlug,
}: TechnologiesFilterProps) => {
  const { data: categoriesData } = useGetAllCategoriesWithoutPage();
  const { data: technologiesData } = useGetAllTechnologiesWithoutPage();

  const handleRefresh = () => {
    setSearch("");
    setCategorySlug("");
    setTechnologySlug("");
    setPage(1);
  };

  const selectedCategory = categoriesData?.data?.categoryDto?.find(
    (cat: any) => cat.slug === categorySlug,
  );

  const selectedTechnology = technologiesData?.data?.technologyDto?.find(
    (cat: any) => cat.slug === technologySlug,
  );

  return (
    <div className="w-full rounded-xl border bg-background p-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4 items-end">
        {/* ───────── SEARCH ───────── */}
        <div className="space-y-1">
          <label className="text-xs font-medium text-muted-foreground">
            Search
          </label>
          <DebouncedSearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search technology..."
            setPage={setPage}
          />
        </div>

        {/* ───────── CATEGORY FILTER ───────── */}
        <div className="space-y-1">
          <label className="text-xs font-medium text-muted-foreground">
            Category
          </label>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className={cn(
                  "w-full justify-between",
                  !categorySlug && "text-muted-foreground",
                )}
              >
                {selectedCategory?.title || "All Categories"}
                <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-72 p-0">
              <Command>
                <CommandInput placeholder="Search category..." />
                <CommandEmpty>No category found.</CommandEmpty>

                <CommandGroup>
                  {/* Reset option */}
                  <CommandItem
                    onSelect={() => {
                      setCategorySlug("");
                      setPage(1);
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        !categorySlug ? "opacity-100" : "opacity-0",
                      )}
                    />
                    All Categories
                  </CommandItem>

                  {categoriesData?.data?.categoryDto?.map((cat: any) => (
                    <CommandItem
                      key={cat._id}
                      value={cat.title}
                      onSelect={() => {
                        setCategorySlug(cat.slug); // ✅ SLUG ONLY
                        setPage(1);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          categorySlug === cat.slug
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                      {cat.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        {/* ───────── CATEGORY FILTER ───────── */}
        <div className="space-y-1">
          <label className="text-xs font-medium text-muted-foreground">
            Technology
          </label>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className={cn(
                  "w-full justify-between",
                  !technologySlug && "text-muted-foreground",
                )}
              >
                {selectedTechnology?.title || "All Technology"}
                <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-72 p-0">
              <Command>
                <CommandInput placeholder="Search technology..." />
                <CommandEmpty>No technology found.</CommandEmpty>

                <CommandGroup>
                  {/* Reset option */}
                  <CommandItem
                    onSelect={() => {
                      setTechnologySlug("");
                      setPage(1);
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        !technologySlug ? "opacity-100" : "opacity-0",
                      )}
                    />
                    All Technology
                  </CommandItem>

                  {technologiesData?.data?.technologyDto?.map(
                    (tech: TechnologyDtoTypes) => (
                      <CommandItem
                        key={tech._id}
                        value={tech.title}
                        onSelect={() => {
                          setTechnologySlug(tech.slug); // ✅ SLUG ONLY
                          setPage(1);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            technologySlug === tech.slug
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        {tech.title}
                      </CommandItem>
                    ),
                  )}
                </CommandGroup>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        {/* ───────── ACTIONS ───────── */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Refresh filters"
            onClick={handleRefresh}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SectionsFilter;
