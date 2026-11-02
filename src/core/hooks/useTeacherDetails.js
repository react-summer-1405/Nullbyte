import { useQuery } from "@tanstack/react-query";
import { getteacherDetails } from "../service/Get";

export const useTeacherDetails = (id) => {
  return useQuery({
    queryKey: ["teacherDetails"],
    queryFn: () => getteacherDetails(id),
  });
};
