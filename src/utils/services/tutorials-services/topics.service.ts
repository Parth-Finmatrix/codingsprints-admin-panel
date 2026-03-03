import APIAxios from "@/utils/auth/axios";
import { tutorialsApiEndpoint } from "@/utils/Endpoints/ApiEndpoint/tutorials.apiendpoint";
import { tutorialsQueriesEndpoint } from "@/utils/Endpoints/QueryEndpoint/tutorials.queries";
import { TopicFormValues } from "@/utils/schema/topic.schema";
import { TopicsQueryTypes } from "@/utils/types/tutorials.Types";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useGetAllTopics = ({
  page,
  limit,
  search,
  sortBy,
  sortOrder,
  sectionSlug,
  technologySlug,
  categorySlug,
}: TopicsQueryTypes) => {
  return useQuery({
    queryKey: [
      tutorialsQueriesEndpoint.getAllTopics,
      page,
      limit,
      search,
      sortBy,
      sortOrder,
      sectionSlug,
      technologySlug,
      categorySlug,
    ],
    queryFn: async () => {
      const res = await APIAxios.get(
        tutorialsApiEndpoint.getAllTopics({
          sectionSlug,
          technologySlug,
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

export const useGetSingleTopics = (slug: string) => {
  return useQuery({
    queryKey: [tutorialsQueriesEndpoint.getSingleTopics],
    queryFn: async () => {
      const res = await APIAxios.get(
        tutorialsApiEndpoint.getSingleTopics(slug),
      );
      return res.data;
    },
  });
};

export const useCreateTopics = () => {
  return useMutation({
    mutationKey: [tutorialsQueriesEndpoint.createTopics],
    mutationFn: async (data: TopicFormValues) => {
      const details = {
        ...data,
        tags: data?.tags?.split(","),
      };
      const res = await APIAxios.post(
        tutorialsApiEndpoint.createTopics,
        details,
      );
      return res.data;
    },
  });
};

export const useUpdateTopics = (slug: string) => {
  return useMutation({
    mutationKey: [tutorialsQueriesEndpoint.updateTopics],
    mutationFn: async (data: TopicFormValues) => {
      const details = {
        ...data,
        tags: data?.tags?.split(","),
      };

      const res = await APIAxios.put(
        tutorialsApiEndpoint.updateTopics(slug),
        details,
      );
      return res.data;
    },
  });
};

export const useDeleteTopics = () => {
  return useMutation({
    mutationKey: [tutorialsQueriesEndpoint.deleteTopics],
    mutationFn: async (slug: string) => {
      const res = await APIAxios.delete(
        tutorialsApiEndpoint.deleteTopics(slug),
      );
      return res.data;
    },
  });
};

export const useGetAllTopicsWithoutPage = () => {
  return useQuery({
    queryKey: [tutorialsQueriesEndpoint.getAllTopicsWithoutPage],

    queryFn: async () => {
      const res = await APIAxios.get(
        tutorialsApiEndpoint.getAllTopicsWithoutPage,
      );
      return res.data;
    },
  });
};
