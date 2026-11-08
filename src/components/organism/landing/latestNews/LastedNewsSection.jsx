import Button from "../../../atom/button/Button";
import LastedNewsCard from "../../../molecule/lastedNewsCards/lastedNewsCard";
import SectionHeader from "../SectionHeader";
import useNews from "../../../../core/hooks/useNews";
import LastedNewsCardSkeleton from "../../../molecule/lastedNewsCards/LastedNewsCardSkeleton";
import { Link } from "react-router-dom";

export default function LastedNewsSection() {
  const { data, isLoading, isError, error } = useNews(1, "");

  const newsList = data?.news || [];

  if (isError) {
    console.error("خطا در دریافت اخبار:", error);
  }

  return (
    <section className="h-full w-full bg-background-default pt-10">
      <div className="mx-auto mt-10 flex w-full max-w-328 flex-col items-center justify-center bg-background-default">
        <div className="mx-auto w-full max-w-141 px-6">
          <SectionHeader
            title="جدیدترین اخبار"
            description="محبوب‌ترین دوره‌های آموزشی نویسندگان متخصص ما را بررسی کنید."
            img={true}
          />
        </div>

        <div className="flex gap-[8px]">
          <Button
            theme="light_default_bordered"
            className="!mx-0 mt-16 rounded-4xl border-[1.5px] text-base font-semibold max-[500px]:text-[11px] lg:mt-10"
          >
            دسته بندی ها
          </Button>

          <Button
            theme="light_default_bordered"
            className="!mx-0 mt-16 rounded-4xl border-[1.5px] text-base font-semibold max-[500px]:text-[11px] lg:mt-10"
          >
            دسته بندی ها
          </Button>

          <Button
            theme="light_default_bordered"
            className="!mx-0 mt-16 rounded-4xl border-[1.5px] text-base font-semibold max-[500px]:text-[11px] lg:mt-10"
          >
            دسته بندی ها
          </Button>
        </div>

<div className="mt-12 flex w-full flex-col items-center justify-center gap-5 min-[1000px]:flex-row">
  {isLoading
    ? Array.from({ length: 4 }).map((_, index) => (
        <LastedNewsCardSkeleton key={index} />
      ))
    : newsList.slice(1, 5).map((news) => (
        <Link
          key={news.id}
          to={`/news/${news.id}`}
          className="hidden min-[1400px]:block"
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
      ))}

  {!isLoading &&
    newsList.slice(1, 4).map((news) => (
      <Link
        key={news.id}
        to={`/news/${news.id}`}
        className="min-[1400px]:hidden"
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
    ))}
</div>

        <Link to="/newsList">
          <Button
            theme="light_default_primary"
            className="!mx-0 !mb-0 mt-16 rounded-4xl px-4 py-4 text-base font-semibold hover:bg-primary-hover lg:mt-10"
          >
            دوست داری بیشتر ببینی
          </Button>
        </Link>
      </div>
    </section>
  );
}