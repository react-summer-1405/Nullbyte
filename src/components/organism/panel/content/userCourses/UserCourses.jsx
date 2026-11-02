import Button from "../../../../atom/button/Button";
import PanelSearch from "../../../../molecule/panelSearch/PanelSearch";
import Course1 from "../../../../../../public/images/1001Rec.png";
import { useNavigate } from "react-router-dom";
import { useUserCourse } from "../../../courses/content/hooks/Usecourses";

const UserCourses = () => {
  const navigate = useNavigate();

  const { data } = useUserCourse({ RowsOfPage: 5 });

  const response = data?.listOfMyCourses ?? [];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-[32px] text-text-form font-bold  ">دوره های من</h1>
      </div>
      <div className="w-[1070px] h-[690px] relative flex flex-col gap-7 p-5 bg-header-background drop-shadow-2xl rounded-2xl ">
        <div>
          <PanelSearch />
        </div>
        {response.length === 0 ? (
          <div className="flex flex-col justify-center items-center gap-15 relative top-20">
            <p className="text-[32px] font-bold text-text-form ">
              شما دوره ای ندارید
            </p>
            <Button
              onClick={() => navigate("/courses")}
              className={
                "text-[20px] text-white bg-primary-default rounded-full  "
              }
            >
              <p>مشاهده لیست دوره ها</p>
            </Button>
          </div>
        ) : (
          <div className="relative">
            <div className="w-[1030px] justify-between items-center  flex h-[70px]  ">
              <div>
                <img className="w-30 h-17" src={Course1} />
              </div>
              <p className="w-[118px] h-[30px] text-right  line-clamp-1 text-[20px] text-text-form   ">
                name
              </p>
              <p className=" w-[228px] h-6 line-clamp-1  text-[16px] text-text-describe ">
                describe
              </p>
              <p className=" w-[141px] h-6 text-[16px] text-text-form ">
                teacherName
              </p>
              <Button
                theme={"default"}
                className={
                  "w-[143px] flex justify-center items-center bg-primary-default h-10 rounded-full "
                }
              >
                <p className="text-[16px] text-white font-bold ">مشاهده</p>{" "}
              </Button>
              <div>
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="0.5"
                    y="0.5"
                    width="39"
                    height="39"
                    rx="19.5"
                    fill="white"
                  />
                  <rect
                    x="0.5"
                    y="0.5"
                    width="39"
                    height="39"
                    rx="19.5"
                    stroke="#B5B5B5"
                  />
                  <path
                    d="M29.544 19.045C29.848 19.4713 30 19.6845 30 20C30 20.3155 29.848 20.5287 29.544 20.955C28.1779 22.8706 24.6892 27 20 27C15.3108 27 11.8221 22.8706 10.456 20.955C10.152 20.5287 10 20.3155 10 20C10 19.6845 10.152 19.4713 10.456 19.045C11.8221 17.1294 15.3108 13 20 13C24.6892 13 28.1779 17.1294 29.544 19.045Z"
                    stroke-width="1.5"
                    stroke="#909090"
                  />
                  <path
                    d="M23 20C23 18.3431 21.6569 17 20 17C18.3431 17 17 18.3431 17 20C17 21.6569 18.3431 23 20 23C21.6569 23 23 21.6569 23 20Z"
                    stroke-width="1.5"
                    stroke="#909090"
                  />
                </svg>
              </div>
            </div>
            <div
              dir="ltr"
              className="max-w-80.5 flex  justify-between items-center h-12 bg-header-background  drop-shadow-4xl absolute top-129  rounded-2xl right-110  "
            >
              <div>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15.0013 20.67C14.8113 20.67 14.6213 20.6 14.4713 20.45L7.95125 13.93C6.89125 12.87 6.89125 11.13 7.95125 10.07L14.4713 3.55002C14.7613 3.26002 15.2413 3.26002 15.5312 3.55002C15.8212 3.84002 15.8212 4.32002 15.5312 4.61002L9.01125 11.13C8.53125 11.61 8.53125 12.39 9.01125 12.87L15.5312 19.39C15.8212 19.68 15.8212 20.16 15.5312 20.45C15.3813 20.59 15.1912 20.67 15.0013 20.67Z"
                    fill="#A6A6A6"
                  />
                </svg>
              </div>
              <div className="border mx-5 rounded-lg text-white text-center leading-12 text-[16px] font-bold w-11 h-12 bg-primary-default ">
                1
              </div>
              <div>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.99875 3.32998C9.18875 3.32998 9.37875 3.39998 9.52875 3.54998L16.0488 10.07C17.1087 11.13 17.1087 12.87 16.0488 13.93L9.52875 20.45C9.23875 20.74 8.75875 20.74 8.46875 20.45C8.17875 20.16 8.17875 19.68 8.46875 19.39L14.9887 12.87C15.4687 12.39 15.4687 11.61 14.9887 11.13L8.46875 4.60998C8.17875 4.31998 8.17875 3.83998 8.46875 3.54998C8.61875 3.40998 8.80875 3.32998 8.99875 3.32998Z"
                    fill="#A6A6A6"
                  />
                </svg>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserCourses;
