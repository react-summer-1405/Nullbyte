import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../../atom/button/Button";
import useCourseDetails from "../../../../core/hooks/useCourseDetail/useCourseDetails";

export default function CourseDescription() {
  const { courseId } = useParams();

  const { data, isLoading, isFetching, isError } = useCourseDetails(courseId);
  const showSkeleton = isLoading || isFetching;

  const [isExpanded, setIsExpanded] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const descriptionRef = useRef(null);

  const course = data?.courseDetailsDto || data;

  let description = [];

  if (course?.describe) {
    try {
      const parsed = JSON.parse(course.describe);

      if (Array.isArray(parsed.blocks)) {
        description = parsed.blocks;
      } else {
        description = [{ type: "paragraph", data: { text: course.describe } }];
      }
    } catch {
      description = [{ type: "paragraph", data: { text: course.describe } }];
    }
  }

  useEffect(() => {
    if (descriptionRef.current) {
      setShowButton(descriptionRef.current.scrollHeight > 500);
    }
  }, [course]);

  if (!showSkeleton && (isError || !course)) return null;

  return (
    <section className="relative about-course h-full ml-0 ">
      <div className="mb-10 flex flex-col gap-5 max-[800px]:hidden min-[1000px]:w-[950px]">
        {showSkeleton ? (
          <>
            <span className="h-8 w-64 rounded-lg bg-[#E4E4E4] animate-pulse" />

            <div className="flex flex-col gap-3">
              <span className="h-4 w-full rounded-md bg-[#E4E4E4] animate-pulse" />
              <span className="h-4 w-[85%] rounded-md bg-[#E4E4E4] animate-pulse" />
            </div>
          </>
        ) : (
          <>
            <p className="min-[640px]:text-[24px] min-[1024px]:text-[32px] font-bold text-text">
              {course.title}
            </p>

            <p className="text-[16px] font-normal leading-8 text-form-text-caption">
              {course.miniDescribe || ""}
            </p>
          </>
        )}
      </div>

      <div className="flex flex-col gap-5 rounded-[32px] max-[900px]:hidden min-[1000px]:w-[900px]">
        {showSkeleton ? (
          <span className="mr-10 h-8 w-36 rounded-lg bg-[#E4E4E4] animate-pulse" />
        ) : (
          <p className="mr-10 min-[640px]:text-[24px] min-[1024px]:text-[32px] font-bold text-text">
            توضیحات
          </p>
        )}

        <div
          className={`relative flex flex-col overflow-hidden rounded-[32px]
    bg-form-background px-10 pt-10 pb-30 transition-[max-height]
    duration-1000 ease-in-out shadow-[0px_50px_100px_0px_rgba(72,72,72,0.16)]
    ${isExpanded ? "max-h-[5000px]" : "max-h-[500px]"}
    ${showSkeleton ? "min-h-[500px]" : ""}
  `}
        >
          {showSkeleton ? (
            <div className="flex flex-col gap-6 animate-pulse">
              <span className="h-6 w-[45%] rounded-lg bg-[#E4E4E4]" />
              <span className="h-4 w-full rounded-md bg-[#E4E4E4]" />
              <span className="h-4 w-[95%] rounded-md bg-[#E4E4E4]" />
              <span className="h-4 w-[85%] rounded-md bg-[#E4E4E4]" />
              <span className="h-4 w-full rounded-md bg-[#E4E4E4]" />
              <span className="h-4 w-[75%] rounded-md bg-[#E4E4E4]" />
            </div>
          ) : (
            <>
              <div ref={descriptionRef} className="flex flex-col gap-5">
                {description.length > 0 ? (
                  description.map((block, index) => {
                    if (block.type === "header") {
                      return (
                        <h2
                          key={index}
                          className="text-[24px] font-bold leading-relaxed text-text"
                        >
                          {block.data.text}
                        </h2>
                      );
                    }

                    if (block.type === "paragraph") {
                      return (
                        <p
                          key={index}
                          className="text-[18px] font-normal leading-10 text-form-text-caption whitespace-pre-line"
                        >
                          {block.data.text}
                        </p>
                      );
                    }

                    if (block.type === "list") {
                      return (
                        <ul key={index} className="mr-6 list-disc space-y-3">
                          {block.data.items?.map((item, itemIndex) => (
                            <li
                              key={itemIndex}
                              className="text-[18px] leading-10 text-form-text-caption"
                            >
                              {typeof item === "string" ? item : item.content}
                            </li>
                          ))}
                        </ul>
                      );
                    }

                    return null;
                  })
                ) : (
                  <p className="text-[18px] font-normal leading-10 text-form-text-caption">
                    توضیحاتی برای این دوره ثبت نشده است.
                  </p>
                )}
              </div>

              {!isExpanded && (
                <>
                  <div
                    className="pointer-events-none absolute inset-0 z-10 rounded-[32px] dark:hidden"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0) 38%, #FFFFFF 100%)",
                    }}
                  />

                  <div
                    className="pointer-events-none absolute inset-0 z-10 hidden rounded-[32px] dark:block"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0) 38%, rgba(123,123,123,1) 100%)",
                    }}
                  />
                </>
              )}

              {showButton && (
                <Button
                  onClick={() => setIsExpanded(!isExpanded)}
                  theme="light_default_bordered"
                  className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center !mx-0 mt-16 rounded-4xl border-[1.5px] text-base font-semibold max-[500px]:text-[11px] lg:mt-10"
                >
                  {isExpanded ? "نمایش کمتر" : "نمایش بیشتر"}

                  <img
                    src="/CourseDetail/left-icon.png"
                    alt=""
                    className="mx-3 h-[12px] w-[12px]"
                  />
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
