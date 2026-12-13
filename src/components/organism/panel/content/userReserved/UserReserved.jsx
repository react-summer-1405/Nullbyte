import PanelSearch from "../../../../molecule/panelSearch/PanelSearch";
import Range from "../../../courses/content/courseFilter/range/Range";
import { useState } from "react";
import Button from "../../../../atom/button/Button";
import { useNavigate } from "react-router-dom";
import PanelCard from "../../../../molecule/panelCard/PanelCard";
import { useUserCourseReserved } from "../../../courses/content/hooks/Usecourses";
import toast from "react-hot-toast";
import { DeleteUserCourseReserved } from "../../../../../core/service/Delete";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import Pagination from "../../../../molecule/Pagination/Pagination";

const CustomButton = ({ accept }) => {
  return (
    <Button
      theme={"light_default_primary"}
      className={
        "w-36 flex justify-center text-header-background font-bold items-center bg-primary-default h-11 rounded-full  max-[500px]:hidden "
      }
      disabled={!accept}
    >
      {accept ? "پرداخت دوره" : "در انتظار تائید"}
    </Button>
  );
};

const UserReserved = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);

  const { t, i18n } = useTranslation("panelContent");
  const direction = i18n.dir(i18n.language);

  const min = 0;
  const max = 10000000;
  const step = 100000;

  const [minPrice, setminPrice] = useState(0);
  const [maxPrice, setmaxPrice] = useState(10000000);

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

  const showSkeleton = isLoading;
  const response = data ?? [];

  console.log("responseReserved:", response);
  const { mutate } = useMutation({
    mutationKey: ["deleteReserved"],
    mutationFn: (id) => DeleteUserCourseReserved(id),
  });

  const handleDelete = (id) => {
    const loading = toast.loading("درحال حذف دوره مورد نظر");
    mutate(
      { id },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(
            t("content.userReserved.success"),
            response.data.message,
          );
          queryClient.invalidateQueries({ queryKey: ["courseReserved"] });
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(error.response.data.message);
        },
      },
    );
  };

  return (
    <div className="w-full  flex flex-col gap-6" dir={direction}>
      <h1 className="font-bold text-[32px] text-text-form">
        {t("content.userReserved.title")}
      </h1>

      <div className="w-full  h-240 flex flex-col gap-4 rounded-2xl bg-header-background drop-shadow-2xl rounde-2xl p-2">
        <div className="flex justify-between max-[500px]:flex-col items-center gap-30 max-[500px]:gap-5 m-5">
          <PanelSearch />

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
          ) : response.length === 0 ? (
            <div className="flex flex-col justify-center items-center gap-15 relative top-20">
              <p className="text-[32px] font-bold text-text-form">
                {t("content.userReserved.empty")}
              </p>

              <Button
                onClick={() => navigate("/courses")}
                className="text-[20px] text-white bg-primary-default rounded-full"
              >
                <p>{t("content.userReserved.viewCourses")}</p>
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {response.map((value) => {
                return (
                  <div
                    key={value.id}
                    className="flex justify-between items-center gap-2 p-5 shadow-[0px_4px_20px_0px_#00000030] rounded-[20px]"
                  >
                    <PanelCard
                      title={value.courseName}
                      miniDescribe={value.miniDescribe}
                      teacherName={value.teacher}
                      text={t("content.userReserved.startLearning")}
                      imgUrl={value.image}
                      isButton={false}
                      customButton={<CustomButton accept={value.accept} />}
                    />

                    <div className="flex max-[500px]:flex-col gap-2 p-2 justify-center items-center bg-header-background border border-neutral-300 rounded-full">
                      <div
                        className="cursor-pointer"
                        onClick={() => {
                          navigate(`/course/${value.courseId}`);
                        }}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M21.544 11.045C21.848 11.4713 22 11.6845 22 12C22 12.3155 21.848 12.5287 21.544 12.955C20.1779 14.8706 16.6892 19 12 19C7.31078 19 3.8221 14.8706 2.45604 12.955C2.15201 12.5287 2 12.3155 2 12C2 11.6845 2.15201 11.4713 2.45604 11.045C3.8221 9.12944 7.31078 5 12 5C16.6892 5 20.1779 9.12944 21.544 11.045Z"
                            strokeWidth="1.5"
                            stroke="#909090 "
                          />
                          <path
                            d="M15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12Z"
                            strokeWidth="1.5"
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
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            stroke="currentColor"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <div>
        <div>
          <Pagination
            currentPage={currentPage}
            totalPages={1}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default UserReserved;
