
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import {
  X,
  Sparkles,
  BookOpen,
  UserRound,
  Wallet,
  Users,
  Star,
  CalendarDays,
  Code2,
  CheckCircle2,
  Lightbulb,
  Trophy,
  ArrowLeftRight,
  GraduationCap,
  Clock3,
  AlertCircle,
} from "lucide-react";

// ========================================
// API CONFIG
// ========================================

const API_URL = "http://localhost:5000/api/chat/course-comparison";

const COURSE_IMAGE = "/images/1001Rec.png";

// ========================================
// HELPERS
// ========================================

const formatValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return "نامشخص";
  }

  return value;
};

const formatPrice = (price) => {
  if (price === null || price === undefined || price === "") {
    return "نامشخص";
  }

  return `${Number(price).toLocaleString("fa-IR")} تومان`;
};

const formatGregorianDate = (date) => {
  if (!date) return "نامشخص";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "نامشخص";
  }

  return new Intl.DateTimeFormat("en-GB", {
    calendar: "gregory",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(parsedDate);
};

const getCourseTech = (course) => {
  if (!Array.isArray(course?.courseTech) || !course.courseTech.length) {
    return "نامشخص";
  }

  return course.courseTech
    .map((item) => item.techName || item.title || item.name)
    .filter(Boolean)
    .join("، ");
};

// ========================================
// AI ANALYSIS API
// ========================================

const fetchCourseAnalysis = async (
  firstCourse,
  secondCourse,
  signal
) => {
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

// ========================================
// COURSE IMAGE
// ========================================

const CourseImage = ({ src, title }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="h-52 overflow-hidden rounded-2xl bg-gray-100 shadow-[0_4px_18px_rgba(0,0,0,0.07)] dark:bg-gray-800 sm:h-60">
      {src && !imageError ? (
        <img
          src={src}
          alt={title}
          className="h-full w-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 text-gray-400">
          <BookOpen size={35} />
          <span className="text-xs">تصویر دوره</span>
        </div>
      )}
    </div>
  );
};

// ========================================
// COMPARISON ROW
// ========================================

const ComparisonRow = ({
  icon: Icon,
  title,
  firstValue,
  secondValue,
}) => (
  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_4px_18px_rgba(0,0,0,0.06)] dark:bg-gray-800 dark:shadow-[0_3px_18px_rgba(255,255,255,0.04)]">
    <div className="break-words text-right text-sm font-medium leading-7 text-gray-700 dark:text-gray-200">
      {firstValue}
    </div>

    <div className="flex min-w-[75px] flex-col items-center gap-1 text-center sm:min-w-[95px]">
      <Icon size={17} className="text-primary" />

      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
        {title}
      </span>
    </div>

    <div className="break-words text-left text-sm font-medium leading-7 text-gray-700 dark:text-gray-200">
      {secondValue}
    </div>
  </div>
);

// ========================================
// ANALYSIS SECTION
// ========================================

const AnalysisSection = ({
  icon: Icon,
  title,
  children,
}) => (
  <div className="rounded-2xl bg-white p-5 shadow-[0_4px_18px_rgba(0,0,0,0.06)] dark:bg-gray-800 dark:shadow-[0_3px_18px_rgba(255,255,255,0.04)]">
    <div className="mb-4 flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon size={20} />
      </div>

      <h4 className="font-bold text-gray-800 dark:text-white">
        {title}
      </h4>
    </div>

    {children}
  </div>
);

// ========================================
// ANALYSIS LIST
// ========================================

