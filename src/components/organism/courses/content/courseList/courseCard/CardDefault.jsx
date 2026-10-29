import Course1 from "../../../../../../../public/images/1001Rec.png";
import Member from "../../../../../molecule/member/Member";
import TeacherAndStar from "../../../../../molecule/teacherCard/TeacherAndStar";

const CardDefault = ({
  title,
  describe,
  costPrice,
  upPrice,
  teacherName,
  capacity,

  rating,
}) => {
  return (
    <div className="bg-form-background relative animate__animated animate__rotateInDownRight     rounded-2xl flex flex-col w-74.25 h-100 max-w-349">
      <div>
        <img className="max-w-87.25 rounded-bl-none" src={Course1} />
      </div>
      <div className="flex flex-col drop-shadow-2xl rounded-2xl w-full relative bottom-15 h-55.5 bg-header-background py-6 px-3 gap-5 ">
        <h1 className="text-base leading-0.5 text-text-form font-bold text-[16px]">
          {title}
        </h1>
        <p className="text-sm h-10.5    w-68.25 text-text-form  line-clamp-2">
          {describe}
        </p>
        <TeacherAndStar
          teacherName={teacherName}
          className={"w-full  h-5"}
          rating={rating}
        />
        <div className="flex flex-row items-center justify-between bg-form-background text-primary-default gap-4">
          <Member capacity={capacity} />

          <div className="flex gap-3 relative font-bold text-[12px]">
            {upPrice && (
              <span className="text-danger-default after:content-[''] after:w-17 after:absolute after:left-0 after:right-0 after:bottom-2 after:h-px after:bg-current after:-rotate-20   ">
                {upPrice}
              </span>
            )}

            <span className=" px-1 text-success-default">
              {costPrice + "تومان "}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDefault;
