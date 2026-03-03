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
import { useGetAllSectionsWithoutPage } from "@/utils/services/tutorials-services/sections.service";

import { TechnologyDtoTypes } from "@/utils/types/tutorials.Types";
import { FilterPopover } from "@/components/common/FilterPopover";

interface TopicsFilterProps {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  setPage: React.Dispatch<React.SetStateAction<number>>;

  categorySlug: string;
  setCategorySlug: React.Dispatch<React.SetStateAction<string>>;

  technologySlug: string;
  setTechnologySlug: React.Dispatch<React.SetStateAction<string>>;

  sectionSlug: string;
  setSectionSlug: React.Dispatch<React.SetStateAction<string>>;
}

const TopicsFilter = ({
  search,
  setSearch,
  setPage,
  categorySlug,
  setCategorySlug,
  technologySlug,
  setTechnologySlug,
  sectionSlug,
  setSectionSlug,
}: TopicsFilterProps) => {
  const { data: categoriesData } = useGetAllCategoriesWithoutPage();
  const { data: technologiesData } = useGetAllTechnologiesWithoutPage();

  const { data: sectionsData } = useGetAllSectionsWithoutPage();

  const handleRefresh = () => {
    setSearch("");
    setCategorySlug("");
    setTechnologySlug("");
    setSectionSlug("");
    setPage(1);
  };

  const selectedCategory = categoriesData?.data?.categoryDto?.find(
    (cat: any) => cat.slug === categorySlug,
  );

  const selectedTechnology = technologiesData?.data?.technologyDto?.find(
    (tech: any) => tech.slug === technologySlug,
  );

  const selectedSection = sectionsData?.data?.sectionDto?.find(
    (sec: any) => sec.slug === sectionSlug,
  );

  return (
    <div className="w-full rounded-xl border bg-background p-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-5 items-end">
        {/* ───────── SEARCH ───────── */}
        <div className="space-y-1">
          <label className="text-xs font-medium text-muted-foreground">
            Search
          </label>
          <DebouncedSearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search topics..."
            setPage={setPage}
          />
        </div>

        {/* ───────── CATEGORY ───────── */}
        <FilterPopover
          label="Category"
          placeholder="All Categories"
          value={selectedCategory?.title}
          items={categoriesData?.data?.categoryDto}
          selectedSlug={categorySlug}
          onSelect={(slug: string) => {
            setCategorySlug(slug);
            setTechnologySlug("");
            setSectionSlug("");
            setPage(1);
          }}
        />

        {/* ───────── TECHNOLOGY ───────── */}
        <FilterPopover
          label="Technology"
          placeholder="All Technology"
          value={selectedTechnology?.title}
          items={technologiesData?.data?.technologyDto}
          selectedSlug={technologySlug}
          onSelect={(slug: string) => {
            setTechnologySlug(slug);
            setSectionSlug("");
            setPage(1);
          }}
        />

        {/* ───────── SECTION ───────── */}
        <FilterPopover
          label="Section"
          placeholder="All Sections"
          value={selectedSection?.title}
          items={sectionsData?.data?.sectionDto}
          selectedSlug={sectionSlug}
          onSelect={(slug: string) => {
            setSectionSlug(slug);
            setPage(1);
          }}
        />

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

export default TopicsFilter;
