import APIAxios from "@/utils/auth/axios";
import { tutorialsApiEndpoint } from "@/utils/Endpoints/ApiEndpoint/tutorials.apiendpoint";
import { tutorialsQueriesEndpoint } from "@/utils/Endpoints/QueryEndpoint/tutorials.queries";
import { SectionFormValues } from "@/utils/schema/section.schema";
import { SectionsQueryTypes } from "@/utils/types/tutorials.Types";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useGetAllSections = ({
  page,
  limit,
  search,
  sortBy,
  sortOrder,
  categorySlug,
  technologySlug,
}: SectionsQueryTypes) => {
  return useQuery({
    queryKey: [
      tutorialsQueriesEndpoint.getAllSections,
      page,
      limit,
      search,
      sortBy,
      sortOrder,
      categorySlug,
      technologySlug,
    ],
    queryFn: async () => {
      const res = await APIAxios.get(
        tutorialsApiEndpoint.getAllSections({
          page,
          limit,
          search,
          sortBy,
          sortOrder,
          categorySlug,
          technologySlug,
        }),
      );
      return res.data;
    },
  });
};

export const useGetSingleSections = (slug: string) => {
  return useQuery({
    queryKey: [tutorialsQueriesEndpoint.getSingleSections],
    queryFn: async () => {
      const res = await APIAxios.get(
        tutorialsApiEndpoint.getSingleSections(slug),
      );
      return res.data;
    },
  });
};

export const useCreateSections = () => {
  return useMutation({
    mutationKey: [tutorialsQueriesEndpoint.createSections],
    mutationFn: async (data: SectionFormValues) => {
      const res = await APIAxios.post(
        tutorialsApiEndpoint.createSections,
        data,
      );
      return res.data;
    },
  });
};

export const useUpdateSections = (slug: string) => {
  return useMutation({
    mutationKey: [tutorialsQueriesEndpoint.updateSections],
    mutationFn: async (data: SectionFormValues) => {
      const res = await APIAxios.put(
        tutorialsApiEndpoint.updateSections(slug),
        data,
      );
      return res.data;
    },
  });
};

export const useDeleteSections = () => {
  return useMutation({
    mutationKey: [tutorialsQueriesEndpoint.deleteSections],
    mutationFn: async (slug: string) => {
      const res = await APIAxios.delete(
        tutorialsApiEndpoint.deleteSections(slug),
      );
      return res.data;
    },
  });
};

export const useGetAllSectionsWithoutPage = () => {
  return useQuery({
    queryKey: [tutorialsQueriesEndpoint.getAllSectionsWithoutPage],

    queryFn: async () => {
      const res = await APIAxios.get(
        tutorialsApiEndpoint.getAllSectionsWithoutPage,
      );
      return res.data;
    },
  });
};
