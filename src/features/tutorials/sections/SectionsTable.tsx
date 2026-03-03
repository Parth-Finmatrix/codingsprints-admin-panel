"use client";

import {
  useDeleteCategories,
  useGetAllCategories,
} from "@/utils/services/tutorials-services/categories.service";
import { parseAsInteger, useQueryState } from "nuqs";
import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { Role, SKELETON } from "@/utils/constant/common-constant";
import { DataTable } from "@/components/data-table/DataTable";
import { TableSkeleton } from "@/components/common/TableSkeleton";
import { toast } from "react-toastify";
import { DataTableFilters } from "@/components/data-table/DataTableFilters";
import {
  useDeleteTechnologies,
  useGetAllTechnologies,
} from "@/utils/services/tutorials-services/technologies.service";
import SectionsFilter from "./SectionsFilter";
import { sectionsColumn } from "./SectionsColumn";
import {
  useDeleteSections,
  useGetAllSections,
} from "@/utils/services/tutorials-services/sections.service";

const SectionsTable = () => {
  const { data: session } = useSession();
  const isAdmin = session?.user?.roles === Role.ADMIN;

  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [limit] = useQueryState("limit", parseAsInteger.withDefault(2));
  const [search, setSearch] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [searchBy, setSearchBy] = useState<string>("");
  const [categorySlug, setCategorySlug] = useState<string>("");
  const [technologySlug, setTechnologySlug] = useState<string>("");

  const {
    data: sectionsData,
    isLoading: sectionsIsLoading,
    refetch: sectionsRefetch,
  } = useGetAllSections({
    categorySlug,
    technologySlug,
    page,
    limit,
    search,
    sortBy,
    sortOrder,
  });

  const { mutate: deleteSectionsMutate } = useDeleteSections();

  const handleDeleteTechnology = async (slug: string) => {
    if (!slug) return;

    deleteSectionsMutate(slug, {
      onSuccess(response) {
        console.log("delete response:", response);
        toast.success(response?.message);
        setPage(1);
        sectionsRefetch();
      },
      onError(error) {
        console.log("delete error:", error);
        toast.error(error.message);
      },
    });
  };

  console.log("sectionsData =>", sectionsData);

  const handleSort = (field: string) => {
    setPage(1);
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="@container/main flex flex-1 flex-col gap-6">
        {/* ───────────────── FILTER SECTION ───────────────── */}
        <section className="rounded-xl border bg-card p-4 md:p-6">
          <div className="mb-4">
            <h1 className="text-lg font-semibold">Categories</h1>
            <p className="text-sm text-muted-foreground">
              Search, filter and manage platform users
            </p>
          </div>

          <SectionsFilter
            search={search}
            setSearch={setSearch}
            setPage={setPage}
            categorySlug={categorySlug}
            setCategorySlug={setCategorySlug}
            technologySlug={technologySlug}
            setTechnologySlug={setTechnologySlug}
          />
        </section>
        <section className="rounded-xl border bg-card p-4 md:p-6">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold">Users List</h2>
              <p className="text-sm text-muted-foreground">
                All registered users with role & status
              </p>
            </div>
          </div>

          {sectionsIsLoading ? (
            <TableSkeleton columns={SKELETON.COLUMNS} rows={SKELETON.ROWS} />
          ) : (
            <div
              className="my-2 rounded-lg border p-4 bg-background"
              style={{ height: "500px", overflowY: "auto" }}
            >
              <DataTable
                columns={sectionsColumn(isAdmin, handleDeleteTechnology)}
                data={sectionsData?.data?.sectionDto}
                totalItems={sectionsData?.data?.pagination?.totalCount}
                pageSizeOptions={[2, 5, 10]}
                sortBy={sortBy}
                sortOrder={sortOrder}
                onSort={handleSort}
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default SectionsTable;
