import StarRating from "../../../organism/newsDetails/sideBar/StarRating";
import useNewsDetails from "../../../../core/hooks/useNewsDetail/useNewsDetails";

export default function SideBar({ newsId }) {
  const { data, isLoading, isFetching, isError } = useNewsDetails(newsId);

  const showSkeleton = isLoading || isFetching;

  if (!showSkeleton && (isError || !data?.detailsNewsDto)) return null;

  const news = data?.detailsNewsDto;

  const info = [
    ["بازدید", news?.currentView ?? 0, "view"],
    [
      "تاریخ انتشار",
      news?.insertDate
        ? new Date(news.insertDate).toLocaleDateString("fa-IR")
        : "مشخص نشده",
      "date",
    ],
  ];

  const rating = Number(news?.newsRate?.avg ?? 0);

  return (
    <section className="z-51 shrink-0 flex h-auto flex-col gap-8 min-[600px]:w-[300px] lg:w-[350px]">
      {/* News Information */}
      <div className="flex h-auto w-full flex-col items-center justify-center rounded-[20px] bg-form-background px-7 shadow-card">
        <h1 className="py-5 text-[20px] font-bold text-text">
          {showSkeleton ? (
            <span className="block h-5 w-40 rounded-md bg-[#E4E4E4] animate-pulse" />
          ) : (
            news.title
          )}
        </h1>

        {info.map(([title, value, icon]) => (
          <div
            key={title}
            className="flex h-[70px] w-full items-center justify-between border-b border-[#DDDDDD]"
          >
            <div className="flex items-center gap-2">
              <img
                src={`/NewsDetail/sidebar-${icon}.png`}
                alt={title}
                className="h-[30px] w-[30px] dark:hidden"
              />
              <img
                src={`/NewsDetail/sidebar-${icon}-dark.png`}
                alt={title}
                className="hidden h-[30px] w-[30px] dark:block"
              />

              {showSkeleton ? (
                <span className="h-4 w-20 rounded-md bg-[#E4E4E4] animate-pulse" />
              ) : (
                <p className="text-[14px] font-bold text-form-text-caption">
                  {title}
                </p>
              )}
            </div>

            {showSkeleton ? (
              <span className="h-4 w-16 rounded-md bg-[#E4E4E4] animate-pulse" />
            ) : (
              <p className="text-[14px] text-text">{value}</p>
            )}
          </div>
        ))}
      </div>

      {/* Author Card */}
      <div className="flex h-[85px] w-full items-center rounded-[20px] bg-form-background px-7 shadow-card">
        {showSkeleton ? (
          <div className="h-[64px] w-[64px] shrink-0 rounded-full bg-[#E4E4E4] animate-pulse" />
        ) : (
          <img
            src={news.addUserProfileImage || "/profile.jpg"}
            alt="تصویر نویسنده"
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
                {news.addUserFullName || "نویسنده خبر"}
              </p>
              <p className="text-[16px] font-bold text-form-text-caption">
                نویسنده خبر
              </p>
            </>
          )}
        </div>
      </div>

      {/* Rating Card */}
      <div className="flex h-[85px] w-full flex-col justify-center gap-2 rounded-[20px] bg-form-background px-5 shadow-card">
        {showSkeleton ? (
          <span className="h-5 w-40 rounded-md bg-[#E4E4E4] animate-pulse" />
        ) : (
          <p className="text-lg font-bold text-text">امتیاز کاربران به خبر</p>
        )}

        <div className="flex w-full items-center justify-between gap-2">
          <StarRating rating={showSkeleton ? 5 : rating} />

          {showSkeleton ? (
            <span className="h-4 w-16 rounded-md bg-[#E4E4E4] animate-pulse" />
          ) : (
            <p className="text-[16px] text-form-text-caption">
              {Number(rating.toFixed(1))} امتیاز
            </p>
          )}
        </div>
      </div>

      {/* Mobile Description */}
      <div className="mb-10 hidden flex-col gap-5 max-[800px]:flex">
        {showSkeleton ? (
          <>
            <span className="h-6 w-40 rounded-md bg-[#E4E4E4] animate-pulse" />
            <span className="h-4 w-full rounded-md bg-[#E4E4E4] animate-pulse" />
          </>
        ) : (
          <>
            <p className="text-[20px] font-bold text-text-h1 min-[641px]:text-[24px]">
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
