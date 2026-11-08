
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import { getUserFavoriteCourse } from "../../../../core/service/Get";
import useCourseDetails from "../../../../core/hooks/useCourseDetail/useCourseDetails";

import {
  addCourseLike,
  addCourseDissLike,
  addCourseFavorite,
  deleteCourseFavorite,
} from "../../../../core/service/Post";

export default function AboutCourse() {
  const { courseId } = useParams();
  const queryClient = useQueryClient();

  const [message, setMessage] = useState("");
  const [loadingAction, setLoadingAction] = useState(false);

  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);

  const [cardImage, setCardImage] = useState("/javaScript.jpg");

  // وضعیت فیوریت همین دوره
  const [currentFavorite, setCurrentFavorite] = useState(null);
  const [favoritesLoading, setFavoritesLoading] = useState(true);

  const {
    data: course,
    isLoading,
    isError,
  } = useCourseDetails(courseId);

  const showSkeleton = isLoading;
  const image = course?.imageAddress;

  const isFavorite = !!currentFavorite;

  // شناسه رکورد فیوریت، نه شناسه خود دوره
  const favoriteId =
    currentFavorite?.favoriteId || currentFavorite?.id;

  // دریافت وضعیت فیوریت هنگام ورود به صفحه
  useEffect(() => {
    let isActive = true;

    const loadFavorite = async () => {
      setFavoritesLoading(true);

      try {
        const favorites = await getUserFavoriteCourse();

        const favorite = favorites?.favoriteCourseDto?.find(
          (item) => item.courseId === courseId,
        );

        if (isActive) {
          setCurrentFavorite(favorite || null);
        }
      } catch (error) {
        console.log("خطا در دریافت فیوریت‌ها:", error);
      } finally {
        if (isActive) {
          setFavoritesLoading(false);
        }
      }
    };

    if (courseId) {
      loadFavorite();
    }

    return () => {
      isActive = false;
    };
  }, [courseId]);

  // تنظیم وضعیت لایک و دیسلایک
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

  // بررسی تصویر دوره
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

  // پاک کردن پیام بعد از ۳ ثانیه
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  // لایک دوره
  const handleLike = async () => {
    if (loadingAction) return;

    setLoadingAction(true);
    setMessage("در حال ارسال ...");

    try {
      await addCourseLike(courseId);

      setIsLiked(true);
      setIsDisliked(false);

      setMessage("✅ لایک با موفقیت ثبت شد.");

      await queryClient.invalidateQueries({
        queryKey: ["courseDetails", courseId],
      });
    } catch (error) {
      setMessage("ثبت لایک با خطا مواجه شد. ❌");
      console.log("خطا در ثبت لایک:", error);
    } finally {
      setLoadingAction(false);
    }
  };

  // دیسلایک دوره
  const handleDissLike = async () => {
    if (loadingAction) return;

    setLoadingAction(true);
    setMessage("در حال ارسال ...");

    try {
      await addCourseDissLike(courseId);

      setIsDisliked(true);
      setIsLiked(false);

      setMessage("✅ دیسلایک با موفقیت ثبت شد.");

      await queryClient.invalidateQueries({
        queryKey: ["courseDetails", courseId],
      });
    } catch (error) {
      setMessage("ثبت دیسلایک با خطا مواجه شد. ❌");
      console.log("خطا در ثبت دیسلایک:", error);
    } finally {
      setLoadingAction(false);
    }
  };

  // افزودن یا حذف فیوریت دوره
  const handleFavorite = async () => {
    if (loadingAction || favoritesLoading) return;
    
    setLoadingAction(true);
    setMessage("در حال ارسال ...");

    try {
      // آخرین لیست فیوریت‌های کاربر را می‌گیریم
      const favorites = await getUserFavoriteCourse();

      const favorite = favorites?.favoriteCourseDto?.find(
        (item) => item.courseId === courseId,
      );

      if (favorite) {
        // اگر دوره از قبل فیوریت شده، حذفش می‌کنیم
        const id = favorite.favoriteId || favorite.id;
        console.log("Favorite object:", favorite);
        console.log("CourseFavoriteId sent:", id);
        console.log("Course ID on page:", courseId);
console.log("Favorite course ID:", favorite.courseId);
console.log("Favorite ID sent:", id);
        if (!id) {
          throw new Error("شناسه فیوریت دریافت نشده است.");
        }

        await deleteCourseFavorite(id);

        setCurrentFavorite(null);
        setMessage("✅ دوره از فیوریت حذف شد.");
      } else {
        // اگر فیوریت نشده، اضافه می‌کنیم
        await addCourseFavorite(courseId);

        // بعد از افزودن، لیست را دوباره می‌گیریم
        const updatedFavorites = await getUserFavoriteCourse();

        const addedFavorite =
          updatedFavorites?.favoriteCourseDto?.find(
            (item) => item.courseId === courseId,
          );

        setCurrentFavorite(addedFavorite || null);
        setMessage("✅ دوره به فیوریت اضافه شد.");
      }

      await queryClient.invalidateQueries({
        queryKey: ["courseDetails", courseId],
      });
    } catch (error) {
      console.log("Favorite Error:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });

      setMessage("عملیات فیوریت با خطا مواجه شد. ❌");
    } finally {
      setLoadingAction(false);
    }
  };

  if (!showSkeleton && (isError || !course)) {
    return <p>دریافت اطلاعات دوره با خطا مواجه شد.</p>;
  }

  return (
    <section className="relative about-course h-full ml-0">
      <div className="relative w-full overflow-hidden rounded-2xl">
        <img
          className={`about-course__img ${
            showSkeleton ? "invisible" : ""
          } max-[400px]:h-[350px]`}
          src={cardImage}
          alt="درباره دوره"
        />

        {showSkeleton && (
          <div className="absolute inset-0 bg-[#E4E4E4] animate-pulse" />
        )}

        {/* Favorite */}
        <button
          type="button"
          onClick={handleFavorite}
          disabled={
            loadingAction || showSkeleton || favoritesLoading
          }
          className="absolute top-4 right-4 z-20"
          title={isFavorite ? "حذف از فیوریت" : "افزودن به فیوریت"}
        >
          <img
            src={
              isFavorite
                ? "/CourseDetail/favorite-active.png"
                : "/CourseDetail/favorite.png"
            }
            className="h-[40px] w-[40px] cursor-pointer"
            alt={isFavorite ? "حذف از فیوریت" : "افزودن به فیوریت"}
          />
        </button>

        {/* Like and Dislike */}
        <div className="absolute bottom-0 left-0 z-10 flex h-[53px] w-[175px] items-center gap-3">
          {/* Like */}
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleLike}
              disabled={loadingAction || showSkeleton}
            >
              <img
                src={
                  isLiked
                    ? "/CourseDetail/like-active.png"
                    : "/CourseDetail/like.png"
                }
                className="h-[40px] w-[40px] cursor-pointer dark:hidden"
                alt="لایک"
              />

              <img
                src={
                  isLiked
                    ? "/CourseDetail/like-dark-active.png"
                    : "/CourseDetail/like-dark.png"
                }
                className="hidden h-[40px] w-[40px] cursor-pointer dark:block"
                alt="لایک"
              />
            </button>

            {showSkeleton ? (
              <span className="h-4 w-5 rounded-md bg-[#E4E4E4] animate-pulse" />
            ) : (
              <p className="text-[20px] font-bold text-text">
                {course.likeCount ?? 0}
              </p>
            )}
          </div>

          {/* Dislike */}
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleDissLike}
              disabled={loadingAction || showSkeleton}
            >
              <img
                src={
                  isDisliked
                    ? "/CourseDetail/dislike-active.png"
                    : "/CourseDetail/dislike.png"
                }
                className="h-[40px] w-[40px] cursor-pointer dark:hidden"
                alt="دیسلایک"
              />

              <img
                src={
                  isDisliked
                    ? "/CourseDetail/dislike-dark-active.png"
                    : "/CourseDetail/dislike-dark.png"
                }
                className="hidden h-[40px] w-[40px] cursor-pointer dark:block"
                alt="دیسلایک"
              />
            </button>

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
