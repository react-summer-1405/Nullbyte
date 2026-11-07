import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import useNewsDetails from "../../../../core/hooks/useNewsDetail/useNewsDetails";

import {
  addNewsLike,
  addNewsDissLike,
  addNewsFavorite,
  deleteNewsFavorite,
} from "../../../../core/service/Post";

export default function AboutNews({ newsId }) {
  const [cardImage, setCardImage] = useState("/python-img.jpg");
  const [loadingAction, setLoadingAction] = useState(false);
  const [message, setMessage] = useState("");

  const queryClient = useQueryClient();

  const {
    data: newsResponse,
    isLoading,
    isError,
  } = useNewsDetails(newsId);

  const showSkeleton = isLoading;

  const news = newsResponse?.detailsNewsDto;
  console.log("Favorite information:", {
    newsId: news?.id,
    currentUserFavoriteId: news?.currentUserFavoriteId,
    isCurrentUserFavorite: news?.isCurrentUserFavorite,
  });
  const image = news?.currentImageAddress;

  const isLiked = news?.currentUserIsLike === true;
  const isDisliked = news?.currentUserIsDissLike === true;
  const isFavorite = news?.isCurrentUserFavorite === true;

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
        setCardImage("/python-img.jpg");
      }
    };

    if (image) {
      img.src = image;
    } else {
      setCardImage("/python-img.jpg");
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
    setMessage("در حال ارسال  ...");
    if (loadingAction) return;
    try {
      setLoadingAction(true);

      await addNewsLike(newsId);

      setMessage("✅ لایک با موفقیت ثبت شد.");

      await queryClient.invalidateQueries({
        queryKey: ["newsDetails", newsId],
      });
    } catch (error) {
      setMessage("ثبت لایک با خطا مواجه شد. ❌");
      console.log("خطا در ثبت لایک:", error);
    } finally {
      setLoadingAction(false);
    }
  };

  const handleDislike = async () => {
    setMessage("در حال ارسال  ...");
    if (loadingAction) return;

    try {
      setLoadingAction(true);

      await addNewsDissLike(newsId);

      setMessage("✅ دیسلایک با موفقیت ثبت شد.");

      await queryClient.invalidateQueries({
        queryKey: ["newsDetails", newsId],
      });
    } catch (error) {
      setMessage("ثبت دیسلایک با خطا مواجه شد. ❌");
      console.log("خطا در ثبت دیسلایک:", error);
    } finally {
      setLoadingAction(false);
    }
  };



  const handleFavorite = async () => {
    setMessage("در حال ارسال  ...");
    if (loadingAction) return;

    try {
      setLoadingAction(true);

      if (isFavorite) {
        await deleteNewsFavorite(news.currentUserFavoriteId);
        setMessage("✅ خبر از فیوریت حذف شد.");
      } else {
        await addNewsFavorite(newsId);
        setMessage("✅ خبر به فیوریت اضافه شد.");
      }

      await queryClient.invalidateQueries({
        queryKey: ["newsDetails", newsId],
      });
    } catch (error) {
      console.log("Favorite Error:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
      console.log("Favorite server response:", error.response?.data);
      setMessage("عملیات فیوریت با خطا مواجه شد. ❌");
    } finally {
      setLoadingAction(false);
    }
  };
  if (!showSkeleton && (isError || !news)) {
    return <p>دریافت اطلاعات خبر با خطا مواجه شد.</p>;
  }

  return (
    <section className="relative w-full h-full ml-0">
      <div className="relative w-full overflow-hidden rounded-2xl">
        <img
          className={`about-course__img ${showSkeleton ? "invisible" : ""
            } max-[400px]:h-[350px]`}
          src={cardImage}
          alt={news?.title || "تصویر خبر"}
        />

        {showSkeleton && (
          <div className="absolute inset-0 animate-pulse bg-[#E4E4E4]" />
        )}
        {/* Favorite */}
        <button
          type="button"
          onClick={handleFavorite}
          disabled={loadingAction || showSkeleton}
          className="absolute top-4 right-4 z-20"
          title={isFavorite ? "حذف از فیوریت" : "افزودن به فیوریت"}
        >
          <img
            src={
              isFavorite
                ? "/NewsDetail/favorite-active.png"
                : "/NewsDetail/favorite.png"
            }
            className="h-[40px] w-[40px] cursor-pointer"
            alt={isFavorite ? "حذف از فیوریت" : "افزودن به فیوریت"}
          />
        </button>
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
                    ? "/CourseDetail/like-active.png "
                    : "/CourseDetail/like.png"
                }
                className="h-[40px] w-[40px] dark:hidden cursor-pointer"
                alt="لایک"
              />

              <img
                src={
                  isLiked
                    ? "/CourseDetail/like-dark-active.png"
                    : "/CourseDetail/like-dark.png"
                }
                className="hidden h-[40px] w-[40px] dark:block cursor-pointer"
                alt="لایک"
              />
            </button>

            {showSkeleton ? (
              <span className="h-4 w-5 animate-pulse rounded-md bg-[#E4E4E4]" />
            ) : (
              <p className="text-[20px] font-bold text-text">
                {news.currentLikeCount ?? 0}
              </p>
            )}
          </div>

          {/* Dislike */}
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleDislike}
              disabled={loadingAction || showSkeleton}
            >
              <img
                src={
                  isDisliked
                    ? "/CourseDetail/dislike-active.png"
                    : "/CourseDetail/dislike.png"
                }
                className="h-[40px] w-[40px] dark:hidden cursor-pointer"
                alt="دیسلایک"
              />

              <img
                src={
                  isDisliked
                    ? "/CourseDetail/dislike-dark-active.png"
                    : "/CourseDetail/dislike-dark.png"
                }
                className="hidden h-[40px] w-[40px] dark:block cursor-pointer"
                alt="دیسلایک"
              />
            </button>

            {showSkeleton ? (
              <span className="h-4 w-5 animate-pulse rounded-md bg-[#E4E4E4]" />
            ) : (
              <p className="text-[20px] font-bold text-text">
                {news.currentDissLikeCount ?? 0}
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
