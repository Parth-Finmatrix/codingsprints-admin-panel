import { DebouncedSearchInput } from "@/components/common/DebouncedSearchInput";
import { Button } from "@/components/ui/button";
import { CategoryDtoTypes } from "@/utils/types/tutorials.Types";
import { RefreshCw } from "lucide-react";
import React from "react";

interface CategoryFilterProps {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  setPage: React.Dispatch<React.SetStateAction<number>>;
}

const CategoriesFilter = ({
  search,
  setSearch,
  setPage,
}: CategoryFilterProps) => {
  const handleRefresh = () => {
    setSearch("");
    setPage(1);
  };

  return (
    <div className="w-full rounded-xl border bg-background p-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 items-end">
        {/* Search */}
        <div className="w-full space-y-1">
          <label className="text-xs font-medium text-muted-foreground">
            Search
          </label>
          <DebouncedSearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search category..."
            setPage={setPage}
          />
        </div>

        <div className="flex gap-2">
          <Button
            variant="default"
            size="icon"
            aria-label="Refresh"
            onClick={handleRefresh}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CategoriesFilter;
