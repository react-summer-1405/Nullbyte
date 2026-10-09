import Button from "../../../atom/button/Button";
import HeroImage from "./HeroImage";
import HeroInfo from "./HeroInfo";


const HeroSection = () => {
  return (
    <section className="w-full h-full bg-background-default pt-20 sm:pt-22 lg:pt-24">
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
           theme="light_default_primary" className="mt-9 text-base rounded-4xl hover:bg-primary-hover font-semibold lg:mt-8 px-9 py-3 text-[20px]">
            آموزش رو شروع کنیم
          </Button>
        </div>

        <div
          className=" w-full max-w-350 px-11 justify-items-center items-end grid grid-cols-1 min-[1024px]:grid-cols-2 min-[1170px]:grid-cols-4 min-[1300px]:grid-cols-5
            gap-4 min-[1353px]:gap-10 " >

          <HeroImage
            src="/images/HeroLeftImage.jpg"
            className=" w-[clamp(120px,18vw,277px)]
             min-[1353px]:w-[277px] 
             min-[1353px]:h-[369px] 
             max-[1352px]:w-[clamp(120px,15vw,240px)] 
             max-[1170px]:hidden transition-all duration-300 ease-in-out"
          />

          <HeroInfo className="order-first bg-landing-hero-bg-info lg:order-0">
            <span dir="ltr" className="text-3xl font-bold font-sans">+1000</span>
            <p className="mt-5 text-lg font-extrabold leading-7">
              دانشجوی فعال و شاغل
              <br />
              در سراسر جهان
            </p>
          </HeroInfo>

          <HeroImage
            src="/images/HeroCenterImage.png"
            className="h-auto w-[clamp(120px,20vw,262px)] transition-all duration-300 ease-in-out hidden min-[1300px]:block max-[1352px]:scale-95"/>

          <HeroInfo className="bg-landing-hero-bg-info2">
            <span dir="ltr" className="text-3xl font-bold font-sans ">+20</span>
            <p className="mt-5 text-lg font-extrabold leading-7">
              سال سابقه آموزش
              <br />
              در برنامه نویسان
            </p>
          </HeroInfo>

          <HeroImage
            src="/images/HeroRightImage.png"
            className=" w-[clamp(120px,18vw,277px)]
             min-[1353px]:w-[277px] 
             min-[1353px]:h-[369px] 
             max-[1352px]:w-[clamp(120px,15vw,240px)] 
             max-[1170px]:hidden transition-all duration-300git status ease-in-out"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
