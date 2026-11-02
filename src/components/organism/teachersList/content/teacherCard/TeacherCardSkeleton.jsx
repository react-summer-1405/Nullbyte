const TeacherCardSkeleton = () => {
  return (
    <div className="flex flex-col gap-5 animate-pulse">
      <div>
        <div className="w-[298px] h-[386px] rounded-2xl bg-[#E4E4E4]" />
      </div>

      <div className="h-[38px] w-[220px] rounded-md bg-[#E4E4E4]" />

      <div className="flex flex-col gap-2">
        <div className="h-[29px] w-[190px] rounded-md bg-[#E4E4E4]" />
        <div className="h-[29px] w-[200px] rounded-md bg-[#E4E4E4]" />
      </div>
    </div>
  );
};

export default TeacherCardSkeleton;