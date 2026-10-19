import Button from "../../../atom/button/Button";


const features = [
  {
    title: "رهبر مؤثر آینده باش",
    description:
      "کامیونیتی برنامه‌نویسی ما طوری طراحی شده تا بتوانی در هر سطحی که هستی، مهارت‌هایت را تقویت کنی و با افراد متخصص ارتباط برقرار کنی.",
    lightIcon: "../../../../../public/description-icon.png",
    darkIcon:"../../../../../public/description-dark-icon.png",
  },
  {
    title: "مسیر پیشرفت شفاف و قابل اندازه‌گیری",
    description:
      "در هر مرحله می‌توانی رشد خود را ببینی، بازخوردهای لازم را دریافت کنی و برای رسیدن به اهداف حرفه‌ای خود برنامه‌ریزی کنی.",
    lightIcon: "../../../../../public/description-icon2.png",
    darkIcon:"../../../../../public/description-dark-icon2.png",
  },
];

export default function LearningCommunitySection() {
  return (
    <section
      dir="ltr"
      className="w-full px-[5%] py-16 lg:py-24"
    >
      <div className=" mx-auto  grid max-w-[1200px] grid-cols-1 items-center gap-[30px] lg:grid-cols-2 ">


        <div dir="rtl" className="order-2 flex flex-col items-start lg:order-1">
          <h2 className="mb-5 text-2xl font-bold leading-relaxed text-footer-text md:text-3xl">
            چرا به یک جامعه‌ی یادگیرندگان
            <br className="hidden md:block" />
            مادام‌العمر نیاز داریم؟
          </h2>

          <p className="mb-7 text-sm leading-7 text-form-text-caption">
            زیرا یادگیری فقط به کلاس درس محدود نمی‌شود؛
            برای تقویت مهارت‌ها، رشد حرفه‌ای و ساختن
            ارتباطات ارزشمند، به جامعه‌ای پویا نیاز داریم.
          </p>

          <div className="flex flex-col gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-3 "
              >
                <div className="flex size-7 shrink-0 items-center justify-center rounded-full ">
                  <span className="text-lg text-gray-600">
                     <img
                        src={feature.lightIcon}
                        alt=""
                        className="w-full h-full block size-5 object-contain dark:hidden"
                    />

                    <img
                        src={feature.darkIcon}
                        alt=""
                        className="w-full h-full hidden size-5 object-contain dark:block"
                    />
                  </span>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-bold text-footer-text ">
                    {feature.title}
                  </h3>

                  <p className="text-xs leading-6 text-form-text-caption font-[400]">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

            <div className="flex w-full mt-5 justify-center">
              <Button
                theme="light_default_primary"
                className="!mx-10 !mb-0  text-base rounded-4xl hover:bg-primary-hover font-semibold  px-4 py-2 text-md"
                >
                    درباره سفر ما بیشتر بدانید					
                </Button>
            </div>
                
            
        </div>




        <div className="order-1 group relative mx-auto w-full max-w-[420px] lg:order-2 lg:mr-auto">
          <img
            src="../../../../../public/description.svg"
            alt="جامعه یادگیرندگان و برنامه‌نویسان"
            className="h-[500px] w-full rounded-[28px] transition-all duration-500 ease-in-out group-hover:h-[520px]  "
          />

          <div className="absolute -bottom-[10px] left-[30px] flex h-[145px] w-[145px] min-w-[130px]
          max-[500px]:left-[0px]  flex flex-col items-center justify-center rounded-[26px]
            bg-[#5ACDE0] text-center text-white">
            <span className="mb-2 text-3xl font-bold">
              +20
            </span>

            <p className="text-sm font-bold leading-6">
              سال سابقه آموزش
              <br />
              در برنامه‌نویسی
            </p>
          </div>
        </div>
      </div>
      

    </section>
  );
}
