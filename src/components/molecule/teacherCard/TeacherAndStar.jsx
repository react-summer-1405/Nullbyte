import { useNavigate } from "react-router-dom";
import Button from "../../atom/button/Button";
import Star from "../../atom/star/Star";
const TeacherAndStar = ({
  className,
  teacherName,
  rating,
  showSkeleton = false,
  teacherId,
}) => {
  const navigate = useNavigate();

  return (
    <div
      className={`${className} relative  h-4 flex flex-row-reverse items-center w-83 justify-between`}
    >
      <Star rating={rating} showSkeleton={showSkeleton} />
      <Button
        onClick={() => navigate(`/teacherdetails/${teacherId}`)}
        className={"flex justify-center    items-center rounded-lg  h-8"}
        theme={"light_default_primary"}
      >
        <svg
          width="22"
          height="20"
          viewBox="0 0 22 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.750244 18.75C3.04191 12.75 9.45858 18.75 11.7502 12.75"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke="white"
          />
          <path
            d="M14.2502 12.75H15.7515C18.1086 12.75 19.2871 12.75 20.0193 12.0178C20.7515 11.2855 20.7515 10.107 20.7515 7.75V5.75C20.7515 3.39298 20.7515 2.21447 20.0193 1.48223C19.2871 0.75 18.1086 0.75 15.7515 0.75H11.7515C9.39452 0.75 8.21601 0.75 7.48378 1.48223C6.86336 2.10264 6.76862 3.04344 6.75415 4.75"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke="white"
          />
          <circle
            cx="6.25024"
            cy="10.25"
            r="2.5"
            stroke="white"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M10.7502 4.75H16.7502M16.7502 8.75H13.7502"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke="white"
          />
        </svg>
        {showSkeleton ? (
          <span className="block w-20 h-3 rounded-sm bg-[#E4E4E4] animate-pulse" />
        ) : (
          <p className="font-bold line-clamp-1 text-bold text-[12px]">
            {teacherName}
          </p>
        )}
      </Button>
    </div>
  );
};

export default TeacherAndStar;
