import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUserDetails } from "../service/Get";
import toast from "react-hot-toast";

export default function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserDetails,

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["userDetails"],
      });
      if (data.success == true) {
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    },
  });
}
