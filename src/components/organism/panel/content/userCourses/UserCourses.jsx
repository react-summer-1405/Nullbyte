import Button from "../../../../atom/button/Button";
import PanelSearch from "../../../../molecule/panelSearch/PanelSearch";
import { useNavigate } from "react-router-dom";
import { useUserCourse } from "../../../courses/content/hooks/Usecourses";
import PanelCard from "../../../../molecule/panelCard/PanelCard";
import { useTranslation } from "react-i18next";

const customButton = () => {
  return (
    <div>
      <Button
        className={
          "w-36 flex justify-center text-header-background font-bold items-center bg-primary-default h-11 rounded-full  max-[500px]:hidden "
        }
        theme={"light_default_primary"}
      >
        مشاهده جلسات
      </Button>
    </div>
  );
};

const UserCourses = () => {
  const { t, i18n } = useTranslation("panelContent");
  const direction = i18n.dir(i18n.language);

  const navigate = useNavigate();

  // const { data, isLoading } = useUserCourse({
  //   RowsOfPage: 5,
  // });

  // const showSkeleton = isLoading;

  // const response = data?.listOfMyCourses ?? [3, 2, 3];
  const response = [1, 2, 4];
  return (
    <div className="w-full flex flex-col gap-8" dir={direction}>
      <div>
        <h1 className="text-[32px] text-text-form font-bold">
          {t("content.userCourses.title")}
        </h1>
      </div>

      <div className="w-full h-240 relative flex flex-col gap-7 p-5 bg-header-background drop-shadow-2xl rounded-2xl">
        <div>
          <PanelSearch />
        </div>

        {/* {showSkeleton ? (
          <div className="flex flex-col gap-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex h-[70px] w-[1030px] items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="h-[60px] w-[90px] animate-pulse rounded-xl bg-[#E4E4E4]" />

                  <div className="flex flex-col gap-3">
                    <div className="h-4 w-[190px] animate-pulse rounded-md bg-[#E4E4E4]" />
                    <div className="h-3 w-[260px] animate-pulse rounded-md bg-[#E4E4E4]" />
                    <div className="h-3 w-[120px] animate-pulse rounded-md bg-[#E4E4E4]" />
                  </div>
                </div>

                <div className="h-10 w-10 animate-pulse rounded-xl bg-[#E4E4E4]" />
              </div>
            ))}
          </div>
        ) : response.length === 0 ? (
          <div className="flex flex-col justify-center items-center gap-15 relative top-20">
            <p className="text-[32px] font-bold text-text-form">
              {t("content.userCourses.empty")}
            </p>

            <Button
              onClick={() => navigate("/courses")}
              className={
                "text-[20px] text-white bg-primary-default rounded-full"
              }
            >
              <p>{t("content.userCourses.viewCourses")}</p>
            </Button>
          </div>
        ) : ( */}
        <div className="relative">
          {response.map((value) => {
            return (
              <div className="w-[1040px] my-2  rounded-2xl p-2 drop-shadow-2xl bg-header-background justify-between items-center flex ">
                <PanelCard
                  title={value.title || "عنوان"}
                  miniDescribe={value.miniDescribe || "توضیحات کوتاه"}
                  teacherName={value.teacherName || "نام استاد"}
                  text={t("content.userCourses.view")}
                  imgUrl={value.imgUrl}
                  isButton={false}
                  customButton={customButton()}
                />

                <div>
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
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
            );
          })}

          <div
            dir="ltr"
            className="max-w-80.5 flex justify-between items-center h-12 bg-header-background drop-shadow-4xl absolute top-129 rounded-2xl right-110"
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

            <div className="border mx-5 rounded-lg text-white text-center leading-12 text-[16px] font-bold w-11 h-12 bg-primary-default">
              2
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
        {/* )} */}
      </div>
    </div>
  );
};

export default UserCourses;
