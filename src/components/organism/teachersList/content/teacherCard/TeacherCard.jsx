import Pagination from "../../../../molecule/Pagination/Pagination";
import teacherImg from "../../../../../../public/images/teacher.png";
const TeacherCard = ({ name, category, courseCount, onClick }) => {
  return (
    <div onClick={onClick} className="flex cursor-pointer flex-col gap-5">
      <div>
        <img className="w-[298px] h-[386px] " src={teacherImg} />
      </div>
      <h2 className="text-[32px] font-bold text-text-form ">{name}</h2>
      <div>
        <p className="text-[24px] text-text-form ">{category}</p>
        <p className="text-text-form text-[24px]">
          {" "}
          {`تعداد دوره ها:${courseCount}`}{" "}
        </p>
      </div>
      <Pagination totalPages={1} currentPage={1} />
    </div>
  );
};

export default TeacherCard;
