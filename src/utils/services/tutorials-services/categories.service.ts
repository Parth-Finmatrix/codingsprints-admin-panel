import APIAxios from "@/utils/auth/axios";
import { tutorialsApiEndpoint } from "@/utils/Endpoints/ApiEndpoint/tutorials.apiendpoint";
import { tutorialsQueriesEndpoint } from "@/utils/Endpoints/QueryEndpoint/tutorials.queries";
import { CategoryFormValues } from "@/utils/schema/category.schema";
import { CategoryQueryTypes } from "@/utils/types/tutorials.Types";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useGetAllCategories = ({
  page,
  limit,
  search,
  sortBy,
  sortOrder,
}: CategoryQueryTypes) => {
  return useQuery({
    queryKey: [
      tutorialsQueriesEndpoint.getAllCategories,
      page,
      limit,
      search,
      sortBy,
      sortOrder,
    ],
    queryFn: async () => {
      const res = await APIAxios.get(
        tutorialsApiEndpoint.getAllCategories({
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

export const useGetAllCategoriesWithoutPage = () => {
  return useQuery({
    queryKey: [tutorialsQueriesEndpoint.getAllCategories],

    queryFn: async () => {
      const res = await APIAxios.get(
        tutorialsApiEndpoint.getAllCategoriesWithoutPage,
      );
      return res.data;
    },
  });
};

export const useGetSingleCategories = (slug: string) => {
  console.log("slug =>", slug);
  return useQuery({
    queryKey: [tutorialsQueriesEndpoint.getSingleCategories],
    queryFn: async () => {
      const res = await APIAxios.get(
        tutorialsApiEndpoint.getSingleCategories(slug),
      );
      return res.data;
    },
  });
};

export const useCreateCategories = () => {
  return useMutation({
    mutationKey: [tutorialsQueriesEndpoint.createCategories],
    mutationFn: async (data: CategoryFormValues) => {
      const res = await APIAxios.post(
        tutorialsApiEndpoint.createCategories,
        data,
      );
      return res.data;
    },
  });
};

export const useUpdateCategoriesMutate = (slug: string) => {
  return useMutation({
    mutationKey: [tutorialsQueriesEndpoint.updateCategories],
    mutationFn: async (data: CategoryFormValues) => {
      const res = await APIAxios.put(
        tutorialsApiEndpoint.updateCategories(slug),
        data,
      );
      return res.data;
    },
  });
};

export const useDeleteCategories = () => {
  return useMutation({
    mutationKey: [tutorialsQueriesEndpoint.deleteCategories],
    mutationFn: async (slug: string) => {
      const res = await APIAxios.delete(
        tutorialsApiEndpoint.deleteCategories(slug),
      );
      return res.data;
    },
  });
};
