import { useEffect, useState } from "react";
import StarRating from "../../../organism/courseDetail/sideBar/StarRating";
import Button from "../../../atom/button/Button";
import useCourseDetails from "../../../../core/hooks/useCourseDetail/useCourseDetails";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import {
  addCourseToReserved,
  setCourseRating,
}from "../../../../core/service/Post";
import { useQueryClient } from "@tanstack/react-query";
import Rating from "@mui/material/Rating";
import toast from "react-hot-toast";

export default function SideBar({ courseId }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedRating, setSelectedRating] = useState(0);
  const [hasRated, setHasRated] = useState(false);

  const {
    data: course,
    isLoading,
    isError,
  } = useCourseDetails(courseId);

  useEffect(() => {
    setSelectedRating(Number(course?.currentUserRateNumber ?? 0));
    setHasRated(Boolean(course?.currentUserSetRate));
  }, [course?.currentUserRateNumber, course?.currentUserSetRate]);

  const showSkeleton = isLoading;

  if (!showSkeleton && (isError || !course)) return null;

  const info = [
    ["دانشجویان", course?.studentCount ?? 0, "student"],
    [
      "وضعیت",
      course?.courseStatusName || course?.statusName || "نامشخص",
      "detail",
    ],
    [
      "شروع",
      course?.startTime
        ? new Date(course.startTime).toLocaleDateString("fa-IR")
        : "مشخص نشده",
      "start",
    ],
    [
      "پایان",
      course?.endTime
        ? new Date(course.endTime).toLocaleDateString("fa-IR")
        : "مشخص نشده",
      "end",
    ],
  ];

const { mutate, isPending } = useMutation({
  mutationFn: addCourseToReserved,
});

