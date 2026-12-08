
import { useTranslation } from "react-i18next";
import Subtract from "../../../../../public/images/Subtract.png";
import SubtractSkeleton from "../../../../../public/images/SubtractSkeleton.png";

const HeaderSection = () => {
const { t } = useTranslation("contactUs");
  return (
    <div className="relative flex flex-col items-center ">
      <div className="w-[clamp(300px,90vw,1320px)]  ">
        <img className="" src={Subtract} />
      </div>

      <div className="absolute flex flex-col items-center my-[clamp(20px,7vw,70px)] ">
        <h1 className="text-[clamp(20px,4vw,50px)] font-bold text-white  ">
          {t("header.title")}
        </h1>
        <p className=" text-[clamp(8px,2vw,32px)] font-bold text-white ">
          {t("header.description")}
        </p>
      </div>
    </div>
  );
};

export default HeaderSection;
