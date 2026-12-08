
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Range from "../../../courses/content/courseFilter/range/Range";
import { useUserInfo } from "../../../../../core/hooks/useUserInfo";
import useCourses from "../../../../../core/hooks/useCourses";
import { useDispatch, useSelector } from "react-redux";
import { setRowsOfPage } from "../../../../store/courses/CoursesStateManagment";
import useNews from "../../../../../core/hooks/useNews";
import { useNavigate } from "react-router-dom";
import convertDate from "../../../../../core/hooks/changeDate/ConvertDate";
import convertDate2 from "../../../../../core/hooks/changeDate/ConvertDate2";
import PanelSearch from "../../../../molecule/panelSearch/PanelSearch";

const Dashboard = ({ courseCount, courseReserved, watchTime }) => {
  const { t, i18n } = useTranslation("panelContent");
  const direction = i18n.dir(i18n.language);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setRowsOfPage({ key: "RowsOfPage", value: 5 }));
  }, []);

  const navigate = useNavigate();
  const min = 0;
  const max = 10000000;
  const step = 100000;

  const info = [
    [courseCount, "bg-[#03DE82]", t("content.stats.myCourses")],
    [courseReserved, "bg-[#FFCC3E]", t("content.stats.reserved")],
    [watchTime, "bg-[#037676]", t("content.stats.watchTime")],
  ];

  const [minPrice, setminPrice] = useState(0);
  const [maxPrice, setmaxPrice] = useState(10000000);

  convertDate2("2026-09-21");

  const handleMin = (price) => {
    setminPrice(Math.min(Number(price.target.value), maxPrice - step));
    dispatch(setRowsOfPage({ key: "CostDown", value: minPrice }));
  };

  const handleMax = (price) => {
    setmaxPrice(Math.max(Number(price.target.value), minPrice + step));
    dispatch(setRowsOfPage({ key: "CostUp", value: maxPrice }));
  };

  const minPercent = ((minPrice - min) / (max - min)) * 100;
  const maxPercent = ((maxPrice - min) / (max - min)) * 100;

  const {
    data,
    isLoading: isUserLoading,
    isFetching: isUserFetching,
  } = useUserInfo();

  const params = useSelector((state) => state.params);

  const {
    data: courses,
    isLoading: isCoursesLoading,
    isFetching: isCoursesFetching,
  } = useCourses(params);

  const {
    data: news,
    isLoading: isNewsLoading,
    isFetching: isNewsFetching,
  } = useNews(1);

  const showSkeleton =
    isUserLoading ||
    isUserFetching ||
    isCoursesLoading ||
    isCoursesFetching ||
    isNewsLoading ||
    isNewsFetching;

  const newsData = news?.news ?? [];
  const newNewsData = newsData.slice(7);

  const course = courses?.courseFilterDtos ?? [];

  const handleSearch = (value) => {
    dispatch(setRowsOfPage({ key: "Query", value }));
  };

  console.log(course);

  return (
    <div className="w-full flex flex-col gap-7" dir={direction}>
      <div className="flex max-[700px]:flex-wrap justify-between items-center gap-10 max-[700px]:gap-2">
        <h1 className="flex flex-col font-bold text-[32px] max-[700px]:text-[26px] text-text-form w-full p-5 gap-1">
          {showSkeleton ? (
            <span className="block h-8 w-20 rounded-md bg-[#E4E4E4] animate-pulse" />
          ) : (
            t("content.greeting")
          )}

          <h1>
            {showSkeleton ? (
              <span className="block h-8 w-44 rounded-md bg-[#E4E4E4] animate-pulse" />
            ) : (
              data?.fName || t("content.newUser")
            )}
          </h1>
        </h1>

        {info.map((value, index) => {
          return (
            <div
              key={index}
              className="w-full min-w-auto h-29 flex justify-start gap-3 items-center flex-row bg-header-background drop-shadow-2xl rounded-xl p-5"
            >
              <div className={`w-16 h-16 ${value[1]} rounded-xl`} />

              <div className="flex w-27 h-16 justify-center items-center flex-col">
                {showSkeleton ? (
                  <div className="flex flex-col items-center gap-3">
                    <span className="h-4 w-20 rounded-md bg-[#E4E4E4] animate-pulse" />
                    <span className="h-7 w-16 rounded-md bg-[#E4E4E4] animate-pulse" />
                  </div>
                ) : (
                  <>
                    <label className="text-[#A6A6A6] text-[20px]">
                      {value[2]}
                    </label>

                    <p className="text-primary-default text-[32px] tracking-wider">
                      {value[0]}
                    </p>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-4 max-[700px]:flex-wrap justify-center">
        <div className="w-full h-auto bg-header-background flex flex-col p-3 justify-items-center drop-shadow-2xl gap-3 rounded-3xl">
          <h2 className="font-bold text-text-form text-[20px]">
            {showSkeleton ? (
              <span className="block h-5 w-44 rounded-md bg-[#E4E4E4] animate-pulse" />
            ) : (
              t("content.latestNews")
            )}
          </h2>

          {showSkeleton ? (
            <div className="flex flex-col gap-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="flex h-8 justify-between w-full items-center border-b border-dashed border-[#B5B5B5]"
                >
                  <span className="h-3 w-80 rounded-md bg-[#E4E4E4] animate-pulse" />
                  <span className="h-3 w-20 rounded-md bg-[#E4E4E4] animate-pulse" />
                </div>
              ))}
            </div>
          ) : (
            newNewsData.map((value) => {
              return (
                <div className="" key={value.id}>
                  <div className="flex h-8 justify-between w-full h items-center border-b border-dashed border-[#B5B5B5]">
                    <h3 className="text-[14px] text-[#4F4F4F] dark:text-white">
                      {value.title}
                    </h3>

                    <span className="text-[13px] text-[#838383]">
                      {convertDate(value.updateDate.split("T")[0])}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="max-[700px]:order-first rounded-3xl p-3 flex justify-center flex-col gap-5 items-center bg-header-background drop-shadow-2xl w-90 h-70">
          <h3 className="text-text-form text-[20px]">
            {showSkeleton ? (
              <span className="block h-5 w-36 rounded-md bg-[#E4E4E4] animate-pulse" />
            ) : (
              t("content.profileCompletion")
            )}
          </h3>

          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg
              width="142"
              height="142"
              viewBox="0 0 100 100"
              className="transform rotate-[-90deg]"
            >
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="#e5e7eb"
                strokeWidth="8"
                fill="none"
              />

              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray="300"
                strokeDashoffset={
                  showSkeleton
                    ? 300
                    : 300 - data?.profileCompletionPercentage * 3
                }
                strokeLinecap="round"
                className="text-primary-default transition-all duration-500"
              />
            </svg>

            {showSkeleton ? (
              <span className="absolute h-6 w-12 rounded-md bg-[#E4E4E4] animate-pulse" />
            ) : (
              <span className="absolute text-primary-default font-bold text-[32px]">
                {`${data?.profileCompletionPercentage}%`}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="w-full h-auto gap-7 p-4 flex flex-col bg-header-background drop-shadow-2xl rounded-3xl">
        <div className="flex justify-between gap-5 max-[700px]:flex-wrap">
          <PanelSearch onChange={handleSearch} />

          <div>
            {showSkeleton ? (
              <span className="block h-4 w-16 rounded-md bg-[#E4E4E4] animate-pulse mb-3" />
            ) : (
              <label className="text-text-form">
                {t("content.price")}
              </label>
            )}

            {showSkeleton ? (
              <div className="flex flex-col gap-3">
                <span className="block h-3 w-52 rounded-md bg-[#E4E4E4] animate-pulse" />

                <div className="flex justify-between">
                  <span className="block h-3 w-20 rounded-md bg-[#E4E4E4] animate-pulse" />
                  <span className="block h-3 w-20 rounded-md bg-[#E4E4E4] animate-pulse" />
                </div>
              </div>
            ) : (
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
            )}
          </div>
        </div>

        <div>
          <div className="flex flex-col gap-4 items-center w-full">
            {showSkeleton ? (
              Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center w-full"
                >
                  <span className="h-7 w-30 rounded-md bg-[#E4E4E4] animate-pulse" />

                  <span className="h-6 w-70 rounded-md bg-[#E4E4E4] animate-pulse" />

                  <span className="h-5 w-35 rounded-md bg-[#E4E4E4] animate-pulse" />

                  <span className="h-5 w-32 rounded-md bg-[#E4E4E4] animate-pulse" />

                  <span className="h-6 w-24 rounded-md bg-[#E4E4E4] animate-pulse" />

                  <div className="border border-[#B5B5B5] w-10 h-10 rounded-full flex justify-center items-center bg-white">
                    <span className="h-5 w-5 rounded-full bg-[#E4E4E4] animate-pulse" />
                  </div>
                </div>
              ))
            ) : (
              course.map((value) => {
                return (
                  <div
                    className="flex justify-between items-start w-full p-2 shadow-[0px_4px_10px_0px_#00000010] rounded-[20px]"
                    key={value.courseId}
                  >
                    <div className="flex justify-between w-full max-[700px]:flex-col max-[700px]:gap-5">
                      <p className="flex justify-start text-text-form h-7 line-clamp-1 w-30 text-[20px] font-bold">
                        {value.title}
                      </p>

                      <p className="flex justify-start text-text-describe w-70 h-6 line-clamp-1 text-[16px] max-[700px]:hidden">
                        {value.miniDescribe}
                      </p>

                      <p className="flex justify-start text-text-form w-35 text-[16px] max-[700px]:text-[14px]">
                        {value.teacherName}
                      </p>

                      <p
                        dir="rtl"
                        className="text-text-form w-32 text-[16px] max-[700px]:hidden"
                      >
                        {convertDate2(value.startTime.split("T")[0])}
                      </p>

                      <p className="w-45 text-primary-default text-[20px] max-[700px]:text-[16px]">
                        {`${value.cost} ${t("content.currency")}`}
                      </p>
                    </div>

                    <div
                      onClick={() => {
                        navigate(`/course/${value.courseId}`);
                      }}
                      className="border border-[#B5B5B5] w-10 h-10 rounded-full flex justify-center items-center bg-white cursor-pointer"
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
                          stroke="#909090"
                        />
                        <path
                          d="M15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12Z"
                          strokeWidth="1.5"
                          stroke="#909090"
                        />
                      </svg>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
