
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LastedNewsCard from "../../../molecule/lastedNewsCards/lastedNewsCard";
import SectionHeader from "../../landing/SectionHeader";
import useNews from "../../../../core/hooks/useNews";
import useNewsDetails from "../../../../core/hooks/useNewsDetail/useNewsDetails";
import LastedNewsSectionSkeleton from "../../../organism/landing/latestNews/LastedNewsSectionSkeleton";

export default function SimilarNews() {
  const { t } = useTranslation("newsDetails");
  const { newsId } = useParams();

  const {
    data: newsData,
    isLoading: isNewsLoading,
    isError: isNewsError,
  } = useNews(1);

  const {
    data: currentNewsData,
    isLoading: isDetailsLoading,
    isError: isDetailsError,
  } = useNewsDetails(newsId);

  const [showSkeleton, setShowSkeleton] = useState(true);

  const newsList = newsData?.news || [];
  const currentNews = currentNewsData?.detailsNewsDto;

  const similarNews = newsList.filter(
    (news) =>
      news.addUserFullName === currentNews?.addUserFullName &&
      news.id !== newsId
  ).slice(0, 8);

  useEffect(() => {
    if (isNewsLoading || isDetailsLoading || isNewsError || isDetailsError) {
      return;
    }

    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [
    isNewsLoading,
    isDetailsLoading,
    isNewsError,
    isDetailsError,
  ]);

  if (
    showSkeleton ||
    isNewsLoading ||
    isDetailsLoading ||
    isNewsError ||
    isDetailsError
  ) {
    return <LastedNewsSectionSkeleton />;
  }

  return (
    <section className="w-full bg-background-default px-5 pt-15 sm:pt-10 lg:pt-10 ">
      <div className="flex w-full flex-col items-center">
        <div className="mx-auto w-full max-w-141 px-6">
          <SectionHeader
            title={t("similarNews.title")}
            description=""
            img={true}
          />
        </div>

        <div className=" flex w-full flex-wrap h-[650px] items-center justify-center gap-5  mb-20 overflow-hidden">
          {similarNews.length === 0 ? (
            <p className="text-text">
              {t("similarNews.empty")}
            </p>
          ) : (
            similarNews.map((news) => (
              <Link
                key={news.id}
                to={`/news/${news.id}`}
                className="mt-30"
              >
                <LastedNewsCard
                  title={news.title}
                  description={news.miniDescribe}
                  image={
                    news.currentImageAddressTumb ||
                    news.currentImageAddress ||
                    "/python-img.jpg"
                  }
                  views={news.currentView}
                />
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
