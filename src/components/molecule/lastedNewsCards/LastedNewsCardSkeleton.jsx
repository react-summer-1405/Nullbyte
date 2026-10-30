export default function LastedNewsCardSkeleton() {
  return (
    <div className="relative flex h-[490px] w-[315px] shrink-0 flex-col overflow-visible animate-pulse">

      <div className="absolute inset-0 overflow-hidden rounded-[32px] ">

        <div className="absolute inset-0 bg-[#E5E5E5]" />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#222222]" />
      </div>

      <div className="relative z-10 mt-auto flex flex-col gap-5 px-[29px] pb-[29px]">

        <div className="h-5 w-full rounded-md bg-[#F0F0F0]" />

        <div className="flex flex-col gap-[7px]">
          <div className="h-[13px] w-full rounded-md bg-[#F0F0F0]" />
          <div className="h-[13px] w-full rounded-md bg-[#F0F0F0]" />
          <div className="h-[13px] w-full rounded-md bg-[#F0F0F0]" />
        </div>

        <div className="flex items-center justify-between px-1 pt-1">
          <div className="flex items-center gap-3">
            <div className="h-3 w-14 rounded-md bg-[#F0F0F0]" />

           

            <div className="h-3 w-14 rounded-md bg-[#F0F0F0]" />
          </div>

          
        </div>
      </div>
    </div>
  );
}