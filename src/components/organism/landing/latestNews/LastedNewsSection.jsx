import Button from "../../../atom/button/Button";
import LastedNewsCard from "../../../molecule/lastedNewsCards/lastedNewsCard";
import SectionHeader from "../SectionHeader";
import useNews from "../../../../core/hooks/useNews";

export default function LastedNewsSection() {
  const { data, isPending, isError } = useNews(1, "");

  const sliderNews = (data?.news ?? [])
    .filter((news) => news.isSlider === true)
    .slice(0, 3);

    
  return (
    <section className="w-full h-full bg-background-default  pt-10  ">
      <div className="mx-auto mt-10 flex w-full max-w-328 flex-col items-center justify-center bg-background-default ">
        <div className="mx-auto w-full max-w-141  px-6">
          <SectionHeader
            title=" جدید ترین اخبار "
            description="محبوب ترین دوره های آموزشی نویسندگان متخصص ما را بررسی کنید."
            img={true}
          ></SectionHeader>
        </div>
        <div className="flex gap-[8px]">
          <Button
            theme="light_default_bordered"
            className="!mx-0  mt-16 text-base max-[500px]:text-[11px] rounded-4xl border-[1.5px] font-semibold lg:mt-10 text-md"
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
            className="!mx-0 mt-16  text-base max-[500px]:text-[11px] rounded-4xl border-[1.5px] font-semibold lg:mt-10 text-md"
          >
            دسته بندی ها
          </Button>
        </div>

        <div className="w-full mt-12 flex flex-col min-[1000px]:flex-row justify-center items-center gap-5">
          {isPending ? (
            <p>در حال دریافت اخبار...</p>
          ) : isError ? (
            <p>خطا در دریافت اخبار</p>
          ) : (
            sliderNews.map((news) => (
              <LastedNewsCard
                key={news.id}
                title={news.title}
                description={
                  news.miniDescribe?.length > 60
                    ? news.miniDescribe.slice(0, 60) + "..."
                    : news.miniDescribe
                }
                image={news.currentImageAddress}
                views={news.currentView ?? 0}
                category={news.newsCatregoryName}
              />
            ))
          )}
        </div>

        <Button
          theme="light_default_primary"
          className="!mx-0 !mb-0 mt-16 text-base rounded-4xl hover:bg-primary-hover font-semibold lg:mt-10 px-4 py-4 text-md"
        >
          دوست داری ببیشتر ببینی
        </Button>
      </div>
    </section>
  );
}