const handleReserved = (id) => {
  mutate(
    { courseId: id },
    {
      onSuccess: (res) => {
        const message =
          typeof res?.data === "string"
            ? res.data
            : res?.data?.message || "رزرو دوره با موفقیت انجام شد";

        toast.success(message);

        queryClient.invalidateQueries({
          queryKey: ["courseReserved"],
        });

        navigate("/userreserved");
      },

      onError: (error) => {
        toast.error(
          error?.response?.data?.message || "رزرو دوره با خطا مواجه شد.",
        );
      },
    },
  );
};

  const {
    mutate: submitRating,
    isPending: isRatingPending,
  } = useMutation({
    mutationFn: () => setCourseRating(courseId, selectedRating),

    onSuccess: () => {
      toast.success("امتیاز شما با موفقیت ثبت شد.");
      setHasRated(true);
    },

    onError: (error) => {
      const message = error?.response?.data?.message;

      if (message === "نظر شما قبلا ثبت شده است") {
        toast.error("شما قبلاً برای این دوره امتیاز ثبت کرده‌اید.");
        setHasRated(true);
        return;
      }

      toast.error(message || "ثبت امتیاز با خطا مواجه شد.");
    },
  });

  const handleSubmitRating = () => {
    if (selectedRating === 0) {
      toast.error("لطفاً ابتدا امتیاز خود را انتخاب کنید.");
      return;
    }

    if (hasRated || course?.currentUserSetRate) {
      toast.error("شما قبلاً برای این دوره امتیاز ثبت کرده‌اید.");
      return;
    }

    submitRating();
  };

  const rating = Number(course?.courseRate?.avg ?? course?.courseRate ?? 0);

  return (
    <section className="sticky top-5 z-51 shrink-0 flex h-auto flex-col gap-5 w-full">
      <div className="flex h-auto w-full flex-col items-start justify-center rounded-[20px] bg-form-background px-7 shadow-card">
        <h1 className="py-2 text-[20px] min-[2200px]:text-[30px] font-bold text-text">
          {showSkeleton ? (
            <span className="block h-5 w-32 animate-pulse rounded-md bg-[#E4E4E4] py-3" />
          ) : (
            course.title
          )}
        </h1>

        {info.map(([title, value, icon]) => (
          <div
            key={title}
            className="flex h-[70px] w-full items-center justify-between border-b border-[#e3e3e38d] "
          >
            <div className="flex items-center gap-2">
              <img
                src={`/CourseDetail/sidebar-${icon}.png`}
                alt={title}
                className="h-[30px] w-[30px] dark:hidden"
              />

              <img
                src={`/CourseDetail/sidebar-${icon}-dark.png`}
                alt={title}
                className="hidden h-[30px] w-[30px] dark:block"
              />

              {showSkeleton ? (
                <span className="h-4 w-16 animate-pulse rounded-md bg-[#E4E4E4]" />
              ) : (
                <p className="text-[14px] min-[2200px]:text-[20px] font-bold text-form-text-caption">
                  {title}
                </p>
              )}
            </div>

            {showSkeleton ? (
              <span className="h-4 w-16 animate-pulse rounded-md bg-[#E4E4E4]" />
            ) : (
              <p className="text-[14px] min-[2200px]:text-[20px]  text-text">{value}</p>
            )}
          </div>
        ))}

        <div className="ml-5 my-5 flex w-full items-center justify-between gap-3">
          <Button
            onClick={() => handleReserved(courseId)}
            theme="light_default_primary"
            className="!mx-0 !mb-0 !mt-0 w-[136px] min-[2000px]:w-[170px]  rounded-4xl p-[12px] text-[16px] min-[2200px]:text-[20px] font-semibold hover:bg-primary-hover"
          >
            {showSkeleton ? (
              <span className="block h-4 w-20 animate-pulse rounded-md bg-[#E4E4E4]" />
            ) : isPending ? (
              "درحال رزرو"
            ) : (
              "شروع یادگیری"
            )}
          </Button>

          <div className="flex items-center gap-2 ">
            {showSkeleton ? (
              <span className="h-5 w-20 animate-pulse rounded-md bg-[#E4E4E4]" />
            ) : (
              <>
                <p className="text-[22px] min-[2200px]:text-[33px]  font-bold text-form-price">
                  {course.cost?.toLocaleString()}
                </p>

                <p className="text-[20px] min-[2200px]:text-[33px]  font-semibold text-text">تومان</p>
              </>
            )}
          </div>
        </div>
      </div>

      <Link
        to={`/teacherdetails/${course?.teacherId}`}
        className={`block w-full ${showSkeleton ? "pointer-events-none" : ""}`}
      >
        <div className="flex h-[85px] min-[1800px]:py-15 w-full items-center rounded-[20px] bg-form-background px-7 shadow-card transition-all duration-300 hover:scale-[1.02]">
          {showSkeleton ? (
            <div className="h-[64px] w-[64px] shrink-0 animate-pulse rounded-full bg-[#E4E4E4]" />
          ) : (
            <img
              src="/images/Profile(1).png"
              alt="تصویر مدرس"
              className="h-[64px] w-[64px] rounded-full object-cover"
            />
          )}

          <div className="mr-[10px] flex flex-col gap-2 ">
            {showSkeleton ? (
              <>
                <span className="h-5 w-32 animate-pulse rounded-md bg-[#E4E4E4]" />
                <span className="h-4 w-20 animate-pulse rounded-md bg-[#E4E4E4]" />
              </>
            ) : (
              <>
                <p className="text-[20px] min-[2200px]:text-[30px]  font-bold text-text">
                  {course.teacherName || "مدرس دوره"}
                </p>

                <p className="text-[16px] min-[2200px]:text-[20px]  font-bold text-form-text-caption">
                  @teacher
                </p>
              </>
            )}
          </div>
        </div>
      </Link>

      <div className="flex h-[85px] min-[1800px]:py-15 w-full flex-col justify-center gap-2 rounded-[20px] bg-form-background px-5 shadow-card">
        {showSkeleton ? (
          <span className="h-5 w-40 animate-pulse rounded-md bg-[#E4E4E4]" />
        ) : (
          <p className="text-lg min-[2200px]:text-[26px]  font-bold text-text">رضایت کاربران از دوره</p>
        )}

        <div className="flex w-full items-center justify-between gap-2">
          <StarRating rating={showSkeleton ? 5 : rating} />

          {showSkeleton ? (
            <span className="h-4 w-16 animate-pulse rounded-md bg-[#E4E4E4]" />
          ) : (
            <p className="text-[16px] min-[2200px]:text-[20px]  text-form-text-caption">
              {Number(rating.toFixed(1))} امتیاز
            </p>
          )}
        </div>
      </div>

      <div className="flex h-auto w-full flex-col gap-4 rounded-[20px] bg-form-background p-5 shadow-card">
        <p className="text-lg font-bold text-text">امتیاز شما به این دوره</p>

        <div className="flex flex-row justify-center items-center gap-10">
          <div dir="ltr">
            <Rating
              value={selectedRating}
              precision={0.1}
              size="large"
              onChange={(event, newValue) => setSelectedRating(newValue ?? 0)}
              readOnly={Boolean(hasRated || course?.currentUserSetRate)}
              sx={{
                fontSize: 30,
                "& .MuiRating-iconFilled": { color: "#FACC15" },  
                "& .MuiRating-iconEmpty": { color: "#D1D5DB" },  
                "& .MuiRating-iconHover": { color: "#FACC15" },   
              }}
            />
          </div>

          <p className="text-[18px] min-[2200px]:text-[20px] font-bold text-form-text-caption">
            {Number(selectedRating.toFixed(2))} از 5
          </p>
        </div>

        <Button
          onClick={handleSubmitRating}
          disabled={
            isRatingPending ||
            hasRated ||
            course?.currentUserSetRate
          }
          theme="light_default_primary"
          className="!mx-0 !mb-0 !mt-0 w-full rounded-4xl  p-[12px] text-[16px] min-[2200px]:text-[20px]  font-semibold hover:bg-primary-hover"
        >
          {isRatingPending
            ? "در حال ثبت..."
            : hasRated || course?.currentUserSetRate
              ? "امتیاز شما ثبت شده"
              : "ثبت امتیاز"}
        </Button>
      </div>

      <div className="mb-10 hidden flex-col gap-5 max-[800px]:flex">
        {showSkeleton ? (
          <>
            <span className="h-6 w-40 animate-pulse rounded-md bg-[#E4E4E4]" />
            <span className="h-4 w-full animate-pulse rounded-md bg-[#E4E4E4]" />
          </>
        ) : (
          <>
            <p className="text-[20px] font-bold text-text-h1 min-[641px]:text-[24px]">
              {course.title}
            </p>

            <p className="text-[16px] font-normal text-form-text-caption">
              {course.miniDescribe}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
