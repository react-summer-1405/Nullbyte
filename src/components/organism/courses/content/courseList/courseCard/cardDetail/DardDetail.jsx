import Button from "../../../../../../atom/button/Button";
import TeacherAndStar from "../../../../../../molecule/teacherCard/TeacherAndStar";
import Price from "../../../../../../atom/price/Price";
import Member from "../../../../../../molecule/member/Member";
import { useNavigate } from "react-router-dom";
const DardDetail = ({
  title,
  describe,
  teacherName,
  price,
  capacity,
  rating,
  onClick,
  courseId,
}) => {
  const navigate = useNavigate();
  return (
    <div className="w-lg max-h-73  gap-4 flex flex-col justify-center items-start relative text-landing-title-text-heading">
      <div className="flex flex-col leading-5 gap-5">
        <h3 className=" min-[700px]:text-[20px] min-[600px]:text-[17px] min-[400px]:text-[15px]  font-bold   text-right ">
          {title}
        </h3>

        <p className="max-[378px]:mt-26 w-fill w-[97%] line-clamp-3 min-[700px]:text-[15px] min-[600px]:text-[13px] min-[400px]:text-[10px] font-bold ">
          {describe}
        </p>
      </div>
      <div className="flex justify-between w-[97%] h-14   items-center ">
        <Price price={price} />
        <Member capacity={capacity} />
      </div>

      <TeacherAndStar
        teacherName={teacherName}
        className={"w-full h-8 flex-row-reverse"}
        rating={rating}
        onClick={onClick}
      />
      <div className="flex items-end justify-end w-full">
        <Button
          onClick={() => navigate(`/course/${courseId}`)}
          theme="light_default_primary"
          className="mx-0! mb-0!   w-44 h-12     max-[605px]:hidden left-3 relative  text-base rounded-xl hover:bg-primary-hover font-semibold lg:mt-4 px-5 py-3 text-[16px]"
        >
          <svg
            width="22"
            height="24"
            viewBox="0 0 22 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.8335 12C1.8335 8.46252 1.8335 6.69377 2.79856 5.5129C2.95292 5.32403 3.12304 5.14935 3.307 4.99087C4.45712 4 6.1798 4 9.62516 4L12.3752 4C15.8205 4 17.5432 4 18.6933 4.99087C18.8773 5.14935 19.0474 5.32403 19.2018 5.5129C20.1668 6.69377 20.1668 8.46252 20.1668 12C20.1668 15.5375 20.1668 17.3062 19.2018 18.4871C19.0474 18.676 18.8773 18.8506 18.6933 19.0091C17.5432 20 15.8205 20 12.3752 20H9.62516C6.1798 20 4.45712 20 3.307 19.0091C3.12304 18.8506 2.95292 18.676 2.79856 18.4871C1.8335 17.3062 1.8335 15.5375 1.8335 12Z"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9.1665 16H10.5415"
              stroke="white"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13.2915 16L16.4998 16"
              stroke="white"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M1.8335 9L20.1668 9"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          شروع یاد گیری
        </Button>
      </div>
    </div>
  );
};

export default DardDetail;
