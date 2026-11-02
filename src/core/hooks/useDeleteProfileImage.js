import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProfileImage } from "../service/Get";

export default function useDeleteProfileImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProfileImage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["userDetails"],
      });
    },
  });
}