const AnalysisList = ({ items }) => {
  if (!Array.isArray(items) || !items.length) {
    return (
      <p className="text-sm text-gray-400">
        اطلاعاتی برای نمایش وجود ندارد.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-2 text-sm leading-8 text-gray-600 dark:text-gray-300"
        >
          <CheckCircle2
            size={17}
            className="mt-1.5 shrink-0 text-primary"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};

// ========================================
// MAIN COMPONENT
// ========================================

const CourseComparison = ({
  firstCourse,
  secondCourse,
  onClose,
}) => {
  const [analysis, setAnalysis] = useState(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState("");

  // ========================================
  // FETCH AI ANALYSIS
  // ========================================

  useEffect(() => {
    if (!firstCourse || !secondCourse) return;

    const controller = new AbortController();

    const getAnalysis = async () => {
      setAnalysisLoading(true);
      setAnalysisError("");
      setAnalysis(null);

      try {
        const result = await fetchCourseAnalysis(
          firstCourse,
          secondCourse,
          controller.signal
        );

        setAnalysis(result);
      } catch (error) {
        if (error.name !== "AbortError") {
          setAnalysisError(
            error.message || "دریافت تحلیل با خطا مواجه شد."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setAnalysisLoading(false);
        }
      }
    };

    getAnalysis();

    return () => controller.abort();
  }, [firstCourse, secondCourse]);

  if (!firstCourse || !secondCourse) {
    return null;
  }

  // ========================================
  // COURSE TITLES
  // ========================================

  const firstTitle =
    firstCourse.title ||
    firstCourse.courseTitle ||
    "دوره اول";

  const secondTitle =
    secondCourse.title ||
    secondCourse.courseTitle ||
    "دوره دوم";

  // ========================================
  // COMPARISON DATA
  // ========================================

  const comparisonItems = [
    {
      title: "قیمت دوره",
      icon: Wallet,
      first: formatPrice(firstCourse.cost),
      second: formatPrice(secondCourse.cost),
    },
    {
      title: "مدرس",
      icon: UserRound,
      first: formatValue(firstCourse.teacherName),
      second: formatValue(secondCourse.teacherName),
    },
    {
      title: "ظرفیت",
      icon: Users,
      first: formatValue(firstCourse.capacity),
      second: formatValue(secondCourse.capacity),
    },
    {
      title: "دانشجویان",
      icon: GraduationCap,
      first: formatValue(firstCourse.studentCount),
      second: formatValue(secondCourse.studentCount),
    },
    {
      title: "امتیاز دوره",
      icon: Star,
      first: formatValue(
        firstCourse.courseRate?.avg ?? firstCourse.courseRate
      ),
      second: formatValue(
        secondCourse.courseRate?.avg ?? secondCourse.courseRate
      ),
    },
    {
      title: "تاریخ شروع",
      icon: CalendarDays,
      first: formatGregorianDate(firstCourse.startTime),
      second: formatGregorianDate(secondCourse.startTime),
    },
    {
      title: "تاریخ پایان",
      icon: Clock3,
      first: formatGregorianDate(firstCourse.endTime),
      second: formatGregorianDate(secondCourse.endTime),
    },
    {
      title: "فناوری‌ها",
      icon: Code2,
      first: getCourseTech(firstCourse),
      second: getCourseTech(secondCourse),
    },
  ];

  // ========================================
  // RENDER
  // ========================================

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-gray-50 shadow-2xl dark:bg-gray-900"
        onClick={(event) => event.stopPropagation()}
      >
        {/* HEADER */}

        <div className="flex shrink-0 items-center justify-between border-b border-gray-200 p-4 sm:p-6 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ArrowLeftRight size={22} />
            </div>

            <div>
              <h2 className="font-bold text-gray-800 dark:text-white">
                مقایسه دوره‌ها
              </h2>

              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                بررسی و مقایسه مشخصات دو دوره
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-gray-500 shadow-sm transition hover:text-red-500 dark:bg-gray-800"
          >
            <X size={20} />
          </button>
        </div>

        {/* CONTENT */}

        <div
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-form-background px-4 py-5 sm:px-8 sm:py-7
          [&::-webkit-scrollbar]:w-2
          [&::-webkit-scrollbar-track]:bg-[#242424]
          [&::-webkit-scrollbar-thumb]:rounded-full
          [&::-webkit-scrollbar-thumb]:bg-[#111111]
          [&::-webkit-scrollbar-thumb]:hover:bg-black"
        >
          {/* COURSE IMAGES */}

          <div className="mb-7 grid grid-cols-2 gap-4 sm:gap-8">
            <div className="min-w-0 space-y-3">
              <CourseImage
                src={COURSE_IMAGE}
                title={firstTitle}
              />

              <h3 className="break-words text-center text-sm font-bold leading-7 text-gray-800 dark:text-white">
                {firstTitle}
              </h3>

              <p className="text-center text-xs text-gray-500 dark:text-gray-400">
                دوره اول
              </p>
            </div>

            <div className="min-w-0 space-y-3">
              <CourseImage
                src={COURSE_IMAGE}
                title={secondTitle}
              />

              <h3 className="break-words text-center text-sm font-bold leading-7 text-gray-800 dark:text-white">
                {secondTitle}
              </h3>

              <p className="text-center text-xs text-gray-500 dark:text-gray-400">
                دوره دوم
              </p>
            </div>
          </div>

          {/* COURSE COMPARISON */}

          <div className="mb-8">
            <div className="mb-4 flex items-center gap-2">
              <BookOpen size={19} className="text-primary" />

              <h3 className="font-bold text-gray-800 dark:text-white">
                مقایسه مشخصات دوره‌ها
              </h3>
            </div>

            <div className="space-y-3">
              {comparisonItems.map((item, index) => (
                <ComparisonRow
                  key={index}
                  icon={item.icon}
                  title={item.title}
                  firstValue={item.first}
                  secondValue={item.second}
                />
              ))}
            </div>
          </div>

          {/* AI ANALYSIS */}

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Sparkles size={22} />
              </div>

              <div>
                <h3 className="font-bold text-gray-800 dark:text-white">
                  تحلیل هوشمند دوره‌ها
                </h3>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  بررسی تفاوت‌ها و مزایای هر دوره
                </p>
              </div>
            </div>

            {/* LOADING */}

            {analysisLoading && (
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-white p-8 shadow-sm dark:bg-gray-800">
                <Sparkles
                  size={30}
                  className="animate-pulse text-primary"
                />

                <p className="text-sm text-gray-600 dark:text-gray-300">
                  هوش مصنوعی در حال بررسی و مقایسه دوره‌هاست...
                </p>
              </div>
            )}

            {/* ERROR */}

            {analysisError && (
              <div className="flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm leading-7 text-red-600 dark:bg-red-950/30 dark:text-red-300">
                <AlertCircle
                  size={20}
                  className="mt-1 shrink-0"
                />

                <p>{analysisError}</p>
              </div>
            )}

            {/* ANALYSIS RESULT */}

            {analysis && (
              <div className="space-y-4">
                {analysis.introduction && (
                  <AnalysisSection
                    icon={Lightbulb}
                    title="معرفی و بررسی کلی"
                  >
                    <p className="text-sm leading-8 text-gray-600 dark:text-gray-300">
                      {analysis.introduction}
                    </p>
                  </AnalysisSection>
                )}

                <AnalysisSection
                  icon={ArrowLeftRight}
                  title="نکات مهم مقایسه"
                >
                  <AnalysisList items={analysis.details} />
                </AnalysisSection>

                <div className="grid gap-4 md:grid-cols-2">
                  <AnalysisSection
                    icon={CheckCircle2}
                    title={`مزایای ${firstTitle}`}
                  >
                    <AnalysisList
                      items={analysis.firstAdvantages}
                    />
                  </AnalysisSection>

                  <AnalysisSection
                    icon={CheckCircle2}
                    title={`مزایای ${secondTitle}`}
                  >
                    <AnalysisList
                      items={analysis.secondAdvantages}
                    />
                  </AnalysisSection>
                </div>

                {analysis.conclusion && (
                  <AnalysisSection
                    icon={Trophy}
                    title="جمع‌بندی نهایی"
                  >
                    <p className="text-sm leading-8 text-gray-600 dark:text-gray-300">
                      {analysis.conclusion}
                    </p>
                  </AnalysisSection>
                )}
              </div>
            )}
          </div>
        </div>

        {/* FOOTER */}

        <div className="flex shrink-0 justify-end border-t border-gray-200 p-4 sm:px-6 dark:border-gray-700">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-primary px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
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
