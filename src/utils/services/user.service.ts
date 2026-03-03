// services/user.service.ts
import { useQuery } from "@tanstack/react-query";
import APIAxios from "../auth/axios";
import { UserQueriesEndpoint } from "../Endpoints/QueryEndpoint/user.queries";
import { UserAPIEndpoint } from "../Endpoints/ApiEndpoint/user.apiendpoint";

export const useGetUserProfile = () => {
  return useQuery({
    queryKey: [UserQueriesEndpoint.getUserProfile],
    queryFn: async () => {
      const res = await APIAxios.get(UserAPIEndpoint.getUserProfile);
      return res.data;
    },
  });
};
