import Button from "../../../atom/button/Button";
import LastedNewsCard from "../../../molecule/lastedNewsCards/lastedNewsCard";
import SectionHeader from "../SectionHeader";
import useNews from "../../../../core/hooks/useNews";

export default function LastedNewsSection() {
  const { data, isLoading, isError } = useNews(1);

  const newsList = data?.news || [];

  return (
    <section className="w-full h-full bg-background-default pt-10">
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
            className="!mx-0 mt-16 text-base max-[500px]:text-[11px] rounded-4xl border-[1.5px] font-semibold lg:mt-10 text-md"
          >
            دسته بندی ها
          </Button>

          <Button
            theme="light_default_bordered"
            className="!mx-0 mt-16 text-base max-[500px]:text-[11px] rounded-4xl border-[1.5px] font-semibold lg:mt-10 text-[16px]"
          >
            دسته بندی ها
          </Button>

          <Button
            theme="light_default_bordered"
            className="!mx-0 mt-16 text-base max-[500px]:text-[11px] rounded-4xl border-[1.5px] font-semibold lg:mt-10 text-md"
          >
            دسته بندی ها
          </Button>
        </div>

        <div className="w-full mt-12 flex flex-col min-[1000px]:flex-row justify-center items-center gap-5">
          {isLoading && <p>در حال دریافت اخبار...</p>}

          {isError && <p>دریافت اخبار با خطا مواجه شد.</p>}

          {!isLoading &&
            !isError &&
            newsList.slice(1, 4).map((news) => (
              <LastedNewsCard
                key={news.id}
                title={news.title}
                description={news.miniDescribe}
                image={
                  news.currentImageAddressTumb ||
                  news.currentImageAddress ||
                  "/python-img.jpg"
                }
                views={news.currentView}
              />
            ))}
        </div>

        <Button
          theme="light_default_primary"
          className="!mx-0 !mb-0 mt-16 text-base rounded-4xl hover:bg-primary-hover font-semibold lg:mt-10 px-4 py-4 text-md"
        >
          دوست داری بیشتر ببینی
        </Button>
      </div>
    </section>
  );
}
