
import { Link } from "react-router-dom";

function TeacherCard({
  teacherId,
  fullName,
  courseCounts,
  pictureAddress,
}) {
  return (
    <Link
      to={`/teacherdetails/${teacherId}`}
      className="block"
    >
      <div className="group w-[230px]">
        <div
          className="flex items-end overflow-hidden w-[100%] h-[300px]
          bg-[url('../../../../public/Subtract.png')] bg-bottom bg-size-[230px_200px]
          bg-no-repeat rounded-[40px] transition-all duration-1000
          group-hover:bg-size-[230px_190px]"
        >
          <img
            src={pictureAddress || "/images/teacherCardImg.png"}
            alt={fullName || "استاد"}
            className="w-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
        </div>

        <h3 className="mt-5 text-2xl text-text-h1 font-bold">
          {fullName}
        </h3>

        <p className="mt-2 text-text-h1 text-lg">
          طراحی وب سایت
        </p>

        <p className="text-lg text-text-h1">
          تعداد دوره ها : {courseCounts} دوره
        </p>
      </div>
    </Link>
  );
}

export default TeacherCard;
