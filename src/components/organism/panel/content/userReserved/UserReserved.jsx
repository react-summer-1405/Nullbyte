import PanelSearch from "../../../../molecule/panelSearch/PanelSearch";
import Range from "../../../courses/content/courseFilter/range/Range";
import { useState } from "react";
import Button from "../../../../atom/button/Button";
import { useNavigate } from "react-router-dom";
import PanelCard from "../../../../molecule/panelCard/PanelCard";
import {
  useCourses,
  useUserCourseReserved,
} from "../../../courses/content/hooks/Usecourses";
import toast from "react-hot-toast";
import { DeleteUserCourseReserved } from "../../../../../core/service/Delete";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Pagination from "../../../../molecule/Pagination/Pagination";
const UserReserved = () => {
  const navigate = useNavigate();
  const min = 0;
  const max = 10000000;
  const step = 100000;
  const [minPrice, setminPrice] = useState(0);
  const [maxPrice, setmaxPrice] = useState(10000000);
  const [text, setText] = useState("");
  const minPercent = ((minPrice - min) / (max - min)) * 100;
  const maxPercent = ((maxPrice - min) / (max - min)) * 100;
  const handleMin = (price) => {
    setminPrice(Math.min(Number(price.target.value), maxPrice - step));
  };

  const handleMax = (price) => {
    setmaxPrice(Math.max(Number(price.target.value), minPrice + step));
  };
  const queryClient = useQueryClient();

  const { data, isLoading } = useUserCourseReserved();
  const { data: course } = useCourses();
  const courses = course?.courseFilterDtos ?? [];

  const handleDescribe = (id) => {
    const response = courses.find((value) => value.courseId == id);
    return response?.miniDescribe ?? "";
  };
  const handleCost = (id) => {
    const response = courses.find((value) => value.courseId == id);
    return response?.cost ?? [];
  };
  const showSkeleton = isLoading;
  const response = data ?? [];

  const { mutate } = useMutation({
    mutationKey: ["deleteReserved"],
    mutationFn: (id) => DeleteUserCourseReserved(id),
  });

  const handleDelete = (id) => {
    mutate(
      { id },
      {
        onSuccess: () => {
          toast.success("دوره مورد نظر با موفقیت حذف شد");
          queryClient.invalidateQueries({ queryKey: ["courseReserved"] });
        },
        onError: () => {
          console.log(id);
        },
      },
    );
  };

  const filtered = response.filter((value) => {
    const matchText = (value.courseName ?? "")
      .toLowerCase()
      .includes(text.trim().toLowerCase());
    const cost = Number(handleCost(value.courseId)) || 0;
    const matchPrice = cost >= minPrice && cost <= maxPrice;
    return matchText && matchPrice;
  });

  return (
    <div className="w-full  flex border flex-col gap-9">
      <h1 className="font-bold text-[32px] text-text-form ">رزرو های من</h1>
      <div className="w-full h-174  flex flex-col gap-5 rounded-2xl bg-header-background drop-shadow-2xl rounde-2xl p-5 ">
        <div className="flex justify-between max-[500px]:flex-col items-center gap-30 max-[500px]:gap-5">
          <PanelSearch onChange={setText} />
          <Range
            min={min}
            max={max}
            minPercent={minPercent}
            maxPercent={maxPercent}
            minPrice={minPrice}
            maxPrice={maxPrice}
            step={step}
            handleMax={handleMax}
            handleMin={handleMin}
          />
        </div>
        <div>
          {showSkeleton ? (
            <div className="flex flex-col gap-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="flex h-[70px] w-full items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-[60px] w-[90px] shrink-0 animate-pulse rounded-xl bg-[#E4E4E4]" />

                    <div className="flex flex-col gap-3">
                      <div className="h-4 w-[190px] animate-pulse rounded-md bg-[#E4E4E4]" />
                      <div className="h-3 w-[260px] animate-pulse rounded-md bg-[#E4E4E4]" />
                      <div className="h-3 w-[120px] animate-pulse rounded-md bg-[#E4E4E4]" />
                    </div>
                  </div>

                  <div className="h-10 w-[72px] shrink-0 animate-pulse rounded-full bg-[#E4E4E4]" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col justify-center items-center gap-15 relative top-20">
              <p className="text-[32px] font-bold text-text-form ">
                شما دوره ای ندارید
              </p>
              <Button
                onClick={() => navigate("/courses")}
                className={
                  "text-[20px] text-white bg-primary-default rounded-full  "
                }
              >
                <p>مشاهده لیست دوره ها</p>
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filtered.map((value) => {
                return (
                  <div className="flex justify-between  items-center">
                    <PanelCard
                      title={value.courseName}
                      miniDescribe={handleDescribe(value.courseId)}
                      teacherName={value.teacher}
                      text={"شروع یادگیری"}
                      imgUrl={value.image}
                      price={handleCost(value.courseId)}
                    />
                    <div className="w-18 flex gap-2 h-10   p-2  justify-center items-center mx-2 border bg-header-background border-neutral-300 rounded-full ">
                      <div>
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M21.544 11.045C21.848 11.4713 22 11.6845 22 12C22 12.3155 21.848 12.5287 21.544 12.955C20.1779 14.8706 16.6892 19 12 19C7.31078 19 3.8221 14.8706 2.45604 12.955C2.15201 12.5287 2 12.3155 2 12C2 11.6845 2.15201 11.4713 2.45604 11.045C3.8221 9.12944 7.31078 5 12 5C16.6892 5 20.1779 9.12944 21.544 11.045Z"
                            stroke-width="1.5"
                            stroke="#909090 "
                          />
                          <path
                            d="M15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12Z"
                            stroke-width="1.5"
                            stroke="#909090"
                          />
                        </svg>
                      </div>
                      <div
                        className="cursor-pointer"
                        onClick={() => {
                          handleDelete(value.id);
                          console.log(value.id);
                        }}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="text-danger-default"
                        >
                          <path
                            d="M19 5L5 19M5 5L19 19"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke="currentColor"
                          />
                        </svg>{" "}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <Pagination totalPages={1} currentPage={1} />
    </div>
  );
};

export default UserReserved;
