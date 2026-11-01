export default function SectionHeaderSkeleton() {
  return (
    <header className="flex w-full flex-col items-center text-center animate-pulse">
      <div className="relative flex flex-col items-center">
        <div className="h-10 w-56 rounded-lg bg-[#E4E4E4] sm:h-12 sm:w-72 lg:h-14 lg:w-80" />
        <img 
        src="/public/images/Line6.png"
        className="w-[150px] h-[30px]"/>
      </div>

      <div className="mt-5 flex w-full flex-col items-center gap-2">
        <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />
        <div className="h-4 w-[65%] max-w-72 rounded-lg bg-[#E4E4E4]" />
      </div>
    </header>
  );
}
