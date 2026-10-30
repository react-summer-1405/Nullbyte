export default function HeaderSkeleton() {
  return (
    <div className="@container relative animate-pulse px-[3vw] pt-[2vw]">
      <header
        dir="rtl"
        className="flex h-[80px] w-auto items-center justify-between rounded-2xl bg-header-background px-4 shadow-card lg:px-8"
      >
        <div className="mx-auto flex w-full max-w-350 items-center justify-between">

          <div className="m-1 hidden h-[40px] w-[200px] rounded-lg bg-[#E4E4E4] sm:block" />


          <div className="m-5 block h-[40px] w-[42px] rounded-lg bg-[#E4E4E4] sm:hidden" />


          <nav className="hidden w-[500px] items-center justify-center gap-6 @[900px]:flex">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className={`h-4 rounded-md bg-[#E4E4E4] ${
                  index === 3 ? "w-24" : "w-14"
                }`}
              />
            ))}
          </nav>


          <div className="flex shrink-0 items-center justify-end gap-3 px-5">

            <div className="hidden h-8 w-8 rounded-full bg-[#E4E4E4] @[900px]:flex" />


            <div className="h-11 w-28 rounded-2xl bg-[#E4E4E4] sm:w-32" />


            <div className="flex h-8 w-8 shrink-0 items-center justify-center @[900px]:hidden">
              <div className="h-full w-full rounded-md bg-[#E4E4E4]" />
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}