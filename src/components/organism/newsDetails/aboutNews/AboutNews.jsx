
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import useNewsDetails from "../../../../core/hooks/useNewsDetail/useNewsDetails";
import {
  addNewsLike,
  addNewsDissLike,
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

  if (isLoading) {
    return <p>در حال دریافت اطلاعات خبر...</p>;
  }

  if (isError || !news) {
    return <p>دریافت اطلاعات خبر با خطا مواجه شد.</p>;
  }

  return (
    <section className="relative about-course h-full ml-0">
      <img
        className="about-course__img"
        src={cardImage}
        alt={news.title || "تصویر خبر"}
      />


      {message && (
        <p
          role="status"
          className="fixed top-[40px] left-1/2 z-50 -translate-x-1/2 rounded-2xl bg-white px-5 py-3 text-sm text-gray-800 shadow-lg"
        >
          {message}
        </p>
      )}

      <div className="absolute bottom-0 left-0 flex h-[53px] w-[175px] gap-3">

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleLike}
            disabled={loadingAction}
            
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

          <p className="text-[20px] font-bold text-text">
            {news.currentLikeCount ?? 0}
          </p>
        </div>


        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleDislike}
            disabled={loadingAction}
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

          <p className="text-[20px] font-bold text-text">
            {news.currentDissLikeCount ?? 0}
          </p>
        </div>
      </div>
    </section>
  );
}
