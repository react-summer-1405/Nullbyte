import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import useNewsDetails from "../../../../core/hooks/useNewsDetail/useNewsDetails";
import { addNewsLike, addNewsDissLike } from "../../../../core/service/Post";

export default function AboutNews({ newsId }) {
  const [cardImage, setCardImage] = useState("/python-img.jpg");
  const [loadingAction, setLoadingAction] = useState(false);
  const [message, setMessage] = useState("");

  const queryClient = useQueryClient();

  const {
    data: newsResponse,
    isLoading,
    isError,
    isFetching,
  } = useNewsDetails(newsId);
  const showSkeleton = isLoading || isFetching;

  const news = newsResponse?.detailsNewsDto;

  const image = news?.currentImageAddress;

  const isLiked = news?.currentUserIsLike === true;
  const isDisliked = news?.currentUserIsDissLike === true;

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
  if (!showSkeleton && (isError || !news)) {
    return <p>دریافت اطلاعات خبر با خطا مواجه شد.</p>;
  }

  return (
    <section className="relative about-course h-full ml-0">
      <div className="relative w-full overflow-hidden rounded-2xl">
        <img
          className={`about-course__img ${showSkeleton ? "invisible" : ""}`}
          src={cardImage}
          alt={news?.title || "تصویر خبر"}
        />

        {showSkeleton && (
          <div className="absolute inset-0 bg-[#E4E4E4] animate-pulse" />
        )}

        {/* Like & Dislike */}
        <div className="absolute bottom-3 left-3 z-10 flex h-[53px] w-[175px] items-center gap-3">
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
                className="h-[40px] w-[40px] dark:hidden"
                alt="لایک"
              />

              <img
                src={
                  isLiked
                    ? "/CourseDetail/like-dark-active.png"
                    : "/CourseDetail/like-dark.png"
                }
                className="hidden h-[40px] w-[40px] dark:block"
                alt="لایک"
              />
            </button>

            {showSkeleton ? (
              <span className="h-4 w-5 rounded-md bg-[#E4E4E4] animate-pulse" />
            ) : (
              <p className="text-[20px] font-bold text-text">
                {news.currentLikeCount ?? 0}
              </p>
            )}
          </div>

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
                className="h-[40px] w-[40px] dark:hidden"
                alt="دیسلایک"
              />

              <img
                src={
                  isDisliked
                    ? "/CourseDetail/dislike-dark-active.png"
                    : "/CourseDetail/dislike-dark.png"
                }
                className="hidden h-[40px] w-[40px] dark:block"
                alt="دیسلایک"
              />
            </button>

            {showSkeleton ? (
              <span className="h-4 w-5 rounded-md bg-[#E4E4E4] animate-pulse" />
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
