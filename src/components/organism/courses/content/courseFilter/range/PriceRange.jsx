import { useState } from "react";
import FilterHeader from "../../../../../molecule/filterHeaderSection/FilterHeader";
import CheckBox from "../../../../../atom/codeInput/CheckBox";
const min = 0;
const max = 10000000;
const step = 100000;

const PriceRange = () => {
  const [minValue, setminValue] = useState(2000000);
  const [maxValue, setmaxVal] = useState(7000000);
  const [open, setopen] = useState(true);
  const [filter, setfilter] = useState(false);

  const handleMin = (price) =>
    setminValue(Math.min(Number(price.target.value), maxValue - step));

  const handleMax = (price) =>
    setmaxVal(Math.max(Number(price.target.value), minValue + step));

  const minPercent = ((minValue - min) / (max - min)) * 100;
  const maxPercent = ((maxValue - min) / (max - min)) * 100;

  return (
    <div
      className={`w-74 ${open ? "max-h-100 overflow-y-auto" : ""} max-h-10 overflow-hidden cursor-pointer  border-b border-[#CCCCCC] pb-4`}
    >
      <div onClick={() => setopen((prev) => !prev)}>
        <FilterHeader open={open} text={"قیمت"} />
      </div>
      <div className="relative  w-72 mt-6 h-2">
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
          value={minValue}
          onChange={handleMin}
          className="range-thumb z-10"
        />

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxValue}
          onChange={handleMax}
          className="range-thumb z-10"
        />
      </div>

      <div className="mt-4 flex justify-between px-4 text-sm">
        <p>از {minValue} تومان</p>
        <p>تا {maxValue} تومان</p>
      </div>
      <div className="flex justify-center w-80 gap-1">
        <CheckBox
          rememberMe={filter}
          setrememberMe={setfilter}
          text={"فقط رایگان"}
        />
        <CheckBox
          rememberMe={filter}
          setrememberMe={setfilter}
          text={"فقط پولی"}
        />
        <CheckBox rememberMe={filter} setrememberMe={setfilter} text={"همه"} />
      </div>
    </div>
  );
};

export default PriceRange;
