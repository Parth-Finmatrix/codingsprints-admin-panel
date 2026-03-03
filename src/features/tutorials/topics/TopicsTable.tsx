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
import TopicsFilter from "./TopicsFilter";
import { topicsColumn } from "./TopicsColumn";
import {
  useDeleteTopics,
  useGetAllTopics,
} from "@/utils/services/tutorials-services/topics.service";

const TopicsTable = () => {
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
  const [sectionSlug, setSectionSlug] = useState<string>("");

  const {
    data: topicsData,
    isLoading: topicsIsLoading,
    refetch: topicsRefetch,
  } = useGetAllTopics({
    sectionSlug,
    technologySlug,
    categorySlug,
    page,
    limit,
    search,
    sortBy,
    sortOrder,
  });

  const { mutate: deleteTopicsMutate } = useDeleteTopics();

  const handleDeleteTopics = async (slug: string) => {
    if (!slug) return;

    deleteTopicsMutate(slug, {
      onSuccess(response) {
        console.log("delete response:", response);
        toast.success(response?.message);
        setPage(1);
        topicsRefetch();
      },
      onError(error) {
        console.log("delete error:", error);
        toast.error(error.message);
      },
    });
  };

  console.log("topicsData =>", topicsData);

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

          <TopicsFilter
            search={search}
            setSearch={setSearch}
            setPage={setPage}
            categorySlug={categorySlug}
            setCategorySlug={setCategorySlug}
            sectionSlug={sectionSlug}
            technologySlug={technologySlug}
            setTechnologySlug={setTechnologySlug}
            setSectionSlug={setSectionSlug}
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

          {topicsIsLoading ? (
            <TableSkeleton columns={SKELETON.COLUMNS} rows={SKELETON.ROWS} />
          ) : (
            <div
              className="my-2 rounded-lg border p-4 bg-background"
              style={{ height: "500px", overflowY: "auto" }}
            >
              <DataTable
                columns={topicsColumn(isAdmin, handleDeleteTopics)}
                data={topicsData?.data?.topicDto}
                totalItems={topicsData?.data?.pagination?.totalCount}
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

export default TopicsTable;
