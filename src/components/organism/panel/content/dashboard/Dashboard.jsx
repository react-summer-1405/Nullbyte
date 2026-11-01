import { Formik, Form } from "formik";
import InputAtom from "../../../../atom/codeInput/InputAtom";
import { useEffect, useState } from "react";
import Range from "../../../courses/content/courseFilter/range/Range";
import { useUserInfo } from "../../../../../core/hooks/useUserInfo";
import useCourses from "../../../../../core/hooks/useCourses";
import { useDispatch, useSelector } from "react-redux";
import { setRowsOfPage } from "../../../../store/courses/CoursesStateManagment";
import useNews from "../../../../../core/hooks/useNews";
import { useNavigate } from "react-router-dom";
import convertDate from "../../../../../core/hooks/changeDate/ConvertDate";
import convertDate2 from "../../../../../core/hooks/changeDate/ConvertDate2";

const Dashboard = ({ courseCount, courseReserved, watchTime }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setRowsOfPage({ key: "RowsOfPage", value: 5 }));
  }, []);
  const navigate = useNavigate();
  const min = 0;
  const max = 10000000;
  const step = 100000;
  const info = [
    [courseCount, "bg-[#03DE82]", "دوره های من"],
    [courseReserved, "bg-[#FFCC3E]", "رزرو شده"],
    [watchTime, "bg-[#037676]", "واچ تایم"],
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

  const { data } = useUserInfo();
  const params = useSelector((state) => state.params);

  const { data: courses } = useCourses(params);

  const { data: news } = useNews(1);
  const newsData = news?.news ?? [];
  const newNewsData = newsData.slice(7);

  const course = courses?.courseFilterDtos ?? [];
  const handleSearch = (value) => {
    dispatch(setRowsOfPage({ key: "Query", value }));
  };
  console.log(course);

  return (
    <div className="flex flex-col gap-7  ">
      <div className="flex justify-between items-center gap-7.5">
        <h1 className="font-bold text-[32px]  text-text-form ">{`سلام,${data?.fName ? data?.fName : " کاربر جدید"}`}</h1>
        {info.map((value) => {
          return (
            <div className="w-58 h-29 flex justify-center gap-3 items-center flex-row bg-header-background drop-shadow-2xl rounded-xl ">
              <div className={`w-16 h-16 ${value[1]}  rounded-xl `} />
              <div className="flex w-27 h-16  justify-center items-center  flex-col">
                <label className="text-[#A6A6A6] text-[20px] ">
                  {value[2]}
                </label>
                <p className="text-primary-default text-[32px] tracking-wider ">
                  {value[0]} 123
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex  gap-4 ">
        <div className=" w-193 h-71.5 bg-header-background flex flex-col p-3 justify-items-center drop-shadow-2xl gap-3  rounded-3xl ">
          <h2 className="font-bold text-text-form text-[20px] ">
            جدیدترین اخبار و مقالات
          </h2>

          {newNewsData.map((value) => {
            return (
              <div className=" ">
                <div className="flex h-8  justify-between w-187 h items-center border-b border-dashed border-[#B5B5B5]  ">
                  <h3 className="  text-[14px] text-[#4F4F4F] dark:text-white ">
                    {" "}
                    {value.title}{" "}
                  </h3>
                  <span className="text-[13px] text-[#838383] ">
                    {convertDate(value.updateDate.split("T")[0])}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <div
          className={`rounded-3xl p-3 flex justify-center  flex-col gap-5 items-center bg-header-background drop-shadow-2xl w-68.5 h-72`}
        >
          <h3 className="text-text-form text-[20px] ">پروفایل تکمیل شده</h3>

          <div class="relative w-36 h-36 flex items-center justify-center">
            <svg
              width="142"
              height="142"
              viewBox="0 0 100 100"
              class="transform rotate-[-90deg]"
            >
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="#e5e7eb"
                stroke-width="8"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="currentColor"
                stroke-width="8"
                fill="none"
                stroke-dasharray="300"
                stroke-dashoffset={300 - data?.profileCompletionPercentage * 3}
                stroke-linecap="round"
                class="text-primary-default transition-all duration-500"
              />
            </svg>
            <span class="absolute text-primary-default font-bold text-[32px]">{`${data?.profileCompletionPercentage}%`}</span>
          </div>
        </div>
      </div>
      <div className=" w-267.5 h-111 gap-7 p-4 flex flex-col bg-header-background drop-shadow-2xl rounded-3xl ">
        <div className="flex justify-between">
          <div className=" flex flex-col gap-3">
            <label className="flex   gap-3 ">
              <div>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-viewCard-icon"
                >
                  <path
                    d="M5.69922 17.8L0.749219 22.75"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke="currentColor"
                  />
                  <path
                    d="M2.95 10.65C2.95 5.18238 7.38238 0.75 12.85 0.75C18.3176 0.75 22.75 5.18238 22.75 10.65C22.75 16.1176 18.3176 20.55 12.85 20.55C7.38238 20.55 2.95 16.1176 2.95 10.65Z"
                    stroke-width="1.5"
                    stroke-linejoin="round"
                    stroke="currentColor"
                  />
                </svg>
              </div>
              <p className=" text-text-form text-[16px]">جستجو دوره</p>
            </label>
            <div className="w-74 h-10">
              <Formik>
                <Form>
                  <InputAtom
                    isOnchange={true}
                    onChange={(e) => {
                      handleSearch(e.target.value);
                      console.log("raw onChange arg:", e);
                    }}
                    placeholder={"جستجو کنید"}
                    className={
                      " outline-0  placeholder-form-text-timer p-3 w-74 h-10 rounded-2xl "
                    }
                  />
                </Form>
              </Formik>
            </div>
          </div>
          <div>
            <label className="text-text-form">قیمت</label>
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
        </div>
        <div>
          <div className="flex flex-col gap-4 items-center">
            {course.map((value) => {
              return (
                <div className="flex justify-between items-center   w-257.5  ">
                  <p className="text-text-form h-7 line-clamp-1 w-30 text-[20px] ">
                    {value.title}
                  </p>
                  <p className="text-text-describe w-70 h-6 line-clamp-1 text-[16px] ">
                    {value.miniDescribe}
                  </p>
                  <p className="text-text-form w-35 text-[16px] ">
                    {value.teacherName}
                  </p>
                  <p dir="rtl" className="text-text-form  w-32 text-[16px]">
                    {convertDate2(value.startTime.split("T")[0])}{" "}
                  </p>
                  <p className="text-text-form text-[20px] ">{`${value.cost} تومان`}</p>
                  <div
                    onClick={() => {
                      navigate(`/course/${value.courseId}`);
                    }}
                    className="border border-[#B5B5B5] w-10 h-10 rounded-full flex justify-center items-center bg-white  "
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
                        stroke-width="1.5"
                        stroke="#909090"
                      />
                      <path
                        d="M15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12Z"
                        stroke-width="1.5"
                        stroke="#909090"
                      />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
