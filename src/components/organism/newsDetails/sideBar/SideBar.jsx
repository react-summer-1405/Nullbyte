
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import StarRating from "../../../organism/newsDetails/sideBar/StarRating";
import useNewsDetails from "../../../../core/hooks/useNewsDetail/useNewsDetails";
import Button from "../../../atom/button/Button";
import { useMutation } from "@tanstack/react-query";
import { setNewsRating } from "../../../../core/service/Post";
import Rating from "@mui/material/Rating";
import toast from "react-hot-toast";

export default function SideBar({ newsId }) {
  const { t } = useTranslation("newsDetails");

  const [selectedRating, setSelectedRating] = useState(0);
  const [hasRated, setHasRated] = useState(false);

  const {
    data,
    isLoading,
    isError,
  } = useNewsDetails(newsId);

  const news = data?.detailsNewsDto;

  useEffect(() => {
    setSelectedRating(Number(news?.currentUserRateNumber ?? 0));
    setHasRated(Boolean(news?.currentUserSetRate));
  }, [news?.currentUserRateNumber, news?.currentUserSetRate]);

  const showSkeleton = isLoading;

  const {
    mutate: submitRating,
    isPending: isRatingPending,
  } = useMutation({
    mutationFn: () => setNewsRating(newsId, selectedRating),

    onSuccess: () => {
      toast.success(t("sideBar.ratingSuccess"));
      setHasRated(true);
    },

    onError: (error) => {
      const message = error?.response?.data?.message;

      if (message === "نظر شما قبلا ثبت شده است") {
        toast.error(t("sideBar.alreadyRated"));
        setHasRated(true);
        return;
      }

      toast.error(message || t("sideBar.ratingError"));
    },
  });

  const handleSubmitRating = () => {
    if (selectedRating === 0) {
      toast.error(t("sideBar.selectRating"));
      return;
    }

    if (hasRated || news?.currentUserSetRate) {
      toast.error(t("sideBar.alreadyRated"));
      return;
    }

    submitRating();
  };

  if (!showSkeleton && (isError || !news)) return null;

  const info = [
    ["views", news?.currentView ?? 0, "view"],
    [
      "publishDate",
      news?.insertDate
        ? new Date(news.insertDate).toLocaleDateString("fa-IR")
        : t("sideBar.notSpecified"),
      "date",
    ],
  ];

  const rating = Number(news?.newsRate?.avg ?? 0);

  return (
    <section className="sticky top-10 shrink-0 flex h-auto flex-col gap-8 w-full">
      <div className="flex h-auto w-full flex-col items-center justify-center rounded-[20px] bg-form-background px-7 shadow-card">
        <h1 className="py-5 text-[20px] min-[2200px]:text-[30px] font-bold text-text">
          {showSkeleton ? (
            <span className="block h-5 w-40 rounded-md bg-[#E4E4E4] animate-pulse" />
          ) : (
            news.title
          )}
        </h1>

        {info.map(([title, value, icon]) => (
          <div
            key={title}
            className="flex h-[70px] min-[2000px]:py-10 w-full items-center justify-between border-b border-[#DDDDDD]"
          >
            <div className="flex items-center gap-2">
              <img
                src={`/NewsDetail/sidebar-${icon}.png`}
                alt={t(`sideBar.${title}`)}
                className="h-[30px] w-[30px] dark:hidden"
              />

              <img
                src={`/NewsDetail/sidebar-${icon}-dark.png`}
                alt={t(`sideBar.${title}`)}
                className="hidden h-[30px] w-[30px] dark:block"
              />

              {showSkeleton ? (
                <span className="h-4 w-20 rounded-md bg-[#E4E4E4] animate-pulse" />
              ) : (
                <p className="text-[14px] min-[2200px]:text-[20px] font-bold text-form-text-caption">
                  {t(`sideBar.${title}`)}
                </p>
              )}
            </div>

            {showSkeleton ? (
              <span className="h-4 w-16 rounded-md bg-[#E4E4E4] animate-pulse" />
            ) : (
              <p className="text-[14px] text-text min-[2200px]:text-[20px]">
                {value}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="flex h-[85px] min-[2000px]:py-15 w-full items-center rounded-[20px] bg-form-background px-7 shadow-card">
        {showSkeleton ? (
          <div className="h-[64px] w-[64px] shrink-0 rounded-full bg-[#E4E4E4] animate-pulse" />
        ) : (
          <img
            src={news.addUserProfileImage || "/profile.jpg"}
            alt={t("sideBar.authorImage")}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/profile.jpg";
            }}
            className="h-[64px] w-[64px] rounded-full object-cover"
          />
        )}

        <div className="mr-[10px] flex flex-col gap-2">
          {showSkeleton ? (
            <>
              <span className="h-5 w-32 rounded-md bg-[#E4E4E4] animate-pulse" />
              <span className="h-4 w-24 rounded-md bg-[#E4E4E4] animate-pulse" />
            </>
          ) : (
            <>
              <p className="text-[20px] font-bold text-text">
                {news.addUserFullName || t("sideBar.newsAuthor")}
              </p>

              <p className="text-[16px] min-[2200px]:text-[20px] font-bold text-form-text-caption">
                {t("sideBar.newsAuthor")}
              </p>
            </>
          )}
        </div>
      </div>

      <div className="flex h-[85px] min-[2000px]:py-15 w-full flex-col justify-center gap-2 rounded-[20px] bg-form-background px-5 shadow-card">
        {showSkeleton ? (
          <span className="h-5 w-40 rounded-md bg-[#E4E4E4] animate-pulse" />
        ) : (
          <p className="text-lg min-[2200px]:text-[20px] font-bold text-text">
            {t("sideBar.usersRating")}
          </p>
        )}

        <div className="flex w-full items-center justify-between gap-2">
          <StarRating rating={showSkeleton ? 5 : rating} />

          {showSkeleton ? (
            <span className="h-4 w-16 rounded-md bg-[#E4E4E4] animate-pulse" />
          ) : (
            <p className="text-[16px] min-[2200px]:text-[20px] text-form-text-caption">
              {Number(rating.toFixed(1))} {t("sideBar.points")}
            </p>
          )}
        </div>
      </div>

      <div className="flex h-auto w-full flex-col gap-4 rounded-[20px] bg-form-background p-5 shadow-card">
        <p className="text-lg font-bold text-text">
          {t("sideBar.yourRating")}
        </p>

        <div className="flex flex-row justify-center items-center gap-10">
          <div dir="ltr">
            <Rating
              value={selectedRating}
              precision={0.1}
              size="large"
              onChange={(event, newValue) =>
                setSelectedRating(newValue ?? 0)
              }
              readOnly={Boolean(hasRated || news?.currentUserSetRate)}
              sx={{
                fontSize: 30,
                "& .MuiRating-iconFilled": {
                  color: "#FACC15",
                },
                "& .MuiRating-iconEmpty": {
                  color: "#D1D5DB",
                },
                "& .MuiRating-iconHover": {
                  color: "#FACC15",
                },
              }}
            />
          </div>

          <p className="text-[18px] min-[2200px]:text-[20px] font-bold text-form-text-caption">
            {Number(selectedRating.toFixed(2))} {t("sideBar.outOf5")}
          </p>
        </div>

        <Button
          onClick={handleSubmitRating}
          disabled={
            isRatingPending ||
            hasRated ||
            news?.currentUserSetRate
          }
          theme="light_default_primary"
          className="!mx-0 !mb-0 !mt-0 w-full rounded-4xl p-[12px] text-[16px] min-[2200px]:text-[20px] font-semibold hover:bg-primary-hover"
        >
          {isRatingPending
            ? t("sideBar.submitting")
            : hasRated || news?.currentUserSetRate
              ? t("sideBar.ratingSubmitted")
              : t("sideBar.submitRating")}
        </Button>
      </div>

      <div className="mb-10 hidden flex-col gap-5 max-[800px]:flex w-full">
        {showSkeleton ? (
          <>
            <span className="h-6 w-40 rounded-md bg-[#E4E4E4] animate-pulse" />
            <span className="h-4 w-full rounded-md bg-[#E4E4E4] animate-pulse" />
          </>
        ) : (
          <>
            <p className="text-[20px] min-[2200px]:text-[30px] font-bold text-text-h1 min-[641px]:text-[24px]">
              {news.title}
            </p>

            <p className="text-[16px] font-normal text-form-text-caption">
              {news.miniDescribe}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
