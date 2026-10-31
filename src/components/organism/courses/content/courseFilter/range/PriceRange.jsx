import { useState, useEffect } from "react";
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
  const [showSkeleton, setShowSkeleton] = useState(true);

  const dispatch = useDispatch();
  const PriceOption = ["همه", "رایگان", "فقط پولی"];

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleMin = (event) => {
    const newPrice = Math.min(Number(event.target.value), maxPrice - step);
    setminPrice(newPrice);
    dispatch(setRowsOfPage({ key: "CostDown", value: newPrice }));
  };

  const handleMax = (event) => {
    const newPrice = Math.max(Number(event.target.value), minPrice + step);
    setmaxPrice(newPrice);
    dispatch(setRowsOfPage({ key: "CostUp", value: newPrice }));
  };

  const minPercent = ((minPrice - min) / (max - min)) * 100;
  const maxPercent = ((maxPrice - min) / (max - min)) * 100;

  const handleFilter = (value) => {
    const newFilter = checkedIds.includes(value)
      ? checkedIds.filter((selected) => selected !== value)
      : [value];

    setCheckedIds(newFilter);

    if (newFilter.includes("رایگان")) {
      dispatch(setRowsOfPage({ key: "CostUp", value: 0 }));
    }

    if (newFilter.includes("فقط پولی")) {
      dispatch(setRowsOfPage({ key: "CostDown", value: 10 }));
    }
  };

  return (
    <div
      className={`w-74 ${
        open ? "max-h-100 overflow-y-auto" : "max-h-10 overflow-hidden"
      } cursor-pointer border-b border-[#CCCCCC] pb-4`}
    >
      <div onClick={() => setopen((prev) => !prev)}>
        <FilterHeader open={open} text={"قیمت"} />
      </div>

      {/* Price Slider */}
      <div className="relative w-72 mt-6 h-2">
        {showSkeleton ? (
          <div className="absolute inset-0 rounded-full bg-[#E4E4E4] animate-pulse" />
        ) : (
          <>
            <div className="absolute inset-0 rounded-full bg-rectangle-border" />

            <div
              className="absolute h-full rounded-full bg-range-thumb"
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
          </>
        )}
      </div>

      {/* Min / Max Prices */}
      <div className="mt-4 flex text-primary-default justify-between px-4 text-sm">
        {showSkeleton ? (
          <>
            <div className="h-4 w-24 rounded-md bg-[#E4E4E4] animate-pulse" />
            <div className="h-4 w-24 rounded-md bg-[#E4E4E4] animate-pulse" />
          </>
        ) : (
          <>
            <p>از {minPrice} تومان</p>
            <p>تا {maxPrice} تومان</p>
          </>
        )}
      </div>

      {/* Price Options */}
      <div className="w-80">
        {showSkeleton ? (
          <div className="flex flex-col gap-4 py-3 animate-pulse">
            {PriceOption.map((value) => (
              <div key={value} className="flex items-center gap-3">
                <div className="h-5 w-5 shrink-0 rounded-md bg-[#E4E4E4]" />
                <div className="h-4 w-32 rounded-md bg-[#E4E4E4]" />
              </div>
            ))}
          </div>
        ) : (
          PriceOption.map((value) => (
            <CheckBox
              key={value}
              text={value}
              rememberMe={checkedIds.includes(value)}
              setrememberMe={() => handleFilter(value)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default PriceRange;