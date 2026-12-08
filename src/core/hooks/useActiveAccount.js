import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activeAccount } from "../service/Post";

const useActiveAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: activeAccount,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["myAccounts"],
      });
    },
  });
};

export default useActiveAccount;