import Button from "../../../atom/button/Button";
import TopCoursesCard from "../../../molecule/topCoursesCards/TopCoursesCard";
import TopCoursesData from "./TopCoursesData";
import SectionHeader from "../SectionHeader";

export default function LastedNewsSection() {
  return (
    <section className=" 
    bg-[url('../../../../../public/Union-light.svg')] 
    dark:bg-[url('../../../../../public/Union-dark.svg')] 
    pt-10 sm:pt-22 lg:pt-24 pb-10 bg-cover bg-center  
    ">
      <div className="mx-auto mt-50 flex w-full max-w-328 flex-col items-center justify-center  ">
        <div className="mx-auto w-full max-w-141  px-6">
          <SectionHeader
            title=" برترین دوره ها"
            description=""
            img={true}
          ></SectionHeader>
        </div>

        <div className="w-[95%] mt-12 grid grid-cols-1 gap-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
          
          {TopCoursesData.map((news) => (
            <TopCoursesCard
              key={news.id}
              title={news.title}
              description={news.description}
              image={news.image}
              views={news.views}
              lessons={news.lessons}
            />
          ))}
        </div>
        <div className="ml-[50%] mt-30 ">
          <Button
          theme="light_default_primary"
          className="!mx-0 !mb-40  text-base rounded-4xl hover:bg-primary-hover font-semibold  px-4 py-4 text-md"
        >
          دوست داری ببیشتر ببینی
        </Button>
        </div>
        
      </div>
    </section>
  );
}