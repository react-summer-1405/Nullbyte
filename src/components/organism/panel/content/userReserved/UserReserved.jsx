import PanelSearch from "../../../../molecule/panelSearch/PanelSearch";
import Range from "../../../courses/content/courseFilter/range/Range";
import { useState } from "react";
import Button from "../../../../atom/button/Button";
import { useNavigate } from "react-router-dom";
import PanelCard from "../../../../molecule/panelCard/PanelCard";
const UserReserved = () => {
  const navigate = useNavigate();
  const min = 0;
  const max = 10000000;
  const step = 100000;
  const [minPrice, setminPrice] = useState(0);
  const [maxPrice, setmaxPrice] = useState(10000000);
  const minPercent = ((minPrice - min) / (max - min)) * 100;
  const maxPercent = ((maxPrice - min) / (max - min)) * 100;
  const handleMin = (price) => {
    setminPrice(Math.min(Number(price.target.value), maxPrice - step));
  };

  const handleMax = (price) => {
    setmaxPrice(Math.max(Number(price.target.value), minPrice + step));
  };

  const response = [1];
  return (
    <div className="">
      <h1 className="font-bold text-[32px] text-text-form ">رزرو های من</h1>
      <div className="w-[1070px] h-[695px] rounded-2xl bg-header-background drop-shadow-2xl rounde-2xl p-5 ">
        <div className="flex justify-between items-center">
          <PanelSearch />
          <Range
            min={min}
            max={max}
            minPercent={minPercent}
            maxPercent={maxPercent}
            minPrice={minPrice}
            maxPrice={maxPrice}
            step={step}
            handleMax={handleMax}
            handleMin={handleMin}
          />
        </div>
        <div>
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
            <div>
              {response.map((value) => {
                return (
                  <div className="flex justify-between items-center">
                    <PanelCard
                      title={"value.title"}
                      miniDescribe={"value.miniDescribe"}
                      teacherName={"value.teacherName"}
                      text={"شروع یادگیری"}
                    />
                    <div className="w-10  h-8 p-1 border bg-header-background border-neutral-300 rounded-full ">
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
                      </svg>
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

export default UserReserved;
