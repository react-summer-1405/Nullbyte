
import { useNavigate } from "react-router-dom";
import Course1 from "../../../../../../../public/images/1001Rec.png";
import Member from "../../../../../molecule/member/Member";
import TeacherAndStar from "../../../../../molecule/teacherCard/TeacherAndStar";

const CardDefault = ({
  title,
  describe,
  costPrice,
  teacherName,
  capacity,
  rating,
  courseId,
  teacherId,
  isCompared,
  onCompare,
  compareDisabled,
}) => {
  const navigate = useNavigate();

  return (
    <div className="bg-form-background duration-500 relative animate__animated animate__rotateInDownRight my-5 rounded-2xl flex flex-col w-74.25 h-100 max-w-349">
      <div onClick={() => navigate(`/course/${courseId}`)}>
        <img
          className="max-w-87.25 cursor-pointer rounded-bl-none"
          src={Course1}
        />
      </div>

      <div className="flex transition-[10s] hover:transition-[10s] duration-1000 hover:translate-y-[-50px] flex-col drop-shadow-2xl rounded-2xl w-full relative bottom-15 min-h-55.5 bg-header-background py-6 px-3 gap-5">
        <h1 className="text-base leading-0.5 text-text-form font-bold text-[16px]">
          {title}
        </h1>

        <p className="text-sm h-10.5 w-68.25 text-text-form line-clamp-2">
          {describe}
        </p>

        <TeacherAndStar
          teacherId={teacherId}
          teacherName={teacherName}
          className={"w-full h-5"}
          rating={rating}
        />

        <div className="flex flex-row items-center justify-between bg-form-background text-primary-default gap-4">
          <Member capacity={capacity} />

          <div className="flex gap-3 relative font-bold text-[12px]">
            <span className="text-danger-default after:content-[''] after:w-17 after:absolute after:left-0 after:right-0 after:bottom-2 after:h-px after:bg-current after:-rotate-20">
              {5000000 + "تومان "}
            </span>

            <span className="px-1 text-success-default">
              {costPrice + "تومان "}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onCompare?.(courseId)}
          disabled={!isCompared && compareDisabled}
          className={`w-full rounded-lg py-2 text-sm font-bold transition-colors ${
            isCompared
              ? "bg-danger-default text-white"
              : "bg-primary-default text-white"
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isCompared ? "حذف از مقایسه" : "مقایسه دوره"}
        </button>
      </div>
    </div>
  );
};

export default CardDefault;
