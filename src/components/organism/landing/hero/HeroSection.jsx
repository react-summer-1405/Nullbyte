import Button from "../../../atom/button/Button";
import HeroImage from "./HeroImage";
import HeroInfo from "./HeroInfo";

const HeroSection = () => {
  return (
    <section className="w-full bg-background-default py-20 sm:py-22 lg:py-24">
      <div className="w-full flex flex-col items-center px-4 lg:px-0 sm:px-4">
        <div className="flex w-full flex-col items-center text-center">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-landing-title-text-heading leading-9 sm:leading-13 lg:leading-18 [word-spacing:4px] sm:[word-spacing:10px]">
            <span>آموزش </span>
            <span className="w-fit inline-block rounded-[40px] bg-landing-hero-highlight px-2 text-white lg:px-2 py-2">
              برنامه‌نویسی
            </span>
            <span> آنلاین آسان</span>
          </h1>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold lg:font-bold text-landing-title-text-heading leading-20 sm:leading-22 lg:leading-24">
            سریع و همیشه همراه شما
          </h2>
          <p className="w-[99%] max-w-175 mt-4 text-landing-hero-text text-normal lg:text-lg">
            در وب‌سایت ما می‌توانید دوره‌ها و کلاس‌هایی را پیدا کنید که به شما
            کمک می‌کنند مهارت بیاموزید
            <br />
            پیشرفت کنید و در مسیر رشد شخصی و حرفه‌ای سرزنده بمانید.
          </p>

          <Button
            theme="light_default_primary"
            className="mt-9 text-base hover:bg-primary-hover font-semibold lg:mt-8 px-9 py-3 text-[20px] rounded-4xl"
            width="auto"
            height="auto"
            radius="9999px"
          >
            آموزش رو شروع کنیم
          </Button>
        </div>


<div
  className="
    mx-auto mt-1
    grid w-full max-w-[1400px]
    grid-cols-1
    items-end justify-items-center
    gap-x-6 gap-y-8
    px-4 sm:px-6 lg:px-8
    min-[700px]:grid-cols-2
    min-[900px]:grid-cols-3
    min-[1024px]:grid-cols-5
    min-[1353px]:gap-x-8
  "
>
  <HeroImage
    src="/images/HeroLeftImage.jpg"
    className="
      hidden h-[339px] w-[200px]
      min-[1024px]:block
    "
  />

  <HeroInfo className="order-first w-full max-w-[200px] bg-landing-hero-bg-info min-[700px]:order-none">
    <span dir="ltr" className="font-sans text-3xl font-bold">
      +1000
    </span>

    <p className="mt-5 text-lg font-extrabold leading-7">
      دانشجوی فعال و شاغل
      <br />
      در سراسر جهان
    </p>
  </HeroInfo>

  <HeroImage
    src="/images/HeroCenterImage.png"
    className="
      hidden h-[175px] w-full max-w-[250px]
      min-[904px]:block
    "
  />

  <HeroInfo className="w-full max-w-[200px] bg-[#dedede]">
    <span dir="ltr" className="font-sans text-3xl font-bold">
      +20
    </span>

    <p className="mt-5 text-lg font-extrabold leading-7">
      سال سابقه آموزش
      <br />
      در برنامه نویسان
    </p>
  </HeroInfo>

  <HeroImage
    src="/images/HeroRightImage.png"
    className="
      hidden h-[339px] w-[200px]
      min-[1024px]:block
    "
  />
</div>

      </div>
    </section>
  );
};

export default HeroSection;
