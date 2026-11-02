import { useQuery } from "@tanstack/react-query";
import { getUserDetails } from "../service/Get";

export default function useProfile() {
  return useQuery({
    queryKey: ["userDetails"],
    queryFn: getUserDetails,
  });
}