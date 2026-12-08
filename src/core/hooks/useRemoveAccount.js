import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeAccount } from "../service/Delete";

const useRemoveAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeAccount,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["myAccounts"],
      });
    },
  });
};

export default useRemoveAccount;