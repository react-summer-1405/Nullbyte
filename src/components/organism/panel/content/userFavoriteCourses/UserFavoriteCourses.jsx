
import PanelSearch from "../../../../molecule/panelSearch/PanelSearch";
import { useEffect, useState } from "react";
import Range from "../../../courses/content/courseFilter/range/Range";
import PanelCard from "../../../../molecule/panelCard/PanelCard";
import Button from "../../../../atom/button/Button";
import { useNavigate } from "react-router-dom";
import { useUserFavoriteCourses } from "../../../courses/content/hooks/Usecourses";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCourseFavorite } from "../../../../../core/service/Post";
import { useTranslation } from "react-i18next";

const UserFavoriteCourses = () => {
  const { t, i18n } = useTranslation("panelContent");
  const direction = i18n.dir(i18n.language);

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  const deleteFavoriteMutation = useMutation({
    mutationFn: deleteCourseFavorite,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["favoriteCourses"],
      });

      setMessage(t("content.favoriteCourses.success"));
    },

    onError: (error) => {
      console.log("Favorite Error:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });

      setMessage(t("content.favoriteCourses.error"));
    },
  });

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

  const { data, isLoading } = useUserFavoriteCourses();

  const showSkeleton = isLoading;
  const response = data?.favoriteCourseDto ?? [];

  return (
    <div dir={direction}>
      <h1 className="font-bold text-[32px] max-[600px]:text-[25px] text-text-form my-5">
        {t("content.favoriteCourses.title")}
      </h1>

      <div className="w-full h-auto flex flex-col gap-10 rounded-2xl bg-header-background drop-shadow-2xl rounde-2xl p-2">
        <div className="flex justify-between max-[500px]:flex-col items-center gap-30 max-[500px]:gap-5">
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
                {t("content.favoriteCourses.empty")}
              </p>

              <Button
                onClick={() => navigate("/courses")}
                className="text-[20px] text-white bg-primary-default rounded-full"
              >
                <p>{t("content.favoriteCourses.viewCourses")}</p>
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {response.map((value) => {
                return (
                  <div
                    key={value.favoriteId || value.id}
                    className="flex justify-between items-center gap-2 p-5 shadow-[0px_4px_20px_0px_#00000030] rounded-[20px]"
                  >
                    <PanelCard
                      title={value.courseTitle}
                      miniDescribe={value.course?.describe}
                      teacherName={value.teacheName}
                      text={t("content.favoriteCourses.startLearning")}
                      imgUrl={value.imageAddress}
                    />

                    <div className="flex max-[500px]:flex-col gap-2 p-2 justify-center items-center bg-header-background border border-neutral-300 rounded-full">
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
                            strokeWidth="1.5"
                            stroke="#909090"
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
                          const favoriteId = value.favoriteId || value.id;

                          if (
                            !favoriteId ||
                            deleteFavoriteMutation.isPending
                          ) {
                            if (!favoriteId) {
                              console.log(
                                "شناسه فیوریت دوره دریافت نشده است:",
                                value
                              );
                            }

                            return;
                          }

                          setMessage(t("content.favoriteCourses.loading"));

                          deleteFavoriteMutation.mutate(favoriteId);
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

      {message && (
        <p
          role="status"
          className="fixed top-[40px] left-1/2 z-50 -translate-x-1/2 rounded-2xl bg-white px-5 py-3 text-sm text-gray-800 shadow-lg"
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default UserFavoriteCourses;
