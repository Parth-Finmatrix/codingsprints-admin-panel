import APIAxios from "@/utils/auth/axios";
import { tutorialsApiEndpoint } from "@/utils/Endpoints/ApiEndpoint/tutorials.apiendpoint";
import { tutorialsQueriesEndpoint } from "@/utils/Endpoints/QueryEndpoint/tutorials.queries";
import { TechnologyFormValues } from "@/utils/schema/technology.schema";
import { TechnologiesQueryTypes } from "@/utils/types/tutorials.Types";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useGetAllTechnologies = ({
  categorySlug,
  page,
  limit,
  search,
  sortBy,
  sortOrder,
}: TechnologiesQueryTypes) => {
  return useQuery({
    queryKey: [
      tutorialsQueriesEndpoint.getAllTechnologies,
      categorySlug,
      page,
      limit,
      search,
      sortBy,
      sortOrder,
    ],
    queryFn: async () => {
      const res = await APIAxios.get(
        tutorialsApiEndpoint.getAllTechnologies({
          categorySlug,
          page,
          limit,
          search,
          sortBy,
          sortOrder,
        }),
      );
      return res.data;
    },
  });
};

export const useGetSingleTechnologies = (slug: string) => {
  return useQuery({
    queryKey: [tutorialsQueriesEndpoint.getSingleTechnologies],
    queryFn: async () => {
      const res = await APIAxios.get(
        tutorialsApiEndpoint.getSingleTechnologies(slug),
      );
      return res.data;
    },
  });
};

export const useCreateTechnologies = () => {
  return useMutation({
    mutationKey: [tutorialsQueriesEndpoint.createTechnologies],
    mutationFn: async (data: TechnologyFormValues) => {
      const res = await APIAxios.post(
        tutorialsApiEndpoint.createTechnologies,
        data,
      );
      return res.data;
    },
  });
};

export const useUpdateTechnologies = (slug: string) => {
  return useMutation({
    mutationKey: [tutorialsQueriesEndpoint.updateTechnologies],
    mutationFn: async (data: TechnologyFormValues) => {
      const res = await APIAxios.put(
        tutorialsApiEndpoint.updateTechnologies(slug),
        data,
      );
      return res.data;
    },
  });
};

export const useDeleteTechnologies = () => {
  return useMutation({
    mutationKey: [tutorialsQueriesEndpoint.deleteTechnologies],
    mutationFn: async (slug: string) => {
      const res = await APIAxios.delete(
        tutorialsApiEndpoint.deleteTechnologies(slug),
      );
      return res.data;
    },
  });
};

export const useGetAllTechnologiesWithoutPage = () => {
  return useQuery({
    queryKey: [tutorialsQueriesEndpoint.getAllTechnologiesWithoutPage],

    queryFn: async () => {
      const res = await APIAxios.get(
        tutorialsApiEndpoint.getAllTechnologiesWithoutPage,
      );
      return res.data;
    },
  });
};
