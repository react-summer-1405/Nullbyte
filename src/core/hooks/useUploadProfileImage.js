import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadProfileImage } from "../service/Get";

export default function useUploadProfileImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadProfileImage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["userDetails"],
      });
    },
  });
}