import { useNavigate } from "react-router-dom";
import Star from "./CourseRating";
import { useEffect, useState } from "react";

function CoursesItemsCard({
  title,
  description,
  teacher,
  views,
  price,
  newPrice,
  courseRate,
  image,
  teacherId,
}) {
  const [cardImage, setCardImage] = useState("/public/javaScript.jpg");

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
        setCardImage("/public/javaScript.jpg");
      }
    };

    if (image) {
      img.src = image;
    }
    return () => {
      isActive = false;
    };
  }, [image]);

  const navigate = useNavigate();

  const cleanDescription = (() => {
    try {
      const parsed = JSON.parse(description);

      if (parsed.blocks) {
        return parsed.blocks
          .map((block) => block.data?.text || block.data?.caption || "")
          .filter(Boolean)
          .join(" ");
      }

      return description;
    } catch {
      return description;
    }
  })();
  console.log("امتیاز دوره:", courseRate);
  return (
    <div className=" relative group  transition-all duration-1000 flex flex-col justify-start items-center w-[355px] h-[351px]  mt-[50px]">
      <div
        className=" w-[280px] h-[240px] bg-cover bg-center bg-size-[100%_100%]   
          rounded-3xl overflow-hidden shadow-2xl
          flex flex-col justify-end items-start p-5
          transition-all duration-1000 ease-in-out"
        style={{ backgroundImage: `url("${cardImage}")` }}
      ></div>
      <div
        className="absolute top-50 flex flex-col gap-[14px] p-[12px] pb-[16px] pt-[16px] w-[280px] h-[200px]
          bg-background-carts shadow-[0px_50px_100px_0px_#48484840] rounded-[16px] 
          transition-transform duration-1000 group-hover:-translate-y-[45px]
          "
      >
        <div className="flex flex-col gap-[20px]  w-full p-[5px] ">
          <div className="flex flex-col w-full  justify-between gap-[10px] ">
            <p className="font-bold text-[16px] text-text-form line-clamp-1 ">
              {title}
            </p>
            <p className="h-[35px] font-400 text-[12px] text-landing-title-text-heading line-clamp-2 ">
              {cleanDescription}
            </p>
          </div>

          <div className="flex justify-between w-full h-[32px] ">
            <div className="flex w-[50px] items-center h-[32px] scale-[0.6] origin-right">
              <Star rating={courseRate || 0} />
            </div>
            <div
              onClick={() => navigate(`/teacherdetails/${teacherId}`)}
              className="flex  items-center bg-[#0cbde2] w-[110px] h-[32px] gap-[6px] p-[4px] rounded-[8px] "
            >
              <img
                className="w-[24px] h-[24px]"
                src="../../../../public/CourseDetail/teaching.png"
              />
              <p className="font-bold text-[10px] text-[#FFFFFF]">{teacher} </p>
            </div>
          </div>
        </div>

        <div className="flex justify-between w-full h-[32px]  ">
          <div className="flex  items-center justify-center bg-neutral-courses w-[60px] h-[32px] gap-[6px] p-[4px] pl-[8px] pr-[8px] rounded-[8px] ">
            <img
              className="w-[24px] h-[24px]"
              src="../../../../public/student-card.svg"
            />
            <p className="font-bold text-[12px] text-[#0cbde2]">{views} </p>
          </div>
          <div className="relative flex justify-end items-center gap-[12px] w-auto h-[32px]  ">
            <p className="font-bold text-[12px] text-price-courses">
              {price} تومان
            </p>
            <p className="font-bold text-[12px] text-new-price-courses">
              {newPrice} تومان
            </p>
            <span className="absolute right-0 top-1/2 h-[1px] w-[70px] rotate-[-12deg] bg-price-courses"></span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoursesItemsCard;
