import { useQuery } from "@tanstack/react-query";
import { getUserPaylist } from "../service/Get";

export const useUserPaylist = () => {
  return useQuery({
    queryKey: ["userPaylist"],
    queryFn: getUserPaylist,
  });
};
