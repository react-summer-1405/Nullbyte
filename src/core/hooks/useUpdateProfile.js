import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUserDetails } from "../service/Get";

export default function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserDetails,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["userDetails"],
      });
    },
  });
}