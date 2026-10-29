import Button from "../../atom/button/Button";
import { useEffect, useState } from "react";

const CourseCard = ({
  title,
  description,
  price,
  newPrice,
  image,
}) => {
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
  return (
    <div className="w-full   h-75 mb-[40px] flex justify-center ">
      <div className= " flex justify-center items-center h-75 min-h-[200px] min-w-[150px]  max-w-[300px] ">
        <div className="flex justify-center items-center  min-h-[200px] min-[1220px]:h-[270px]  w-[300px]  min-w-[100px] 
          bg-cover bg-no-repeat  bg-size-[100%_100%] rounded-[100px] ml-[30px]"
          style={{ backgroundImage: `url("${cardImage}")` }}
          >
          
        </div>
       
      </div>

      <div className="w-[671px] h-auto relative text-landing-title-text-heading">
        <h3 className=" min-[700px]:text-[20px] min-[600px]:text-[17px] min-[400px]:text-[15px]  font-bold  leading-28 text-right "> {title} </h3>

        <p className="max-[378px]:mt-26 line-clamp-3 w-fill  min-[700px]:text-[15px] min-[600px]:text-[13px] min-[400px]:text-[10px] font-bold ">
          {description}
        </p>

        <div className=" mt-4 flex gap-4 ">
          <div className="relative flex max-[600px]:h-[30px] ">
            <div className="relative rounded-4xl bg-danger-neutral-light min-[700px]:text-[15px] min-[600px]:text-[13px] min-[400px]:text-[10px] px-[30px] max-[600px]:pr-[15px]  py-[5%] font-bold text-danger-primary-stroke ">
              <span className="line-through"> {price} تومان</span>
            </div>
            <div className="rounded-full text-danger-primary-stroke absolute -left-4 -top-1 bg-white border border-[#054F5F] font-bold
              flex justify-center items-center w-[45px]  max-[600px]:w-[35px]  h-[45px] max-[600px]:h-[35px] min-[600px]:text-[18px] min-[400px]:text-[13px]">
              10%
            </div>
          </div>

          <div className=" rounded-4xl bg-success-neutral-light text-base  min-[700px]:text-[15px] min-[600px]:text-[13px] min-[400px]:text-[10px]   px-2 mr-4 py-2 font-bold text-success-primary-strong">
            <span> {newPrice} تومان</span>
          </div>
        </div>

        <Button
          theme="light_default_primary"
          className="!mx-0 !mb-0 mt-2 max-[605px]:hidden absolute left-0 text-base rounded-4xl hover:bg-primary-hover font-semibold lg:mt-4 px-5 py-3 text-md"
        >
          <svg
            width="22"
            height="24"
            viewBox="0 0 22 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.8335 12C1.8335 8.46252 1.8335 6.69377 2.79856 5.5129C2.95292 5.32403 3.12304 5.14935 3.307 4.99087C4.45712 4 6.1798 4 9.62516 4L12.3752 4C15.8205 4 17.5432 4 18.6933 4.99087C18.8773 5.14935 19.0474 5.32403 19.2018 5.5129C20.1668 6.69377 20.1668 8.46252 20.1668 12C20.1668 15.5375 20.1668 17.3062 19.2018 18.4871C19.0474 18.676 18.8773 18.8506 18.6933 19.0091C17.5432 20 15.8205 20 12.3752 20H9.62516C6.1798 20 4.45712 20 3.307 19.0091C3.12304 18.8506 2.95292 18.676 2.79856 18.4871C1.8335 17.3062 1.8335 15.5375 1.8335 12Z"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9.1665 16H10.5415"
              stroke="white"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13.2915 16L16.4998 16"
              stroke="white"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M1.8335 9L20.1668 9"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          شروع یاد گیری
        </Button>


      </div>
      
    </div>
  );
};

export default CourseCard;
