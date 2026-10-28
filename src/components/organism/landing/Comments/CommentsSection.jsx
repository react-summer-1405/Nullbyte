import { useState } from "react";
import Button from "../../../atom/button/Button";

const comments = [
  {
    id: 1,
    name: "امیر محمد",
    username: "@amirKh",
    text: "از لسی برای مربیگری، راهنمایی و دوستی که به من می‌دهی متشکرم. من برای همیشه سپاسگزار خواهم بود. من دوست دارم با آلیسا کار کنم و تصور می‌کردم با انگیزه از زمان با هم دور می‌شوم.»",
  },
  {
    id: 2,
    name: "امیر محمد",
    username: "@amirKh",
    text: "از لسی برای مربیگری، راهنمایی و دوستی که به من می‌دهی متشکرم. من برای همیشه سپاسگزار خواهم بود. من دوست دارم با آلیسا کار کنم و تصور می‌کردم با انگیزه از زمان با هم دور می‌شوم.»",
  },
  {
    id: 3,
    name: "امیر محمد",
    username: "@amirKh",
    text: "از لسی برای مربیگری، راهنمایی و دوستی که به من می‌دهی متشکرم. من برای همیشه سپاسگزار خواهم بود. من دوست دارم با آلیسا کار کنم و تصور می‌کردم با انگیزه از زمان با هم دور می‌شوم.»",
  },
  {
    id: 4,
    name: "امیر محمد",
    username: "@amirKh",
    text: "از لسی برای مربیگری، راهنمایی و دوستی که به من می‌دهی متشکرم. من برای همیشه سپاسگزار خواهم بود. من دوست دارم با آلیسا کار کنم و تصور می‌کردم با انگیزه از زمان با هم دور می‌شوم.»",
  },
  {
    id: 5,
    name: "امیر محمد",
    username: "@amirKh",
    text: "از لسی برای مربیگری، راهنمایی و دوستی که به من می‌دهی متشکرم. من برای همیشه سپاسگزار خواهم بود. من دوست دارم با آلیسا کار کنم و تصور می‌کردم با انگیزه از زمان با هم دور می‌شوم.»",
  },
];

function CommentsSection() {
  const [activeIndex, setActiveIndex] = useState(2);

  return (
    <section className="block my-16 w-full overflow-hidden bg-landing-comment-background py-10 text-[#292929] max-[450px]:hidden ">
      <div className="flex min-h-[400px] w-full flex-col items-center justify-center gap-10 lg:flex-row lg:gap-0">

        <div className="flex w-full flex-col justify-start gap-[25px] px-6 sm:w-[300px] sm:px-0 mx-10 ">
          <div className="h-[60px] w-full">
            <Button
              theme="light_default_link"
              className="!m-0 text-[16px] font-bold"
            >
              نظرات دانشجویان
            </Button>
          </div>

          <div className="w-full">
            <h2 className="text-[22px] font-bold text-text-h1">
              برای مزایا به برنامه آموزشی هوشمند دسترسی پیدا کنید.
            </h2>
          </div>

          <div className="w-full">
            <p className="text-[11px] font-bold text-form-text-caption">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است.
            </p>
          </div>

          <div className="flex w-full items-center justify-between">
            <p className="text-[22px] font-bold text-text-h1">4.8</p>

            <div>

              <div
                dir="ltr"
                className="mb-[15px] flex items-center -space-x-4"
              >
                {[1, 2, 3].map((item) => (
                  <img
                    key={item}
                    src="/profile.jpg"
                    alt="دانشجو"
                    className="h-[40px] w-[40px] rounded-full border-2 border-white object-cover"
                  />
                ))}

                <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full border-2 border-white bg-[#5CD3EC] text-[12px] font-bold text-[#054F5F]">
                  +15
                </div>
              </div>


              <div className="flex items-center justify-center gap-[5px]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <img
                    key={star}
                    src="/star-blue.png"
                    alt=""
                    className="h-[13px] w-[13px]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>


        <div className="relative h-[400px] w-full overflow-hidden sm:max-w-[700px]   ">
          <div
            dir="ltr"
            className="absolute left-0 top-1/2 flex items-center  transition-transform duration-700 ease-in-out  "
            style={{
              transform: `translate(${200 - activeIndex * 320}px, -50%)`,
            }}
          >
            {comments.map((comment, index) => (
              <article
                key={comment.id}
                dir="rtl"
                onClick={() => setActiveIndex(index)}
                className={`flex h-[300px] w-[300px] shrink-0 cursor-pointer flex-col justify-between rounded-xl 
                  p-5 shadow-[0_15px_35px_rgba(0,0,0,0.07)] transition-all duration-700 ease-in-out
                  bg-gradient-to-b from-[#cccccc4d] from-0% via-landing-comment-background-cart via-20% to-landing-comment-background-cart
                  ${
                  index === activeIndex
                    ? "w-[300px] h-[330px] bg-landing-comment-background-cart  z-10 "
                    : " bg-landing-comment-background-cart opacity-60 z-9"
                }`}
              >

                <div>
                  <div className="mb-5 flex items-center justify-start gap-[5px]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <img
                        key={star}
                        src="/star.png"
                        alt=""
                        className="h-[13px] w-[13px]"
                      />
                    ))}
                  </div>


                  <p className="text-justify text-[14px] font-bold leading-7 text-text-h1">
                    {comment.text}
                  </p>
                </div>


                <div className="flex items-center justify-start gap-[10px]">
                  <img
                    src="/profile.jpg"
                    alt={comment.name}
                    className="h-[50px] w-[50px] rounded-full object-cover"
                  />

                  <div className="flex h-[40px] flex-col justify-between">
                    <p className="text-[12px] font-bold text-text-h1">
                      {comment.name}
                    </p>

                    <p className="text-[12px] font-bold text-form-text-caption">
                      {comment.username}
                    </p>
                  </div>
                </div>
              </article>
              
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CommentsSection;