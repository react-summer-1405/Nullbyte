import Subtract from "../../../../../public/images/Subtract.png";
import SubtractSkeleton from "../../../../../public/images/SubtractSkeleton.png";

const HeaderSection = ({ showSkeleton }) => {
  return (
    <div className="relative flex flex-col items-center ">
      <div className="w-[clamp(300px,90vw,1320px)]  ">
         <img className="" src={showSkeleton ? SubtractSkeleton : Subtract} />
      </div>
       {!showSkeleton && (
      <div className="absolute flex flex-col items-center my-[clamp(20px,7vw,70px)] ">
        <h1 className="text-[clamp(20px,4vw,50px)] font-bold text-white  ">
          تماس با ما
        </h1>
        <p className=" text-[clamp(8px,2vw,32px)] font-bold text-white ">
          با دریافت پشتیبانی با اکادمی بحر در ارتباط باشید
        </p>
      </div>
         )}
    </div>
  );
};

export default HeaderSection;
