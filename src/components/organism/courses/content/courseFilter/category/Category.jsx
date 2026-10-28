import useTechnologies from "../../../../../../core/hooks/useTechnologies";
import CheckBox from "../../../../../atom/codeInput/CheckBox";
import FilterHeader from "../../../../../molecule/filterHeaderSection/FilterHeader";
import { useState } from "react";
const Category = () => {
  const [open, setopen] = useState(true);

  const { data } = useTechnologies();

  const tech = data ?? [];

  return (
    <div
      onClick={() => setopen((prev) => !prev)}
      className={` w-74  overflow-hidden ${open ? "max-h-45 overflow-y-auto " : ""} max-h-10 m-1 duration-500 scrollbar-none  border-b  border-[#CCCCCC]`}
    >
      <FilterHeader open={open} text={"دسته بندی"} />
      <div>
        {tech.map((value, index) => {
          return (
            <div key={index}>
              <CheckBox text={value.techName} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Category;
