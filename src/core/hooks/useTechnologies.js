import { useQuery } from "@tanstack/react-query";
import { getTechnologies } from "../service/Get";

export default function useTechnologies() {
  return useQuery({
    queryKey: ["technologies"],
    queryFn: getTechnologies,
    staleTime: 60 * 1000,
  });
}