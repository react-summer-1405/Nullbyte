
import { useState } from "react";
import Button from "../../../../../../atom/button/Button";
import { useDispatch } from "react-redux";
import { setRowsOfPage } from "../../../../../../store/courses/CoursesStateManagment";
import SortingHeader from "../../../../../../molecule/sorting header/SortingHeader";
import { useTranslation } from "react-i18next";

const Trend = () => {
  const { t } = useTranslation("trend");

  const [sortBy, setSortBy] = useState("popular");

  const dispatch = useDispatch();

  const handleSwap = () => {
    if (sortBy === "popular") {
      dispatch(setRowsOfPage({ key: "SortType", value: "asc" }));
    }
    if (sortBy === "mostViewed") {
      dispatch({ key: "SortType", value: "desc" });
    }
  };

  return (
    <div>
      {/* <Button
        theme={"default"}
        onClick={() => {
          setopen((prev) => !prev);
        }}
        className={`z-1000 max-sm:hidden   relative bg-input-background flex items-center  justify-center rounded-xl    h-12.5 w-47`}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-viewCard-icon"
        >
          <path
            d="M2.15 12.75H19.35C20.5083 12.75 20.75 12.5083 20.75 11.35V10.15C20.75 8.99173 20.5083 8.75 19.35 8.75H2.15C0.991733 8.75 0.75 8.99173 0.75 10.15V11.35C0.75 12.5083 0.991733 12.75 2.15 12.75Z"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke="currentColor"
          />
          <path
            d="M2.15 4.75H19.35C20.5083 4.75 20.75 4.50827 20.75 3.35V2.15C20.75 0.991733 20.5083 0.75 19.35 0.75H2.15C0.991733 0.75 0.75 0.991733 0.75 2.15V3.35C0.75 4.50827 0.991733 4.75 2.15 4.75Z"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke="CurrentColor"
          />
          <path
            d="M2.15 20.75H19.35C20.5083 20.75 20.75 20.5083 20.75 19.35V18.15C20.75 16.9917 20.5083 16.75 19.35 16.75H2.15C0.991733 16.75 0.75 16.9917 0.75 18.15V19.35C0.75 20.5083 0.991733 20.75 2.15 20.75Z"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke="currentColor"
          />
        </svg>
        <p className=" text-form-text-timer  text-[17px] cursor-pointer ">
          {items[0]}
        </p>
        <div
          className={`${open ? "rotate-180 transition-3" : ""}  transition-[1.5s] cursor-pointer`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-viewCard-icon"
          >
            <path
              d="M6.05036 9.10073C6.05036 9.10073 10.5028 15.0758 12.0839 15.067C13.665 15.0581 18.0502 9.03343 18.0502 9.03343"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke="currentColor"
            />
          </svg>
        </div>
      </Button>
      <div
        className={`bg-input-background max-sm:hidden p-3 ${
          open ? "opacity-100 translate-y-0 " : "opacity-0 -translate-y-2 "
        }  transition-[2s] hover:bg-primary-hover  relative bottom-5 rounded-xl z-500 h-14 flex  flex-col gap-3 text-[18px] items-center `}
      >
        <p
          onClick={() => {
            handleSwap(1);

            if (items[0] === "ارزان ترین ها") {
              dispatch(setRowsOfPage({ key: "SortType", value: "asc" }));
            }
            if (items[1] === "گران ترین ها") {
              dispatch(setRowsOfPage({ key: "SortType", value: "desc" }));
              console.log("first");
            }
          }}
          className="  hover:text-white text-form-text-timer cursor-pointer"
        >
          {items[1]}
        </p>
      </div> */}
      <SortingHeader
        onSortChange={setSortBy}
        sortBy={sortBy}
        label1={t("cheapest")}
        label2={t("mostExpensive")}
      />
    </div>
  );
};

export default Trend;
