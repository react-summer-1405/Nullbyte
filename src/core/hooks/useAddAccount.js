
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addAccount } from "../service/Post";

const useAddAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addAccount,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["myAccounts"],
      });
    },
  });
};

export default useAddAccount;
