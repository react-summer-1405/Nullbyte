import TeacherAndStar from "../../../../../molecule/teacherCard/TeacherAndStar";
import Member from "../../../../../molecule/member/Member";

const CardDefaultSkeleton = () => {
  return (
    <div className="bg-form-background relative rounded-2xl flex flex-col w-74.25 h-100 max-w-349">
      {/* Image */}
      <div>
        <div className="w-full h-62 rounded-2xl bg-[#E4E4E4] animate-pulse" />
      </div>

      {/* Information */}
      <div className="flex flex-col drop-shadow-2xl rounded-2xl w-full relative bottom-15 h-55.5 bg-header-background py-6 px-3 gap-5">

        <h1 className="text-base leading-0.5 text-text-form font-bold text-[16px]">
          <span className="block w-40 h-4 bg-[#E4E4E4] rounded-sm animate-pulse" />
        </h1>

        <p className="text-sm h-10.5 w-68.25 text-text-form line-clamp-2">
          <span className="block w-full h-3 bg-[#E4E4E4] rounded-sm animate-pulse mb-2" />
          <span className="block w-4/5 h-3 bg-[#E4E4E4] rounded-sm animate-pulse" />
        </p>

        <TeacherAndStar
          teacherName=""
          rating={0}
          className="w-full h-5"
          showSkeleton={true}
        />

        <div className="flex flex-row items-center justify-between bg-form-background text-primary-default gap-4">
          <Member capacity={0} showSkeleton={true} />

          <div className="flex gap-3 relative font-bold text-[12px]">
            <span className="block w-16 h-4 bg-[#E4E4E4] rounded-sm animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDefaultSkeleton;