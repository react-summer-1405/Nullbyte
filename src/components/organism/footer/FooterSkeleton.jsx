const FooterSkeleton = () => {
  return (
    <footer dir="rtl" className="@container mt-[50px] animate-pulse pt-[2vw] pb-4">
      <div className="relative flex min-w-[350px] flex-col items-center justify-center rounded-[50px] text-footer-text shadow-card">

        <div className="absolute inset-y-0 left-0 z-0 w-[235px] rounded-[40px] rounded-t-none bg-[url('/footer-light-bg-1.png')] bg-left-top bg-no-repeat dark:bg-[url('/footer-dark-bg-1.png')]" />

        <div className="absolute inset-y-0 right-0 left-[230px] z-0 rounded-[40px] rounded-l-none bg-[url('/footer-light-bg-2.png')] bg-cover bg-no-repeat dark:bg-[url('/footer-dark-bg-2.png')]" />

        <div className="absolute bottom-0 left-0 z-0 h-[350px] w-full rounded-[40px] bg-footer-background bg-cover bg-bottom bg-no-repeat" />


        <div className="absolute -top-2 left-[105px] z-25 flex h-[84px] w-[88px] items-center justify-center rounded-2xl bg-primary-default shadow-lg">
          <img className="h-8 w-6 rounded-md " src="/public/arrow-up.png"/>
        </div>


        <div className="z-20 mt-[60px] flex flex-row flex-wrap justify-center gap-5 px-10 pt-13 pb-8 lg:gap-5">

          <div className="flex flex-col items-start lg:w-[263px] lg:shrink-0">
            <div className="mb-6 h-10 w-36 rounded-lg bg-[#E4E4E4]" />

            <div className="flex w-[250px] flex-col gap-2">
              <div className="h-3 w-full rounded bg-[#E4E4E4]" />
              <div className="h-3 w-full rounded bg-[#E4E4E4]" />
              <div className="h-3 w-[95%] rounded bg-[#E4E4E4]" />
              <div className="h-3 w-full rounded bg-[#E4E4E4]" />
              <div className="h-3 w-[85%] rounded bg-[#E4E4E4]" />
              <div className="h-3 w-[70%] rounded bg-[#E4E4E4]" />
            </div>
          </div>


          <div className="hidden flex-col items-start max-[1000px]:hidden min-[1001px]:flex">
            <div className="mb-3 h-5 w-28 rounded bg-[#E4E4E4]" />
            <div className="mb-3 h-1 w-[30px] rounded-sm bg-primary-default" />

            <div className="flex flex-col gap-4">
              {Array.from({ length: 6 }).map((index) => (
                <div key={index} className="h-3 w-28 rounded bg-[#E4E4E4]" />
              ))}
            </div>
          </div>


          <div className="hidden flex-col items-start min-[901px]:flex">
            <div className="mb-3 h-5 w-24 rounded bg-[#E4E4E4]" />
            <div className="mb-3 h-1 w-[30px] rounded-sm bg-primary-default" />

            <div className="flex flex-col gap-4">
              {Array.from({ length: 5 }).map((index) => (
                <div key={index} className="h-3 w-24 rounded bg-[#E4E4E4]" />
              ))}
            </div>
          </div>


          <div className="flex flex-col items-start">
            <div className="mb-3 h-5 w-28 rounded bg-[#E4E4E4]" />
            <div className="mb-3 h-1 w-[30px] rounded-sm bg-primary-default" />

            <div className="flex w-[230px] flex-col gap-2">
              {Array.from({ length: 4 }).map((index) => (
                <div key={index} className="h-3 w-full rounded bg-[#E4E4E4]" />
              ))}
            </div>
          </div>


          <div className="flex h-[161px] w-[161px] items-center justify-center sm:pt-[50px] lg:pt-[100px]">
            <div className="mb-6 h-[111px] w-[111px] rounded-xl bg-[#E4E4E4]" />
          </div>
        </div>


        <div className="z-20 mb-10 flex w-auto flex-col items-center justify-between gap-5 rounded-xl bg-footer-bar px-4 py-3 sm:mx-8 sm:flex-row lg:gap-[300px] sm:gap-[50px]">

          <div className="hidden w-full items-center justify-center gap-3 @[700px]:flex">
            <div className="h-6 w-6 shrink-0 rounded-full bg-[#E4E4E4]" />
            <div className="h-3 w-64 rounded bg-[#E4E4E4]" />
          </div>


          <div className="flex items-center gap-3">
            {Array.from({ length: 5 }).map((index) => (
              <div
                key={index}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-footer-social"
              >
                <div className="h-5 w-5 rounded-sm bg-[#cacaca]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSkeleton;