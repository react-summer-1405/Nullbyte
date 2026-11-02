import { useMutation, useQueryClient } from "@tanstack/react-query";
import { selectProfileImage } from "../service/Get";

export default function useSelectProfileImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: selectProfileImage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["userDetails"],
      });
    },
  });
}