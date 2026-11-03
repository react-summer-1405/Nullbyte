import CourseRating from "../courseCards/CourseRating";
import { useEffect, useState } from "react";

function TopCoursesCard({
  image,
  title,
  status,
  teacher,
  views,
  price,
  rating,

}) {
    const [cardImage, setCardImage] = useState("/public/Css3.jpg");
  
    useEffect(() => {
      let isActive = true;
      const img = new Image();
  
      img.onload = () => {
        if (isActive) {
          setCardImage(image);
        }
      };
  
      img.onerror = () => {
        if (isActive) {
          setCardImage("/public/Css3.jpg");
        }
      };
  
      if (image) {
        img.src = image;
      } 
      return () => {
        isActive = false;
      };
    }, [image]);
  return (
    <div className=" relative group  transition-all duration-1000 flex flex-col justify-start items-center w-[355px] h-[351px] cursor-pointer ">

      <div className="absolute flex flex-col justify-center items-center w-[60px] h-[60px] 
          bg-[url('../../../../public/star-off.svg')] bg-cover -top-7 left-0 -rotate-30
          transition-transform duration-1000 group-hover:rotate-0
          ">
        <p className="font-bold text-[14px] text-[#ffffff]">%22</p>
        <p className="font-bold text-[14px] text-[#ffffff]">تخفیف</p>
      </div>

      <div
        className=" w-[320px] h-[180px] bg-cover bg-center   
          rounded-3xl overflow-hidden shadow-2xl
          flex flex-col justify-end items-start p-5
          transition-all duration-1000 ease-in-out"
        style={{ backgroundImage: `url("${cardImage}")` }}

      >

      </div>
      <div className="absolute top-25 flex flex-col gap-[14px] p-[12px] pb-[16px] pt-[16px] w-[280px] h-[170px] 
          bg-background-carts shadow-[0px_50px_100px_0px_#48484880] rounded-[16px] 
          transition-transform duration-1000 group-hover:translate-y-[45px]
          ">

        <div className="flex flex-col gap-[20px] w-full p-[5px] ">
          <div className="flex w-full h-[32px] justify-between ">
            <p className="font-bold text-[16px] text-text-form">{title}</p>

            <div className="flex justify-center w-[105px] h-[10px] transition-all duration-500
               bg-warning-neutral rounded-[8px] rounded-t-none group-hover:h-[24px] ">
              <p className="opacity-0 text-[#272727] transition-all duration-500 
               group-hover:opacity-100  font-bold text-[12px]">{status} </p>   </div>
          </div>

          <div className="flex justify-between w-full h-[32px] ">
            <div className="flex w-[50px] items-center h-[32px] scale-[0.6] origin-right">
              <CourseRating rating={rating} />
            </div>
            <div className="flex  items-center bg-[#0cbde2] w-[110px] h-[32px] gap-[6px] p-[4px] rounded-[8px] ">
              <img className="w-[24px] h-[24px]" src="../../../../public/teaching.svg" />
              <p className="font-bold text-[10px] text-[#272727]">{teacher} </p>
            </div>
          </div>

        </div>

        <div className="flex justify-between w-full h-[32px]  ">
          <div className="flex  items-center justify-center bg-neutral-courses w-[60px] h-[32px] gap-[6px] p-[4px] pl-[8px] pr-[8px] rounded-[8px] " >
            <img className="w-[24px] h-[24px]" src="../../../../public/student-card.svg" />
            <p className="font-bold text-[12px] text-[#0cbde2]">{views} </p>
          </div>
          <div className="relative flex justify-end items-center gap-[12px] w-auto h-[32px]  ">
            <p className="font-bold text-[12px] text-price-courses">{price} تومان</p>
            <p className="font-bold text-[12px] text-new-price-courses">{price} تومان</p>
            <span className="absolute right-0 top-1/2 h-[1px] w-[70px] rotate-[-12deg] bg-price-courses"></span>
          </div>
        </div>
      </div>

    </div>
  );
}

export default TopCoursesCard;