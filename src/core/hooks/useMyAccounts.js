
import { useQuery } from "@tanstack/react-query";
import { getMyAccounts } from "../service/Get";

const useMyAccounts = () => {
  return useQuery({
    queryKey: ["myAccounts"],
    queryFn: getMyAccounts,
    staleTime: 60000,
  });
};

export default useMyAccounts;
