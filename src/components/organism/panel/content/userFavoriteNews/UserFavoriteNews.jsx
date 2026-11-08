import PanelSearch from "../../../../molecule/panelSearch/PanelSearch";
import Button from "../../../../atom/button/Button";
import { useNavigate } from "react-router-dom";
import PanelCard from "../../../../molecule/panelCard/PanelCard";
import { useUserFavoriteNews } from "../../../courses/content/hooks/Usecourses";
const UserFavoriteNews = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useUserFavoriteNews();

  const showSkeleton = isLoading;
  const response = data?.myFavoriteNews ?? [];
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-bold text-[32px] max-[600px]:text-[25px] text-text-form my-5">
        علاقه مندی مقالات
      </h1>
      <div className="w-full h-auto  flex flex-col gap-10 rounded-2xl bg-header-background drop-shadow-2xl rounde-2xl p-2 ">
        <div className="flex justify-between items-center">
          <PanelSearch />
        </div>
        <div>
          {showSkeleton ? (
            <div className="flex flex-col gap-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="flex h-[70px] w-full items-center justify-between"
                >
                  <div className="flex items-center gap-4">

                    <div className="h-[60px] w-[90px] shrink-0 animate-pulse rounded-xl bg-[#E4E4E4]" />


                    <div className="flex flex-col gap-3">
                      <div className="h-4 w-[190px] animate-pulse rounded-md bg-[#E4E4E4]" />
                      <div className="h-3 w-[260px] animate-pulse rounded-md bg-[#E4E4E4]" />
                      <div className="h-3 w-[120px] animate-pulse rounded-md bg-[#E4E4E4]" />
                    </div>
                  </div>


                  <div className="h-10 w-[72px] shrink-0 animate-pulse rounded-full bg-[#E4E4E4]" />
                </div>
              ))}
            </div>
          ) : response.length === 0 ? (
            <div className="flex flex-col justify-center items-center gap-15 relative top-20">
              <p className="text-[32px] font-bold text-text-form ">
                مقاله ای یافت نشد
              </p>
              <Button
                onClick={() => navigate("/news")}
                className={
                  "text-[20px] text-white bg-primary-default rounded-full  "
                }
              >
                <p>مشاهده لیست مقالات</p>
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-5 ">
              {response.map((value) => {
                console.log("Favorite news:", value);
                return (
                  <div className="flex  justify-between  items-center gap-2 p-5  shadow-[0px_4px_20px_0px_#00000030] rounded-[20px]">
                    <PanelCard
                      title={value.title}
                      miniDescribe={value.news?.miniDescribe}
                      teacherName={value.auther}
                      imgUrl={value.currentImageAddressTumb}
                      isButton={false}
                    />
                    <div className=" flex max-[500px]:flex-col gap-2    p-2  justify-center items-center mx-2 border bg-header-background border-neutral-300 rounded-full ">
                      <div>
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M21.544 11.045C21.848 11.4713 22 11.6845 22 12C22 12.3155 21.848 12.5287 21.544 12.955C20.1779 14.8706 16.6892 19 12 19C7.31078 19 3.8221 14.8706 2.45604 12.955C2.15201 12.5287 2 12.3155 2 12C2 11.6845 2.15201 11.4713 2.45604 11.045C3.8221 9.12944 7.31078 5 12 5C16.6892 5 20.1779 9.12944 21.544 11.045Z"
                            stroke-width="1.5"
                            stroke="#909090"
                          />
                          <path
                            d="M15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12Z"
                            stroke-width="1.5"
                            stroke="#909090"
                          />
                        </svg>
                      </div>
                      <div
                        className="cursor-pointer"
                        onClick={() => {

                          console.log(value.id);
                        }}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="text-danger-default"
                        >
                          <path
                            d="M19 5L5 19M5 5L19 19"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke="currentColor"
                          />
                        </svg>{" "}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserFavoriteNews;
