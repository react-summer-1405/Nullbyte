const HeroSection = () => {
  return (
    <section dir="rtl" className="w-full py-20 sm:py-22 lg:py-24">
      <div className="w-full flex flex-col items-center">
        <div className="flex w-full max-w-[1000px] flex-col items-center text-center">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-default-black leading-9 sm:leading-13 lg:leading-18"          >
            <span>آموزش </span>
            <span className="inline-block rounded-full bg-[#5CD3EC] px-2 text-white lg:px-6 py-2">
              برنامه‌نویسی
            </span>

            <span> آنلاین آسان</span>

            <span className="mt-2 block">سریع و همیشه همراه شما</span>
          </h1>

          <p
            className="
              mt-7 max-w-[700px]
              text-sm leading-7 text-gray-500
              sm:text-base
              lg:mt-8 lg:text-base lg:leading-8
            "
          >
            در وبسایت ما می‌توانید دوره‌ها و کلاس‌هایی را پیدا کنید که به شما
            کمک می‌کنند مهارت بیاموزید، پیشرفت کنید و در مسیر رشد شخصی و حرفه‌ای
            سرزنده بمانید.
          </p>

          <button
            className="
              mt-7 rounded-full
              bg-primary-default
              px-8 py-3
              text-base font-bold text-white
              transition-all duration-200
              hover:scale-105
              hover:opacity-90
              lg:mt-8
            "
          >
            آموزش رو شروع کنیم
          </button>
        </div>

        {/* Statistics */}
        <div
          className="
            mt-10 grid w-full max-w-[1220px]
            grid-cols-1
            justify-items-center gap-10
            lg:mt-5
            lg:grid-cols-5
            lg:items-center
            lg:gap-5
          "
        >
          {/* Image 1 */}
          <div
            className="
              hidden h-[340px] w-[260px]
              overflow-hidden rounded-[35px]
              lg:block
            "
          >
            <img
              src="/images/hero-1.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          {/* +20 */}
          <div
            className="
              flex h-[240px] w-[210px]
              flex-col items-center justify-center
              rounded-[35px]
              bg-[#dedede]
              text-center
              lg:h-[240px] lg:w-[210px]
            "
          >
            <span className="text-3xl font-bold">+20</span>

            <p className="mt-5 text-sm font-bold leading-7">
              سال سابقه آموزش
              <br />
              در برنامه نویسان
            </p>
          </div>

          {/* Image 2 */}
          <div
            className="
              hidden h-[165px] w-[250px]
              overflow-hidden rounded-[35px]
              lg:block
            "
          >
            <img
              src="/images/hero-2.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          {/* +1000 */}
          <div
            className="
              order-first
              flex h-[240px] w-[210px]
              flex-col items-center justify-center
              rounded-[35px]
              bg-[#82d9e9]
              text-center
              lg:order-none
              lg:h-[240px] lg:w-[210px]
            "
          >
            <span className="text-3xl font-bold">+1000</span>

            <p className="mt-5 text-sm font-bold leading-7">
              دانشجوی فعال و شاغل
              <br />
              در سراسر جهان
            </p>
          </div>

          {/* Image 3 */}
          <div
            className="
              hidden h-[340px] w-[260px]
              overflow-hidden rounded-[35px]
              lg:block
            "
          >
            <img
              src="/images/hero-3.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
