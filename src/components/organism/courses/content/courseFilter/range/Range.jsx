
import { useTranslation } from "react-i18next";

const Range = ({
  minPercent,
  maxPercent,
  min,
  max,
  step,
  minPrice,
  maxPrice,
  handleMin,
  handleMax,
}) => {
  const { t } = useTranslation("courseFilters");

  return (
    <div>
      <div className="relative   w-72 mt-6 h-2 ">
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
          className="range-thumb z-10 "
        />
      </div>

      <div className="mt-4 flex text-range-thumb justify-between px-4 text-sm">
        <p>
          {t("price.from")} {minPrice} {t("price.currency")}
        </p>
        <p>
          {t("price.to")} {maxPrice} {t("price.currency")}
        </p>
      </div>
    </div>
  );
};

export default Range;
