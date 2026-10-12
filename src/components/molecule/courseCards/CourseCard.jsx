import Button from "../../atom/button/Button";

const CourseCard = ({ variant = "default" }) => {
  const isFeatured = variant === "featured";
  return (
    <div className="w-full  max-w-271.5 h-75 flex justify-between">
      <div className="h-75 w-100 max-[950px]:hidden">
        <img
          src="../../../../public/images/CourseImage1.png"
          className="h-full w-full px-7 py-[22.5px]"
        />
      </div>

      <div className="w-[671px] h-auto relative text-landing-title-text-heading">
        <h3 className="max-[378px]:hidden text-lg font-bold  leading-28 text-right ">آموزش جامع Node.js</h3>

        <p className="max-[378px]:mt-26 w-fill text-sm font-bold">
          Node.js یک پلتفرم قدرتمند برای توسعهٔ برنامههای سرور با استفاده از
          جاوااسکریپت است. با استفاده از Node.js، میتوانید اپلیکیشنهای سریع و
          مقیاسپذیر بسازید. یادگیری آن آسان است، بهخصوص اگر با جاوااسکریپت آشنا
          باشید.
        </p>

        <div className="max-[425px]:hidden mt-4 flex gap-4 ">
          <div className="relative flex">
            <div className="relative rounded-4xl bg-danger-neutral-light  text-base px-[34px] py-2 font-bold text-danger-primary-stroke">
              <span className="line-through"> 40.000تومان</span>
            </div>
            <div className="rounded-full text-danger-primary-stroke absolute -left-4 -top-1 bg-white border border-[#054F5F] flex justify-center items-center w-[45px] h-[45px] text-xl ">
              10%
            </div>
          </div>

          <div className=" rounded-4xl bg-success-neutral-light text-base px-4 mr-4 py-2 font-bold text-success-primary-strong">
            <span> 40.000تومان</span>
          </div>
        </div>

        <Button
          theme="light_default_primary"
          className="!mx-0 !mb-0 mt-2 max-[505px]:hidden absolute left-0 text-base rounded-4xl hover:bg-primary-hover font-semibold lg:mt-4 px-5 py-3 text-md"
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
