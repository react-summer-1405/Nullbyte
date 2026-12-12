
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import useCourseDetails from "../../../../../../core/hooks/useCourseDetail/useCourseDetails";

const API_URL = "http://localhost:5000/api/course-comparison";

const formatPrice = (price) => {
  if (price === null || price === undefined || price === "") {
    return "نامشخص";
  }

  return `${Number(price).toLocaleString("fa-IR")} تومان`;
};

const formatDate = (date) => {
  if (!date) return "نامشخص";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "نامشخص";

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsedDate);
};

const getValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return "نامشخص";
  }

  return value;
};

const getRate = (course) => {
  const rate = course?.courseRate ?? course?.currentRate;

  if (typeof rate === "object" && rate !== null) {
    return getValue(rate.avg ?? rate.average);
  }

  return getValue(rate);
};

const fetchCourseAnalysis = async (firstCourse, secondCourse, signal) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      firstCourse,
      secondCourse,
    }),
    signal,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "خطا در تحلیل دوره‌ها");
  }

  if (!data.analysis) {
    throw new Error("پاسخ تحلیل معتبر نیست.");
  }

  return data.analysis;
};

const CourseHeader = ({ course, title, isLoading, isError }) => {
  if (isLoading) {
    return (
      <div className="min-w-0 animate-pulse">
        <div className="mb-3 h-5 w-24 rounded bg-[#e5e7eb] dark:bg-[#3c3c3c]" />
        <div className="aspect-[16/9] rounded-xl bg-[#e5e7eb] dark:bg-[#3c3c3c]" />
        <div className="mt-4 h-5 w-3/4 rounded bg-[#e5e7eb] dark:bg-[#3c3c3c]" />
      </div>
    );
  }

  if (isError || !course) {
    return (
      <div className="min-w-0">
        <p className="mb-3 text-sm font-semibold text-primary-default">
          {title}
        </p>

        <div className="flex aspect-[16/9] items-center justify-center rounded-xl bg-layout-background px-2 text-center text-sm text-form-text-caption">
          دریافت اطلاعات دوره ناموفق بود
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-0">
      <p className="mb-3 text-sm font-semibold text-primary-default">
        {title}
      </p>

      <img
        src={
          course.imageAddress ||
          course.tumbImageAddress ||
          "/images/1001Rec.png"
        }
        alt={course.title || "تصویر دوره"}
        className="aspect-[16/9] w-full rounded-xl object-cover"
      />

      <h3 className="mt-4 text-base font-bold leading-7 text-text sm:text-lg">
        {getValue(course.title)}
      </h3>

      <p className="mt-2 text-sm font-bold text-primary-default sm:text-base">
        {formatPrice(course.cost)}
      </p>
    </div>
  );
};

const ComparisonRow = ({ label, firstValue, secondValue, index }) => {
  return (
    <div
      className={`grid grid-cols-[minmax(0,1fr)_90px_minmax(0,1fr)] items-stretch gap-2 rounded-lg px-2 py-3 sm:grid-cols-[minmax(0,1fr)_150px_minmax(0,1fr)] sm:gap-4 sm:px-4 ${
        index % 2 === 0
          ? "bg-layout-background"
          : "bg-form-background"
      }`}
    >
      <div className="flex min-w-0 items-center justify-center text-center text-sm leading-6 text-text">
        {firstValue}
      </div>

      <div className="flex items-center justify-center text-center text-xs font-semibold text-form-text-caption sm:text-sm">
        {label}
      </div>

      <div className="flex min-w-0 items-center justify-center text-center text-sm leading-6 text-text">
        {secondValue}
      </div>
    </div>
  );
};

const CourseComparison = ({ courseIds, onClose }) => {
  const {
    data: firstCourse,
    isLoading: firstLoading,
    isError: firstError,
  } = useCourseDetails(courseIds[0]);

  const {
    data: secondCourse,
    isLoading: secondLoading,
    isError: secondError,
  } = useCourseDetails(courseIds[1]);

  const [analysis, setAnalysis] = useState(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState(false);

  useEffect(() => {
    if (
      firstLoading ||
      secondLoading ||
      firstError ||
      secondError ||
      !firstCourse ||
      !secondCourse
    ) {
      return;
    }

    const controller = new AbortController();

    const getAnalysis = async () => {
      setAnalysis(null);
      setAnalysisError(false);
      setAnalysisLoading(true);

      try {
        // بررسی اطلاعات واقعی دو دوره
        console.log("First Course:", firstCourse);
        console.log("Second Course:", secondCourse);

        const result = await fetchCourseAnalysis(
          firstCourse,
          secondCourse,
          controller.signal
        );

        setAnalysis(result);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Course comparison analysis:", error);
          setAnalysisError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setAnalysisLoading(false);
        }
      }
    };

    getAnalysis();

    return () => {
      controller.abort();
    };
  }, [
    firstCourse,
    secondCourse,
    firstLoading,
    secondLoading,
    firstError,
    secondError,
  ]);

  const handleRetry = async () => {
    if (!firstCourse || !secondCourse || analysisLoading) return;

    setAnalysis(null);
    setAnalysisError(false);
    setAnalysisLoading(true);

    try {
      const result = await fetchCourseAnalysis(
        firstCourse,
        secondCourse
      );

      setAnalysis(result);
    } catch (error) {
      console.error("Course comparison analysis:", error);
      setAnalysisError(true);
    } finally {
      setAnalysisLoading(false);
    }
  };

  const firstTech = firstCourse?.courseTech
    ?.map((item) => item.tech?.techName)
    .filter(Boolean)
    .join("، ");

  const secondTech = secondCourse?.courseTech
    ?.map((item) => item.tech?.techName)
    .filter(Boolean)
    .join("، ");

  const rows = [
    {
      label: "قیمت",
      first: formatPrice(firstCourse?.cost),
      second: formatPrice(secondCourse?.cost),
    },
    {
      label: "مدرس",
      first: getValue(firstCourse?.teacherName),
      second: getValue(secondCourse?.teacherName),
    },
    {
      label: "سطح دوره",
      first: getValue(firstCourse?.courseLevelName),
      second: getValue(secondCourse?.courseLevelName),
    },
    {
      label: "وضعیت دوره",
      first: getValue(
        firstCourse?.courseStatusName || firstCourse?.statusName
      ),
      second: getValue(
        secondCourse?.courseStatusName || secondCourse?.statusName
      ),
    },
    {
      label: "ظرفیت",
      first: getValue(firstCourse?.capacity),
      second: getValue(secondCourse?.capacity),
    },
    {
      label: "تعداد دانشجو",
      first: getValue(firstCourse?.studentCount),
      second: getValue(secondCourse?.studentCount),
    },
    {
      label: "امتیاز",
      first: getRate(firstCourse),
      second: getRate(secondCourse),
    },
    {
      label: "تاریخ شروع",
      first: formatDate(firstCourse?.startTime),
      second: formatDate(secondCourse?.startTime),
    },
    {
      label: "تاریخ پایان",
      first: formatDate(firstCourse?.endTime),
      second: formatDate(secondCourse?.endTime),
    },
    {
      label: "تکنولوژی‌ها",
      first: getValue(firstTech),
      second: getValue(secondTech),
    },
    {
      label: "پسندیدن",
      first: getValue(firstCourse?.likeCount),
      second: getValue(secondCourse?.likeCount),
    },
    {
      label: "نپسندیدن",
      first: getValue(firstCourse?.dissLikeCount),
      second: getValue(secondCourse?.dissLikeCount),
    },
  ];

  return createPortal(
    <div
      dir="rtl"
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/50 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[80vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-black/10 bg-form-background text-text shadow-2xl dark:border-white/10"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-black/10 bg-form-background px-5 py-4 dark:border-white/10 sm:px-8">
          <div>
            <h2 className="text-lg font-bold text-text sm:text-xl">
              مقایسه دوره‌ها
            </h2>

            <p className="mt-1 text-xs text-form-text-caption sm:text-sm">
              مشخصات دو دوره را در کنار هم بررسی کنید.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-2xl text-form-text-caption transition-colors hover:bg-primary-default/10 hover:text-primary-default"
          >
            ×
          </button>
        </div>

       
<div
  className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-form-background px-4 py-5 sm:px-8 sm:py-7
  [&::-webkit-scrollbar]:w-2
  [&::-webkit-scrollbar-track]:bg-[#242424]
  [&::-webkit-scrollbar-thumb]:rounded-full
  [&::-webkit-scrollbar-thumb]:bg-[#111111]
  [&::-webkit-scrollbar-thumb]:hover:bg-black"
>

          <div className="grid grid-cols-2 gap-4 sm:gap-8">
            <CourseHeader
              course={firstCourse}
              title="دوره اول"
              isLoading={firstLoading}
              isError={firstError}
            />

            <CourseHeader
              course={secondCourse}
              title="دوره دوم"
              isLoading={secondLoading}
              isError={secondError}
            />
          </div>

          {/* Comparison Table */}
          <div className="mt-7 overflow-hidden rounded-xl border border-black/10 bg-form-background p-2 dark:border-white/10 sm:p-3">
            <div className="mb-2 grid grid-cols-[minmax(0,1fr)_90px_minmax(0,1fr)] gap-2 rounded-lg bg-primary-default/10 px-2 py-3 sm:grid-cols-[minmax(0,1fr)_150px_minmax(0,1fr)] sm:gap-4 sm:px-4">
              <p className="text-center text-sm font-bold text-primary-default">
                دوره اول
              </p>

              <p className="text-center text-xs font-semibold text-text">
                مشخصات
              </p>

              <p className="text-center text-sm font-bold text-primary-default">
                دوره دوم
              </p>
            </div>

            <div className="flex flex-col gap-1">
              {rows.map((row, index) => (
                <ComparisonRow
                  key={row.label}
                  index={index}
                  label={row.label}
                  firstValue={
                    firstLoading
                      ? "..."
                      : firstError
                        ? "نامشخص"
                        : row.first
                  }
                  secondValue={
                    secondLoading
                      ? "..."
                      : secondError
                        ? "نامشخص"
                        : row.second
                  }
                />
              ))}
            </div>
          </div>

          {/* Descriptions */}
          <div className="mt-6">
            <h3 className="mb-3 text-base font-bold text-text">
              توضیحات دوره
            </h3>

            <div className="grid grid-cols-2 gap-3 sm:gap-5">
              <div className="rounded-lg border border-black/10 bg-layout-background p-3 dark:border-white/10 sm:p-4">
                <p className="text-sm leading-7 text-text">
                  {firstLoading
                    ? "در حال دریافت اطلاعات..."
                    : firstError
                      ? "اطلاعات در دسترس نیست."
                      : getValue(firstCourse?.describe)}
                </p>
              </div>

              <div className="rounded-lg border border-black/10 bg-layout-background p-3 dark:border-white/10 sm:p-4">
                <p className="text-sm leading-7 text-text">
                  {secondLoading
                    ? "در حال دریافت اطلاعات..."
                    : secondError
                      ? "اطلاعات در دسترس نیست."
                      : getValue(secondCourse?.describe)}
                </p>
              </div>
            </div>
          </div>

          {/* Course Analysis */}
          <div className="mt-7 rounded-xl border border-black/10 bg-layout-background p-4 dark:border-white/10 sm:p-6">
            <div>
              <h3 className="font-bold text-text">
                تحلیل هوشمند مقایسه دوره‌ها
              </h3>

              <p className="mt-1 text-xs text-form-text-caption">
                بررسی تفاوت‌ها و نقاط قوت هر دوره
              </p>
            </div>

            {analysisLoading && (
              <div className="mt-5 rounded-lg border border-black/10 bg-form-background p-4 dark:border-white/10">
                <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-layout-background">
                  <div className="h-full w-1/3 animate-pulse rounded-full bg-primary-default" />
                </div>

                <p className="text-sm text-form-text-caption">
                  در حال بررسی و تحلیل اطلاعات دو دوره...
                </p>
              </div>
            )}

            {analysisError && (
              <div className="mt-5 rounded-lg border border-black/10 bg-form-background p-4 dark:border-white/10">
                <p className="text-sm leading-7 text-text">
                  دریافت تحلیل با مشکل مواجه شد. لطفاً دوباره تلاش کن.
                </p>

                <button
                  type="button"
                  onClick={handleRetry}
                  disabled={analysisLoading}
                  className="mt-3 rounded-lg bg-primary-default px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                >
                  تلاش مجدد
                </button>
              </div>
            )}

            {analysis && (
              <div className="mt-5 space-y-5">
                <p className="text-sm font-semibold leading-7 text-text">
                  {analysis.introduction}
                </p>

                {analysis.details?.length > 0 && (
                  <div className="space-y-3">
                    {analysis.details.map((detail, index) => (
                      <p
                        key={index}
                        className="border-r-2 border-primary-default pr-3 text-sm leading-7 text-text"
                      >
                        {detail}
                      </p>
                    ))}
                  </div>
                )}

                {(analysis.firstAdvantages?.length > 0 ||
                  analysis.secondAdvantages?.length > 0) && (
                  <div className="grid grid-cols-2 gap-3 sm:gap-5">
                    <div className="rounded-lg border border-black/10 bg-form-background p-3 dark:border-white/10 sm:p-4">
                      <p className="mb-3 text-sm font-bold text-text">
                        نقاط قوت دوره اول
                      </p>

                      {analysis.firstAdvantages?.length > 0 ? (
                        <ul className="space-y-2">
                          {analysis.firstAdvantages.map((item, index) => (
                            <li
                              key={index}
                              className="text-sm leading-7 text-text"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs leading-6 text-form-text-caption">
                          برتری مشخصی در معیارهای بررسی‌شده ندارد.
                        </p>
                      )}
                    </div>

                    <div className="rounded-lg border border-black/10 bg-form-background p-3 dark:border-white/10 sm:p-4">
                      <p className="mb-3 text-sm font-bold text-text">
                        نقاط قوت دوره دوم
                      </p>

                      {analysis.secondAdvantages?.length > 0 ? (
                        <ul className="space-y-2">
                          {analysis.secondAdvantages.map((item, index) => (
                            <li
                              key={index}
                              className="text-sm leading-7 text-text"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs leading-6 text-form-text-caption">
                          برتری مشخصی در معیارهای بررسی‌شده ندارد.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {analysis.conclusion && (
                  <div className="rounded-lg border border-primary-default/20 bg-primary-default/10 p-4">
                    <p className="mb-2 text-sm font-bold text-primary-default">
                      نتیجه‌گیری
                    </p>

                    <p className="text-sm leading-8 text-text">
                      {analysis.conclusion}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 justify-end border-t border-black/10 bg-form-background px-5 py-3 dark:border-white/10 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-primary-default px-8 py-2.5 text-sm font-semibold text-white transition-colors hover:opacity-90"
          >
            بستن مقایسه
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default CourseComparison;
