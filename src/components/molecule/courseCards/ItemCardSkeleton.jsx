
export default function CourseCardSkeleton() {
  return (
    <div className="flex flex-col gap-5 ">
      <div className="animate-pulse bg-[#E4E4E4] p-4  w-[280px] h-[300px] 
          rounded-3xl  
          flex flex-col justify-end items-start 
          transition-all duration-1000 ease-in-out" ></div>

      <div className="flex flex-col w-full ">
        <div className="h-[20px] w-[100%] rounded-2xl bg-[#E4E4E4] animate-pulse " />
        <div className="mt-3 h-4 w-[100%] rounded-2xl bg-[#E4E4E4] animate-pulse" />
        <div className="mt-3 h-4 w-[100%] rounded-2xl bg-[#E4E4E4] animate-pulse" />
      </div>
    </div>
  );
}
