import { useState } from "react";
import FilterHeader from "../../../../../molecule/filterHeaderSection/FilterHeader";
import CheckBox from "../../../../../atom/codeInput/CheckBox";
import { useDispatch } from "react-redux";
import { setRowsOfPage } from "../../../../../store/courses/CoursesStateManagment";
const min = 0;
const max = 10000000;
const step = 100000;

const PriceRange = () => {
  const [minPrice, setminPrice] = useState(0);
  const [maxPrice, setmaxPrice] = useState(10000000);
  const [open, setopen] = useState(true);
  const [checkedIds, setCheckedIds] = useState(["همه"]);
  const dispatch = useDispatch();
  const PriceOption = ["همه", "رایگان", "فقط پولی"];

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
      className={`w-74 ${open ? "max-h-100 overflow-y-auto" : ""}  max-h-10 overflow-hidden cursor-pointer  border-b border-[#CCCCCC] pb-4`}
    >
      <div onClick={() => setopen((prev) => !prev)}>
        <FilterHeader open={open} text={"قیمت"} />
      </div>
      <div className="relative   w-72 mt-6 h-2">
        <div className="absolute inset-0 rounded-full  bg-rectangle-border" />

        <div
          className={`absolute h-full rounded-full  bg-range-thumb`}
          style={{
            insetInlineStart: `${minPercent}%`,
            insetInlineEnd: `${100 - maxPercent}%`,
          }}
        />

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={minPrice}
          onChange={handleMin}
          className="range-thumb z-10"
        />

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxPrice}
          onChange={handleMax}
          className="range-thumb z-10"
        />
      </div>

      <div className="mt-4 flex text-primary-default justify-between px-4 text-sm">
        <p>از {minPrice} تومان</p>
        <p>تا {maxPrice} تومان</p>
      </div>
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
