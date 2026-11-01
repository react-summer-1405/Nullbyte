import { useQuery } from "@tanstack/react-query";
import { getUserInfo } from "../service/Get";

export const useUserInfo = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: getUserInfo,
  });
};
