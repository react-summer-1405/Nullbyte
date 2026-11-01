import { useState } from "react";
import FilterHeader from "../../../../../molecule/filterHeaderSection/FilterHeader";
import CheckBox from "../../../../../atom/codeInput/CheckBox";
import { useDispatch } from "react-redux";
import { setRowsOfPage } from "../../../../../store/courses/CoursesStateManagment";
import Range from "./Range";

const PriceRange = ({ className }) => {
  const min = 0;
  const max = 10000000;
  const step = 100000;
  const [minPrice, setminPrice] = useState(0);
  const [maxPrice, setmaxPrice] = useState(10000000);
  const [open, setopen] = useState(true);
  const [checkedIds, setCheckedIds] = useState(["همه"]);
  const dispatch = useDispatch();
  const PriceOption = ["همه"];

  const handleMin = (price) =>
    setminPrice(Math.min(Number(price.target.value), maxPrice - step));
  dispatch(setRowsOfPage({ key: "CostDown", value: minPrice }));

  const handleMax = (price) =>
    setmaxPrice(Math.max(Number(price.target.value), minPrice + step));
  dispatch(setRowsOfPage({ key: "CostUp", value: maxPrice }));

  const minPercent = ((minPrice - min) / (max - min)) * 100;
  const maxPercent = ((maxPrice - min) / (max - min)) * 100;
  const handleFilter = (value) => {
    const newFilter = checkedIds.includes(value)
      ? checkedIds.filter((selected) => selected !== value)
      : [value];

    setCheckedIds(newFilter);
    if (newFilter.includes("رایگان")) {
      dispatch(setRowsOfPage({ key: "CostUp", value: 0 }));
      console.log(newFilter);
    }
    if (newFilter.includes("فقط پولی"))
      dispatch(setRowsOfPage({ key: "CostDown", value: 10 }));
  };

  return (
    <div
      className={`w-74 ${className} ${open ? "max-h-100 overflow-y-auto" : ""}  max-h-10 overflow-hidden cursor-pointer  border-b border-[#CCCCCC] pb-4`}
    >
      <div onClick={() => setopen((prev) => !prev)}>
        <FilterHeader open={open} text={"قیمت"} />
      </div>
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
      <div className="  w-80 ">
        {PriceOption.map((value) => {
          return (
            <CheckBox
              text={value}
              rememberMe={checkedIds.includes(value)}
              setrememberMe={() => handleFilter(value)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default PriceRange;
