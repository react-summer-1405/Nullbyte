import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import useCourseDetails from "../../../../core/hooks/useCourseDetail/useCourseDetails";
import {
  addCourseLike,
  addCourseDissLike,
} from "../../../../core/service/Post";

export default function AboutCourse() {
  const { courseId } = useParams();
  const queryClient = useQueryClient();

  const [message, setMessage] = useState("");
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [cardImage, setCardImage] = useState("/javaScript.jpg");

  const {
    data: course,
    isLoading,
    isFetching,
    isError,
  } = useCourseDetails(courseId);

  const showSkeleton = isLoading || isFetching;

  const image = course?.imageAddress;

  useEffect(() => {
    setIsLiked(
      course?.currentUserLike === true ||
        course?.currentUserLike === "1" ||
        course?.currentUserLike === 1,
    );

    setIsDisliked(
      course?.currentUserDissLike === true ||
        course?.currentUserDissLike === "1" ||
        course?.currentUserDissLike === 1,
    );
  }, [course]);

  useEffect(() => {
    let isActive = true;
    const img = new Image();

    img.onload = () => {
      if (isActive) {
        setCardImage(image);
      }
    };

    img.onerror = () => {
      if (isActive) {
        setCardImage("/javaScript.jpg");
      }
    };

    if (image) {
      img.src = image;
    } else {
      setCardImage("/javaScript.jpg");
    }
    return () => {
      isActive = false;
    };
  }, [image]);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  const handleLike = async () => {
    try {
      await addCourseLike(courseId);

      setIsLiked(true);
      setIsDisliked(false);
      setMessage("✅ لایک با موفقیت ثبت شد.");

      await queryClient.invalidateQueries({
        queryKey: ["courseDetails", courseId],
      });
    } catch (error) {
      setMessage("ثبت لایک با خطا مواجه شد.");
      console.log("ثبت لایک با خطا مواجه شد", error);
    }
  };

  const handleDissLike = async () => {
    try {
      await addCourseDissLike(courseId);

      setIsDisliked(true);
      setIsLiked(false);
      setMessage("✅ دیسلایک با موفقیت ثبت شد.");

      await queryClient.invalidateQueries({
        queryKey: ["courseDetails", courseId],
      });
    } catch (error) {
      setMessage("ثبت دیسلایک با خطا مواجه شد.❌");
      console.log("ثبت دیسلایک با خطا مواجه شد", error);
    }
  };

  if (!showSkeleton && (isError || !course)) {
    return <p>دریافت اطلاعات دوره با خطا مواجه شد.</p>;
  }

  return (
    <section className="relative about-course h-full ml-0">
      <div className="relative w-full overflow-hidden rounded-2xl">
        <img
          className={`about-course__img ${showSkeleton ? "invisible" : ""}`}
          src={cardImage}
          alt="درباره دوره"
        />

        {showSkeleton && (
          <div className="absolute inset-0 bg-[#E4E4E4] animate-pulse" />
        )}

        {/* Like & Dislike */}
        <div className="absolute bottom-3 left-3 z-10 flex h-[53px] w-[175px] items-center gap-3">
          <div className="flex items-center justify-center gap-3">
            <img
              src={
                isLiked
                  ? "/CourseDetail/like-active.png"
                  : "/CourseDetail/like.png"
              }
              className="h-[40px] w-[40px] cursor-pointer dark:hidden"
              onClick={showSkeleton ? undefined : handleLike}
              alt="لایک"
            />

            <img
              src={
                isLiked
                  ? "/CourseDetail/like-dark-active.png"
                  : "/CourseDetail/like-dark.png"
              }
              className="hidden h-[40px] w-[40px] cursor-pointer dark:block"
              onClick={showSkeleton ? undefined : handleLike}
              alt="لایک"
            />

            {showSkeleton ? (
              <span className="h-4 w-5 rounded-md bg-[#E4E4E4] animate-pulse" />
            ) : (
              <p className="text-[20px] font-bold text-text">
                {course.likeCount ?? 0}
              </p>
            )}
          </div>

          <div className="flex items-center justify-center gap-3">
            <img
              src={
                isDisliked
                  ? "/CourseDetail/dislike-active.png"
                  : "/CourseDetail/dislike.png"
              }
              className="h-[40px] w-[40px] cursor-pointer dark:hidden"
              onClick={showSkeleton ? undefined : handleDissLike}
              alt="دیسلایک"
            />

            <img
              src={
                isDisliked
                  ? "/CourseDetail/dislike-dark-active.png"
                  : "/CourseDetail/dislike-dark.png"
              }
              className="hidden h-[40px] w-[40px] cursor-pointer dark:block"
              onClick={showSkeleton ? undefined : handleDissLike}
              alt="دیسلایک"
            />

            {showSkeleton ? (
              <span className="h-4 w-5 rounded-md bg-[#E4E4E4] animate-pulse" />
            ) : (
              <p className="text-[20px] font-bold text-text">
                {course.dissLikeCount ?? 0}
              </p>
            )}
          </div>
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
    </section>
  );
}
