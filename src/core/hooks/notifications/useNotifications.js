import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getUnseenNotifications, seeNotification } from "../../service/Notifications";

export const useNotifications = () =>
  useQuery({
    queryKey: ["unseenNotifications"],
    queryFn: getUnseenNotifications,
    staleTime: 30000,
    refetchInterval: 60000,
    refetchOnWindowFocus: true,
    retry: 1,
  });

export const useSeeNotification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: seeNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["unseenNotifications"] });
    },
  });
};
