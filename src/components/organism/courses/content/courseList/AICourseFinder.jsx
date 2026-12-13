import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";

import useCourseDetails from "../../../../../core/hooks/useCourseDetail/useCourseDetails";
import { getUserFavoriteCourse } from "../../../../../core/service/Get";
import {
  addCourseFavorite,
  deleteCourseFavorite,
  addCourseToReserved,
} from "../../../../../core/service/Post";

import {
  Sparkles,
  X,
  ArrowRight,
  Wallet,
  ArrowLeft,
  Check,
  Clock3,
  GraduationCap,
  Target,
  Code2,
  BookOpen,
  Lightbulb,
  TrendingUp,
  BadgeCheck,
  CircleAlert,
  RotateCcw,
  LoaderCircle,
  Bookmark,
  BookmarkCheck,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Star,
} from "lucide-react";

const AI_API_BASE_URL = (
  import.meta.env.VITE_AI_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const questions = [
  {
    title: "سطح فعلی برنامه‌نویسی شما چقدر است؟",
    description: "با شناخت سطح فعلی شما، مسیر یادگیری مناسب‌تری پیشنهاد می‌دهیم.",
    icon: GraduationCap,
    key: "level",
    options: [
      { label: "تازه‌کار هستم", description: "می‌خواهم از صفر شروع کنم", value: "beginner" },
      { label: "مقدماتی", description: "با مفاهیم اولیه آشنا هستم", value: "basic" },
      { label: "متوسط", description: "تجربه کار با چند ابزار دارم", value: "intermediate" },
      { label: "پیشرفته", description: "به دنبال مهارت‌های تخصصی‌تر هستم", value: "advanced" },
    ],
  },
  {
    title: "به کدام حوزه بیشتر علاقه دارید؟",
    description: "حوزه‌ای را انتخاب کنید که دوست دارید در آن تخصص پیدا کنید.",
    icon: Code2,
    key: "field",
    options: [
      { label: "توسعه وب", description: "ساخت وب‌سایت و اپلیکیشن", value: "web" },
      { label: "فرانت‌اند", description: "طراحی و توسعه رابط کاربری", value: "frontend" },
      { label: "بک‌اند", description: "منطق سرور و پایگاه داده", value: "backend" },
      { label: "توسعه موبایل", description: "ساخت اپلیکیشن موبایل", value: "mobile" },
      { label: "هوش مصنوعی و داده", description: "کار با داده و مدل‌های هوشمند", value: "ai" },
      { label: "هنوز تصمیم نگرفته‌ام", description: "می‌خواهم حوزه مناسبم را پیدا کنم", value: "any" },
    ],
  },
  {
    title: "هدف اصلی شما از یادگیری چیست؟",
    description: "مشخص کنید در پایان مسیر یادگیری می‌خواهید به چه نتیجه‌ای برسید.",
    icon: Target,
    key: "goal",
    options: [
      { label: "ورود به بازار کار", description: "آمادگی برای موقعیت شغلی", value: "job" },
      { label: "ارتقای مهارت", description: "تخصص بیشتر در حوزه فعلی", value: "skill" },
      { label: "ساخت پروژه شخصی", description: "اجرای ایده‌های خودم", value: "project" },
      { label: "یادگیری از پایه", description: "ساختن یک پایه قوی", value: "learning" },
    ],
  },
  {
    title: "چقدر زمان برای یادگیری دارید؟",
    description: "برنامه یادگیری باید با زمان واقعی شما هماهنگ باشد.",
    icon: Clock3,
    key: "time",
    options: [
      { label: "کمتر از ۵ ساعت", description: "زمان محدود در طول هفته", value: "low" },
      { label: "۵ تا ۱۰ ساعت", description: "چند ساعت در هفته", value: "medium" },
      { label: "۱۰ تا ۲۰ ساعت", description: "زمان مناسب برای تمرین", value: "high" },
      { label: "بیشتر از ۲۰ ساعت", description: "زمان کافی برای یادگیری جدی", value: "veryHigh" },
    ],
  },
  {
    title: "چه بودجه‌ای برای یادگیری در نظر دارید؟",
    description: "پیشنهادها را با توجه به محدوده هزینه موردنظرتان مرتب می‌کنیم.",
    icon: Wallet,
    key: "budget",
    options: [
      { label: "رایگان", description: "فقط دوره‌های رایگان", value: "free" },
      { label: "کمتر از یک میلیون", description: "بودجه اقتصادی", value: "low" },
      { label: "یک تا سه میلیون", description: "بودجه متوسط", value: "medium" },
      { label: "بیشتر از سه میلیون", description: "بودجه منعطف‌تر", value: "high" },
      { label: "محدودیتی ندارم", description: "کیفیت برایم مهم‌تر است", value: "any" },
    ],
  },
];

const normalize = (value = "") =>
  String(value)
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .trim();

const levelLabels = {
  beginner: "تازه‌کار",
  basic: "مقدماتی",
  intermediate: "متوسط",
  advanced: "پیشرفته",
};

const fieldLabels = {
  web: "توسعه وب",
  frontend: "فرانت‌اند",
  backend: "بک‌اند",
  mobile: "توسعه موبایل",
  ai: "هوش مصنوعی و داده",
  any: "کشف حوزه مناسب",
};

const goalLabels = {
  job: "ورود به بازار کار",
  skill: "ارتقای مهارت‌های تخصصی",
  project: "ساخت پروژه شخصی",
  learning: "یادگیری از پایه",
};

const timeLabels = {
  low: "کمتر از ۵ ساعت در هفته",
  medium: "۵ تا ۱۰ ساعت در هفته",
  high: "۱۰ تا ۲۰ ساعت در هفته",
  veryHigh: "بیشتر از ۲۰ ساعت در هفته",
};

const fieldKeywords = {
  web: ["html", "css", "javascript", "react", "next", "vue", "angular", "web", "وب"],
  frontend: ["react", "javascript", "html", "css", "tailwind", "vue", "next", "frontend", "فرانت"],
  backend: ["node", "express", "python", "sql", "backend", "بک", "سرور"],
  mobile: ["mobile", "react native", "flutter", "android", "موبایل"],
  ai: ["ai", "python", "machine learning", "هوش مصنوعی", "داده", "data"],
};

const formatPrice = (price) => {
  const value = Number(price);

  if (!Number.isFinite(value) || value <= 0) return "قیمت ثبت نشده";

  return `${value.toLocaleString("fa-IR")} تومان`;
};

const getCapacity = (course) => {
  const capacity = Number(course.capacity);
  const registrants = Number(course.currentRegistrants ?? 0);

  if (!Number.isFinite(capacity) || capacity <= 0) return "نامشخص";

  return `${Math.max(0, capacity - registrants).toLocaleString("fa-IR")} نفر`;
};

const getLearningProfile = (answers) => {
  const level = levelLabels[answers.level] || "نامشخص";
  const field = fieldLabels[answers.field] || "نامشخص";
  const goal = goalLabels[answers.goal] || "نامشخص";
  const time = timeLabels[answers.time] || "نامشخص";

  const strengths = {
    beginner: [
      "فرصت ساختن پایه اصولی در برنامه‌نویسی",
      "امکان یادگیری مفاهیم بدون وابستگی به دانش قبلی زیاد",
      "فرصت انتخاب مسیر تخصصی از ابتدا",
    ],
    basic: [
      "آشنایی اولیه با مفاهیم برنامه‌نویسی",
      "آمادگی برای ورود به مباحث کاربردی‌تر",
      "امکان تقویت مهارت از طریق تمرین پروژه‌ای",
    ],
    intermediate: [
      "آشنایی با مفاهیم اصلی برنامه‌نویسی",
      "آمادگی برای توسعه پروژه‌های جدی‌تر",
      "امکان یادگیری ابزارهای تخصصی‌تر",
    ],
    advanced: [
      "آمادگی برای مباحث تخصصی و عمیق‌تر",
      "امکان تمرکز بر معماری و کیفیت کدنویسی",
      "فرصت ارتقای مهارت‌های حرفه‌ای",
    ],
  };

  const growthAreas = {
    beginner: [
      "تقویت مبانی برنامه‌نویسی",
      "آشنایی با ابزارهای توسعه",
      "تمرین و ساخت پروژه‌های کوچک",
    ],
    basic: [
      "تسلط بیشتر بر مفاهیم پایه",
      "یادگیری ابزارهای تخصصی",
      "ساخت پروژه‌های واقعی",
    ],
    intermediate: [
      "توسعه مهارت حل مسئله",
      "کار با ابزارهای پیشرفته‌تر",
      "بهبود معماری پروژه‌ها",
    ],
    advanced: [
      "تخصص در حوزه انتخابی",
      "بهبود معماری و بهینه‌سازی",
      "کار روی پروژه‌های پیچیده‌تر",
    ],
  };

  const learningPaths = {
    web: ["HTML و CSS", "JavaScript", "React و توسعه وب"],
    frontend: ["JavaScript", "React", "ابزارهای توسعه فرانت‌اند"],
    backend: ["مبانی بک‌اند", "Node.js و API", "پایگاه داده"],
    mobile: ["مبانی توسعه موبایل", "React Native یا Flutter", "ساخت اپلیکیشن"],
    ai: ["Python", "مبانی هوش مصنوعی", "تحلیل داده و مدل‌ها"],
    any: ["مبانی برنامه‌نویسی", "آشنایی با حوزه‌های مختلف", "انتخاب مسیر تخصصی"],
  };

  const goalDescriptions = {
    job: "بهتر است روی مهارت‌های کاربردی، پروژه‌محور و قابل ارائه در رزومه تمرکز کنید.",
    skill: "بهتر است دوره‌هایی انتخاب کنید که دانش فعلی شما را عمیق‌تر و تخصصی‌تر کنند.",
    project: "دوره‌های عملی و پروژه‌محور می‌توانند برای رسیدن به هدفتان مناسب‌تر باشند.",
    learning: "بهتر است مسیر را با مبانی شروع کنید و به‌تدریج سراغ موضوعات تخصصی بروید.",
  };

  const timeDescriptions = {
    low: "بهتر است دوره‌ای با حجم محتوای قابل مدیریت انتخاب کنید.",
    medium: "می‌توانید یک برنامه منظم همراه با تمرین هفتگی داشته باشید.",
    high: "زمان مناسبی برای یادگیری عمیق‌تر و انجام پروژه‌های تمرینی دارید.",
    veryHigh: "می‌توانید مسیر فشرده‌تری همراه با تمرین و پروژه دنبال کنید.",
  };

  return {
    level,
    field,
    goal,
    time,
    strengths: strengths[answers.level] || [],
    growthAreas: growthAreas[answers.level] || [],
    learningPath: learningPaths[answers.field] || [],
    goalDescription: goalDescriptions[answers.goal] || "",
    timeDescription: timeDescriptions[answers.time] || "",
  };
};

const getRecommendations = (courses, answers) => {
  const validCourses = (Array.isArray(courses) ? courses : []).filter((course) => {
    const title = normalize(course.title);

    return (
      course.active === true &&
      course.isDelete !== true &&
      title.length >= 3 &&
      !title.includes("<") &&
      !title.includes("string") &&
      !title.includes("test")
    );
  });

  return validCourses
    .map((course) => {
      let score = 0;
      const reasons = [];

      const title = normalize(course.title);
      const technologies = normalize(course.technologyList);
      const level = normalize(course.levelName);
      const searchableText = `${title} ${technologies}`;

      if (answers.field !== "any") {
        const keywords = fieldKeywords[answers.field] || [];
        const fieldMatch = keywords.some((keyword) =>
          searchableText.includes(normalize(keyword)),
        );

        if (fieldMatch) {
          score += 5;
          reasons.push("مرتبط با حوزه مورد علاقه شما");
        }
      } else {
        score += 1;
      }

      const levelKeywords = {
        beginner: ["آسان", "مقدماتی", "beginner", "noob"],
        basic: ["آسان", "مقدماتی", "basic"],
        intermediate: ["متوسط", "intermediate"],
        advanced: ["پیشرفته", "advanced", "expert"],
      };

      const levelMatch = (levelKeywords[answers.level] || []).some((item) =>
        level.includes(item),
      );

      if (levelMatch) {
        score += 3;
        reasons.push("سطح دوره با سطح فعلی شما هماهنگ است");
      }

      const cost = Number(course.cost);

      if (answers.budget === "free" && cost === 0) {
        score += 2;
        reasons.push("با بودجه رایگان انتخابی شما هماهنگ است");
      } else if (answers.budget === "low" && cost > 0 && cost < 1000000) {
        score += 2;
        reasons.push("در محدوده بودجه شما قرار دارد");
      } else if (
        answers.budget === "medium" &&
        cost >= 1000000 &&
        cost <= 3000000
      ) {
        score += 2;
        reasons.push("با بودجه انتخابی شما تناسب دارد");
      } else if (answers.budget === "high" && cost > 3000000) {
        score += 2;
        reasons.push("در محدوده بودجه انتخابی شما قرار دارد");
      } else if (answers.budget === "any") {
        score += 1;
      }

      if (reasons.length === 0) {
        reasons.push("گزینه‌ای برای بررسی بیشتر در مسیر یادگیری شما");
      }

      const capacity = Number(course.capacity);
      const registrants = Number(course.currentRegistrants ?? 0);

      return {
        ...course,
        recommendationScore: score,
        recommendationReasons: reasons,
        hasCapacity:
          Number.isFinite(capacity) &&
          capacity > 0 &&
          capacity > registrants,
      };
    })
    .sort((a, b) => {
      if (b.recommendationScore !== a.recommendationScore) {
        return b.recommendationScore - a.recommendationScore;
      }

      return Number(b.courseRate?.avg ?? 0) - Number(a.courseRate?.avg ?? 0);
    })
    .slice(0, 6);
};

export default function AICourseFinder({
  isOpen,
  onClose,
  courses = [],
  isLoading = false,
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);


  const [selectedCourses, setSelectedCourses] = useState([]);
  const [reservedCourseIds, setReservedCourseIds] = useState([]);
  const [selectionConfirmed, setSelectionConfirmed] = useState(false);
  const [isReserving, setIsReserving] = useState(false);

  const [questionDirection, setQuestionDirection] = useState("next");

  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState("");

  const [detailCourseId, setDetailCourseId] = useState(null);

  const [favoriteCourseIds, setFavoriteCourseIds] = useState([]);
  const [favoriteLoadingId, setFavoriteLoadingId] = useState(null);

  const analysisControllerRef = useRef(null);

  const profile = useMemo(() => getLearningProfile(answers), [answers]);

  const recommendations = useMemo(
    () => getRecommendations(courses, answers),
    [courses, answers],
  );

  const displayedProfile = useMemo(
    () => ({ ...profile, ...(aiAnalysis || {}) }),
    [profile, aiAnalysis],
  );

  const {
    data: courseDetailsData,
    isLoading: isDetailLoading,
    isError: isDetailError,
    refetch: refetchCourseDetails,
  } = useCourseDetails(detailCourseId);

  const detailCourse =
    courseDetailsData?.courseDetailsDto || courseDetailsData;

  const isFavorite = favoriteCourseIds.some(
    (id) => String(id) === String(detailCourseId),
  );

  const cancelAnalysis = useCallback(() => {
    analysisControllerRef.current?.abort();
    analysisControllerRef.current = null;
  }, []);

  const resetSelections = () => {
    setSelectedCourses([]);
    setReservedCourseIds([]);
    setSelectionConfirmed(false);
  };

  const handleClose = useCallback(() => {
    cancelAnalysis();

    setStep(0);
    setAnswers({});
    setShowResults(false);
    setSelectedCourses([]);
    setReservedCourseIds([]);
    setSelectionConfirmed(false);
    setQuestionDirection("next");
    setAiAnalysis(null);
    setIsAnalyzing(false);
    setAnalysisError("");
    setDetailCourseId(null);
    setFavoriteCourseIds([]);
    setFavoriteLoadingId(null);

    onClose?.();
  }, [cancelAnalysis, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (detailCourseId) {
          setDetailCourseId(null);
        } else {
          handleClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose, detailCourseId]);

  useEffect(() => {
    if (!isOpen || !showResults) return;

    let isActive = true;

    const loadFavorites = async () => {
      try {
        const response = await getUserFavoriteCourse();
        const favorites = response?.favoriteCourseDto || [];

        if (isActive) {
          setFavoriteCourseIds(
            favorites
              .map((item) => item.courseId)
              .filter((id) => id !== undefined && id !== null),
          );
        }
      } catch (error) {
        console.error("Get Favorite Courses Error:", error);
      }
    };

    loadFavorites();

    return () => {
      isActive = false;
    };
  }, [isOpen, showResults]);

  const handleAIAnalysis = async () => {
    cancelAnalysis();

    const controller = new AbortController();
    analysisControllerRef.current = controller;

    setIsAnalyzing(true);
    setAnalysisError("");
    setAiAnalysis(null);

    try {
      const response = await fetch(
        `${AI_API_BASE_URL}/api/chat/learning-profile`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            answers,
            courses: recommendations,
          }),
        },
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || data?.error || `خطای سرور: ${response.status}`,
        );
      }

      if (!data?.success || !data?.analysis) {
        throw new Error(data?.message || "پاسخ هوش مصنوعی معتبر نیست.");
      }

      const analysis = data.analysis;

      if (
        typeof analysis !== "object" ||
        typeof analysis.summary !== "string" ||
        !analysis.summary.trim()
      ) {
        throw new Error("ساختار پاسخ هوش مصنوعی معتبر نیست.");
      }

      if (controller.signal.aborted) return;

      setAiAnalysis({
        summary: analysis.summary,
        strengths: Array.isArray(analysis.strengths)
          ? analysis.strengths
          : profile.strengths,
        growthAreas: Array.isArray(analysis.growthAreas)
          ? analysis.growthAreas
          : profile.growthAreas,
        learningPath: Array.isArray(analysis.learningPath)
          ? analysis.learningPath
          : profile.learningPath,
        goalDescription:
          typeof analysis.goalDescription === "string"
            ? analysis.goalDescription
            : profile.goalDescription,
        timeDescription:
          typeof analysis.timeDescription === "string"
            ? analysis.timeDescription
            : profile.timeDescription,
      });
    } catch (error) {
      if (error.name === "AbortError") return;

      console.error("Learning Profile AI Error:", error);

      setAnalysisError(
        error.message ||
          "ارتباط با هوش مصنوعی برقرار نشد. تحلیل اولیه شما نمایش داده می‌شود.",
      );
    } finally {
      if (analysisControllerRef.current === controller) {
        analysisControllerRef.current = null;
        setIsAnalyzing(false);
      }
    }
  };

  const handleAnswer = (value) => {
    cancelAnalysis();

    setAnswers((previous) => ({
      ...previous,
      [questions[step].key]: value,
    }));

    setSelectionConfirmed(false);
    setAiAnalysis(null);
    setAnalysisError("");
    setIsAnalyzing(false);
  };

  const handleNext = () => {
    if (!answers[questions[step].key] || isAnalyzing) return;

    if (step === questions.length - 1) {
      setShowResults(true);
      void handleAIAnalysis();
      return;
    }

    setQuestionDirection("next");
    setStep((previous) => previous + 1);
  };

  const handleBack = () => {
    if (detailCourseId) {
      setDetailCourseId(null);
      return;
    }

    if (selectionConfirmed) {
      setSelectionConfirmed(false);
      return;
    }

    if (showResults) {
      cancelAnalysis();
      setIsAnalyzing(false);
      setAiAnalysis(null);
      setAnalysisError("");
      setShowResults(false);
      resetSelections();
      return;
    }

    if (step > 0) {
      setQuestionDirection("prev");
      setStep((previous) => previous - 1);
    }
  };

  const handleChangeAnswers = () => {
    cancelAnalysis();

    setIsAnalyzing(false);
    setAiAnalysis(null);
    setAnalysisError("");
    setShowResults(false);
    setStep(questions.length - 1);
    setQuestionDirection("prev");
    resetSelections();
    setDetailCourseId(null);
  };


  const handleToggleCourse = (courseId) => {
    setSelectedCourses((previous) => {
      const alreadySelected = previous.some(
        (id) => String(id) === String(courseId),
      );

      if (alreadySelected) {
        return previous.filter((id) => String(id) !== String(courseId));
      }

      return [...previous, courseId];
    });

    setSelectionConfirmed(false);
  };

  // رزرو دوره‌های انتخاب‌شده
  const handleConfirmSelection = async () => {
    if (selectedCourses.length === 0 || isReserving) return;

    const coursesToReserve = selectedCourses.filter(
      (id) =>
        !reservedCourseIds.some(
          (reservedId) => String(reservedId) === String(id),
        ),
    );

    if (coursesToReserve.length === 0) {
      setSelectionConfirmed(true);
      return;
    }

    setIsReserving(true);

    try {
      const results = await Promise.allSettled(
        coursesToReserve.map((courseId) =>
          addCourseToReserved({ courseId }),
        ),
      );

      const successfulIds = [];
      const failedIds = [];

      results.forEach((result, index) => {
        if (result.status === "fulfilled") {
          successfulIds.push(coursesToReserve[index]);
        } else {
          failedIds.push(coursesToReserve[index]);
          console.error(
            `Reserve Course Error (${coursesToReserve[index]}):`,
            result.reason,
          );
        }
      });

      if (successfulIds.length > 0) {
        setReservedCourseIds((previous) => [
          ...previous,
          ...successfulIds.filter(
            (id) =>
              !previous.some(
                (previousId) => String(previousId) === String(id),
              ),
          ),
        ]);
      }

      if (failedIds.length === 0) {
        setSelectionConfirmed(true);
        toast.success("دوره‌های انتخاب‌شده با موفقیت رزرو شدند.");
      } else {
        setSelectionConfirmed(false);

        if (successfulIds.length > 0) {
          toast.error(
            `${successfulIds.length} دوره رزرو شد؛ رزرو ${failedIds.length} دوره ناموفق بود. دوباره تلاش کنید.`,
          );
        } else {
          toast.error("رزرو دوره‌ها انجام نشد. لطفاً دوباره تلاش کنید.");
        }
      }
    } catch (error) {
      console.error("Reserve Courses Error:", error);
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "خطا در رزرو دوره‌ها.",
      );
    } finally {
      setIsReserving(false);
    }
  };

  const handleOpenDetails = (courseId) => {
    setDetailCourseId(courseId);
  };

  const handleToggleFavorite = async (courseId) => {
    if (!courseId || favoriteLoadingId) return;

    setFavoriteLoadingId(courseId);

    try {
      const response = await getUserFavoriteCourse();
      const favorites = response?.favoriteCourseDto || [];

      const existingFavorite = favorites.find(
        (item) => String(item.courseId) === String(courseId),
      );

      if (existingFavorite) {
        const favoriteId =
          existingFavorite.favoriteId || existingFavorite.id;

        if (!favoriteId) {
          throw new Error("شناسه علاقه‌مندی پیدا نشد.");
        }

        await deleteCourseFavorite(favoriteId);

        setFavoriteCourseIds((previous) =>
          previous.filter((id) => String(id) !== String(courseId)),
        );

        toast.success("دوره از علاقه‌مندی‌ها حذف شد.");
      } else {
        await addCourseFavorite(courseId);

        setFavoriteCourseIds((previous) =>
          previous.some((id) => String(id) === String(courseId))
            ? previous
            : [...previous, courseId],
        );

        toast.success("دوره به علاقه‌مندی‌ها اضافه شد.");
      }
    } catch (error) {
      console.error("Toggle Favorite Error:", error);
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "تغییر وضعیت علاقه‌مندی انجام نشد.",
      );
    } finally {
      setFavoriteLoadingId(null);
    }
  };

  const selectedCoursesData = recommendations.filter((course) =>
    selectedCourses.some(
      (id) => String(id) === String(course.courseId),
    ),
  );

  const allSelectedCoursesReserved =
    selectedCourses.length > 0 &&
    selectedCourses.every((id) =>
      reservedCourseIds.some(
        (reservedId) => String(reservedId) === String(id),
      ),
    );

  if (!isOpen) return null;

  const currentQuestion = questions[step];
  const CurrentIcon = currentQuestion.icon;
  const selectedAnswer = answers[currentQuestion.key];

  const descriptionBlocks = detailCourse
    ? (() => {
        if (!detailCourse.describe) return [];

        try {
          const parsed =
            typeof detailCourse.describe === "string"
              ? JSON.parse(detailCourse.describe)
              : detailCourse.describe;

          if (Array.isArray(parsed?.blocks)) return parsed.blocks;
        } catch {
          // توضیحات متنی معمولی است.
        }

        return [
          {
            type: "paragraph",
            data: { text: detailCourse.describe },
          },
        ];
      })()
    : [];

  const renderDescriptionBlock = (block, index) => {
    const type = block?.type;
    const data = block?.data || {};

    if (type === "header") {
      return (
        <h4
          key={index}
          className="mt-5 text-base font-bold leading-7 text-text"
        >
          {data.text}
        </h4>
      );
    }

    if (type === "list") {
      return (
        <ul
          key={index}
          className="mt-3 list-disc space-y-2 pr-5 text-sm leading-7 text-text-neutral"
        >
          {(data.items || []).map((item, itemIndex) => (
            <li key={itemIndex}>
              {typeof item === "string" ? item : item?.content}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p
        key={index}
        className="mt-3 whitespace-pre-line text-sm leading-8 text-text-neutral"
      >
        {data.text}
      </p>
    );
  };

  const courseRating = Number(
    detailCourse?.courseRate?.avg ?? detailCourse?.courseRate ?? 0,
  );

  return createPortal(
    <>
      <style>
        {`
          @keyframes aiOverlayIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes aiModalIn {
            from {
              opacity: 0;
              transform: translateY(12px) scale(.99);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @keyframes aiQuestionNext {
            from { opacity: 0; transform: translateX(-10px); }
            to { opacity: 1; transform: translateX(0); }
          }

          @keyframes aiQuestionPrev {
            from { opacity: 0; transform: translateX(10px); }
            to { opacity: 1; transform: translateX(0); }
          }

          @keyframes aiResultsIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .ai-overlay-enter { animation: aiOverlayIn 140ms ease-out both; }
          .ai-modal-enter { animation: aiModalIn 190ms cubic-bezier(.2,.7,.3,1) both; }
          .ai-question-enter[data-direction="next"] { animation: aiQuestionNext 150ms ease-out both; }
          .ai-question-enter[data-direction="prev"] { animation: aiQuestionPrev 150ms ease-out both; }
          .ai-results-enter { animation: aiResultsIn 180ms ease-out both; }

          .dark .ai-course-finder [class*="shadow-"] {
            box-shadow: 0 3px 18px rgba(255, 255, 255, 0.075) !important;
          }

          .dark .ai-course-finder [class*="hover:shadow-"]:hover {
            box-shadow: 0 5px 22px rgba(255, 255, 255, 0.12) !important;
          }

          @media (prefers-reduced-motion: reduce) {
            .ai-overlay-enter,
            .ai-modal-enter,
            .ai-question-enter,
            .ai-results-enter {
              animation: none !important;
            }
          }
        `}
      </style>

      <div
        dir="rtl"
        className="ai-course-finder ai-overlay-enter fixed inset-0 z-[99999] flex items-center justify-center bg-black/65 p-3 sm:p-6"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) handleClose();
        }}
      >
        <div className="ai-modal-enter relative flex max-h-[90dvh] w-full max-w-[760px] flex-col overflow-hidden rounded-[24px] bg-background-carts shadow-[0_20px_70px_rgba(0,0,0,0.3)]">
          <header className="relative shrink-0 px-5 py-5 shadow-[0_4px_14px_rgba(0,0,0,0.035)] sm:px-8">
            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-default text-white shadow-md shadow-primary-default/20">
                  {detailCourseId ? (
                    <BookOpen size={24} />
                  ) : (
                    <Sparkles size={24} />
                  )}
                </div>

                <div>
                  <h2 className="text-base font-extrabold text-text sm:text-lg">
                    {detailCourseId
                      ? "جزئیات دوره"
                      : "دستیار هوشمند انتخاب دوره"}
                  </h2>

                  <p className="mt-1 text-xs text-text-neutral sm:text-sm">
                    {detailCourseId
                      ? "اطلاعات دوره، مدرس و بازخورد کاربران"
                      : "مسیر یادگیری مناسب خودت رو پیدا کن"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-text-neutral shadow-sm transition-all duration-150 hover:bg-neutral-stroke/50 hover:text-text hover:shadow-md"
                aria-label="بستن پنجره"
              >
                <X size={21} />
              </button>
            </div>

            {!showResults && (
              <div className="relative mt-6">
                <div className="mb-2 flex items-center justify-between text-xs text-text-neutral">
                  <span>مرحله {step + 1} از {questions.length}</span>
                  <span>
                    {Math.round(((step + 1) / questions.length) * 100)}٪ تکمیل شده
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-neutral-stroke shadow-inner">
                  <div
                    className="h-full rounded-full bg-primary-default transition-[width] duration-200 ease-out"
                    style={{
                      width: `${((step + 1) / questions.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {showResults && !detailCourseId && (
              <div className="mt-5 flex items-center gap-2 text-xs font-medium text-primary-default">
                {isAnalyzing ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" />
                    هوش مصنوعی در حال تحلیل پاسخ‌های شماست...
                  </>
                ) : aiAnalysis ? (
                  <>
                    <BadgeCheck size={17} />
                    تحلیل هوش مصنوعی تکمیل شد
                  </>
                ) : (
                  <>
                    <CircleAlert size={17} />
                    نمایش تحلیل اولیه
                  </>
                )}
              </div>
            )}
          </header>

          <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-7">
            {!showResults && (
              <div
                key={step}
                data-direction={questionDirection}
                className="ai-question-enter"
              >
                <div className="mb-6 flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-default/10 text-primary-default shadow-md">
                    <CurrentIcon size={27} />
                  </div>

                  <div className="pt-1">
                    <h3 className="text-lg font-extrabold leading-8 text-text sm:text-xl">
                      {currentQuestion.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-text-neutral">
                      {currentQuestion.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedAnswer === option.value;

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleAnswer(option.value)}
                        className={`group relative flex min-h-[88px] items-center gap-3 rounded-2xl p-4 text-right transition-all duration-200 ${
                          isSelected
                            ? "bg-primary-default/10 shadow-[0_4px_18px_rgba(12,189,226,0.16)]"
                            : "bg-background-default shadow-[0_4px_16px_rgba(0,0,0,0.07)] hover:bg-primary-default/[0.035] hover:shadow-[0_7px_22px_rgba(0,0,0,0.11)] dark:shadow-[0_2px_14px_rgba(255,255,255,0.07)] dark:hover:shadow-[0_4px_20px_rgba(255,255,255,0.13)]"
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors duration-150 ${
                            isSelected
                              ? "bg-primary-default text-white"
                              : "bg-neutral-stroke/60 text-text-neutral group-hover:bg-primary-default/10 group-hover:text-primary-default"
                          }`}
                        >
                          {isSelected ? <Check size={17} /> : index + 1}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span
                            className={`block text-sm font-bold transition-colors duration-150 ${
                              isSelected ? "text-primary-default" : "text-text"
                            }`}
                          >
                            {option.label}
                          </span>
                          <span className="mt-1 block text-xs leading-5 text-text-neutral">
                            {option.description}
                          </span>
                        </span>

                        {isSelected && (
                          <span className="absolute left-3 top-3 h-2 w-2 rounded-full bg-primary-default" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 flex items-start gap-3 rounded-xl bg-primary-default/5 p-4 shadow-md">
                  <Lightbulb className="mt-0.5 shrink-0 text-primary-default" size={19} />
                  <p className="text-xs leading-6 text-text-neutral">
                    پاسخ دقیق‌تر به ما کمک می‌کند دوره‌هایی متناسب با سطح،
                    علاقه و هدف یادگیری شما پیشنهاد دهیم.
                  </p>
                </div>
              </div>
            )}


            {showResults && detailCourseId && (
              <div className="ai-results-enter space-y-6">
                {isDetailLoading ? (
                  <div className="space-y-4">
                    <div className="h-48 animate-pulse rounded-2xl bg-neutral-stroke/60 shadow-md" />
                    <div className="h-6 w-2/3 animate-pulse rounded-lg bg-neutral-stroke/60 shadow-md" />
                    <div className="h-4 w-full animate-pulse rounded-lg bg-neutral-stroke/60 shadow-md" />
                    <div className="h-4 w-4/5 animate-pulse rounded-lg bg-neutral-stroke/60 shadow-md" />
                  </div>
                ) : isDetailError || !detailCourse ? (
                  <div className="rounded-2xl bg-background-default p-8 text-center shadow-lg">
                    <CircleAlert
                      size={34}
                      className="mx-auto mb-3 text-text-neutral"
                    />
                    <h3 className="font-bold text-text">
                      دریافت جزئیات دوره ناموفق بود
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-text-neutral">
                      لطفاً دوباره تلاش کنید.
                    </p>
                    <button
                      type="button"
                      onClick={() => refetchCourseDetails()}
                      className="mt-5 rounded-xl bg-primary-default px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary-default/15 hover:bg-primary-hover"
                    >
                      تلاش مجدد
                    </button>
                  </div>
                ) : (
                  <>
                    <section className="overflow-hidden rounded-2xl bg-background-default shadow-lg">
                      <img
                        src="/images/1001Rec.png"
                        alt={detailCourse.title || "تصویر دوره"}
                        className="h-48 w-full object-cover sm:h-70"
                      />

                      <div className="p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <h3 className="text-lg font-extrabold leading-8 text-text sm:text-xl">
                              {detailCourse.title || "بدون عنوان"}
                            </h3>

                            <p className="mt-2 text-sm text-text-neutral">
                              مدرس: {detailCourse.teacherName || "نامشخص"}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleToggleFavorite(detailCourseId)}
                            disabled={favoriteLoadingId === detailCourseId}
                            className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold shadow-md transition-all disabled:opacity-50 ${
                              isFavorite
                                ? "bg-primary-default/10 text-primary-default shadow-primary-default/10"
                                : "bg-background-carts text-text-neutral hover:bg-primary-default/10 hover:text-primary-default"
                            }`}
                          >
                            {favoriteLoadingId === detailCourseId ? (
                              <LoaderCircle size={16} className="animate-spin" />
                            ) : isFavorite ? (
                              <BookmarkCheck size={16} />
                            ) : (
                              <Bookmark size={16} />
                            )}
                            {isFavorite ? "ذخیره شده" : "ذخیره دوره"}
                          </button>
                        </div>

                        {detailCourse.miniDescribe && (
                          <p className="mt-5 rounded-xl bg-background-carts p-4 text-sm leading-8 text-text-neutral shadow-md">
                            {detailCourse.miniDescribe}
                          </p>
                        )}
                      </div>
                    </section>

                    <section className="rounded-2xl bg-background-carts p-5 shadow-lg">
                      <h4 className="text-base font-extrabold text-text">
                        معرفی دوره
                      </h4>

                      {descriptionBlocks.length ? (
                        <div className="mt-3">
                          {descriptionBlocks.map(renderDescriptionBlock)}
                        </div>
                      ) : (
                        <p className="mt-3 text-sm text-text-neutral">
                          توضیحاتی برای این دوره ثبت نشده است.
                        </p>
                      )}
                    </section>

                    <section className="rounded-2xl bg-background-carts p-5 shadow-lg">
                      <h4 className="text-base font-extrabold text-text">
                        امتیاز و بازخورد کاربران
                      </h4>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="text-xs text-text-neutral">
                            میانگین امتیاز کاربران
                          </p>

                          <div className="mt-2 flex items-center gap-2">
                            <Star
                              size={19}
                              className="fill-amber-400 text-amber-400"
                            />
                            <span className="text-lg font-extrabold text-text">
                              {courseRating.toLocaleString("fa-IR")}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <div className="inline-flex items-center gap-2 rounded-xl bg-background-default px-3 py-2.5 text-xs font-bold text-text-neutral shadow-md">
                            <ThumbsUp size={16} className="text-primary-default" />
                            {Number(detailCourse.likeCount || 0).toLocaleString("fa-IR")}
                          </div>

                          <div className="inline-flex items-center gap-2 rounded-xl bg-background-default px-3 py-2.5 text-xs font-bold text-text-neutral shadow-md">
                            <ThumbsDown size={16} className="text-red-500" />
                            {Number(detailCourse.dissLikeCount || 0).toLocaleString("fa-IR")}
                          </div>
                        </div>
                      </div>

                      <p className="mt-4 rounded-xl bg-background-default p-3 text-xs leading-6 text-text-neutral shadow-md">
                        امتیاز و تعداد بازخوردها صرفاً جهت اطلاع نمایش داده می‌شوند.
                      </p>
                    </section>
                  </>
                )}
              </div>
            )}


            {showResults && !detailCourseId && (
              <div className="ai-results-enter space-y-7">
                <section className="overflow-hidden rounded-2xl bg-primary-default/[0.035] shadow-lg">
                  <div className="flex items-center gap-3 p-5 shadow-[0_3px_12px_rgba(0,0,0,0.025)]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-default/10 text-primary-default shadow-md">
                      <Sparkles size={23} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-extrabold text-text">
                        تحلیل پروفایل یادگیری شما
                      </h3>
                      <p className="mt-1 text-xs text-text-neutral">
                        {isAnalyzing
                          ? "در حال بررسی پاسخ‌ها و ساخت مسیر اختصاصی شما..."
                          : aiAnalysis
                            ? "تحلیل اختصاصی تولیدشده توسط هوش مصنوعی"
                            : "جمع‌بندی پاسخ‌ها و مسیر پیشنهادی"}
                      </p>
                    </div>

                    {aiAnalysis && (
                      <span className="mr-auto shrink-0 rounded-lg bg-primary-default/10 px-2.5 py-1.5 text-[10px] font-bold text-primary-default shadow-sm">
                        AI
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    {isAnalyzing ? (
                      <div className="flex items-center gap-3 rounded-xl bg-background-carts p-4 shadow-md">
                        <LoaderCircle
                          size={21}
                          className="shrink-0 animate-spin text-primary-default"
                        />
                        <div>
                          <p className="text-sm font-bold text-text">
                            در حال تحلیل پروفایل شما
                          </p>
                          <p className="mt-1 text-xs leading-6 text-text-neutral">
                            پاسخ‌های شما در حال بررسی هستند. این فرایند ممکن است چند لحظه طول بکشد.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <>
                        {analysisError && (
                          <div className="mb-4 flex items-start gap-2 rounded-xl bg-amber-500/[0.06] p-3 shadow-md">
                            <CircleAlert
                              size={17}
                              className="mt-0.5 shrink-0 text-amber-600"
                            />
                            <p className="text-xs leading-6 text-text-neutral">
                              {analysisError}
                            </p>
                          </div>
                        )}

                        <p className="text-sm leading-8 text-text">
                          {displayedProfile.summary ||
                            `شما در سطح ${profile.level} قرار دارید و به حوزه ${profile.field} علاقه‌مند هستید. هدف شما ${profile.goal} است.`}
                        </p>
                      </>
                    )}

                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[
                        { label: "سطح فعلی", value: profile.level, icon: GraduationCap },
                        { label: "حوزه مورد علاقه", value: profile.field, icon: Code2 },
                        { label: "هدف یادگیری", value: profile.goal, icon: Target },
                        { label: "زمان هفتگی", value: profile.time, icon: Clock3 },
                      ].map((item) => {
                        const Icon = item.icon;

                        return (
                          <div
                            key={item.label}
                            className="flex items-center gap-3 rounded-xl bg-background-carts p-3 shadow-md transition-all hover:shadow-lg"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-default/10 text-primary-default shadow-sm">
                              <Icon size={18} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[11px] text-text-neutral">
                                {item.label}
                              </p>
                              <p className="mt-1 truncate text-sm font-bold text-text">
                                {item.value}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-text">
                          <BadgeCheck size={18} className="text-primary-default" />
                          نقاط قوت و آمادگی شما
                        </h4>
                        <div className="space-y-2">
                          {(displayedProfile.strengths || []).map((item, index) => (
                            <div
                              key={index}
                              className="flex items-start gap-2 rounded-lg p-2 text-xs leading-6 text-text-neutral shadow-sm"
                            >
                              <Check size={15} className="mt-1 shrink-0 text-primary-default" />
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-text">
                          <TrendingUp size={18} className="text-primary-default" />
                          زمینه‌های قابل تقویت
                        </h4>
                        <div className="space-y-2">
                          {(displayedProfile.growthAreas || []).map((item, index) => (
                            <div
                              key={index}
                              className="flex items-start gap-2 rounded-lg p-2 text-xs leading-6 text-text-neutral shadow-sm"
                            >
                              <ArrowLeft size={15} className="mt-1 shrink-0 text-primary-default" />
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 rounded-xl bg-background-carts p-4 shadow-md">
                      <h4 className="mb-3 text-sm font-bold text-text">
                        مسیر یادگیری پیشنهادی
                      </h4>
                      <div className="flex flex-wrap items-center gap-2">
                        {(displayedProfile.learningPath || []).map((item, index, list) => (
                          <div key={`${item}-${index}`} className="flex items-center gap-2">
                            <span className="rounded-lg bg-primary-default/10 px-3 py-2 text-xs font-medium text-primary-default shadow-sm">
                              {item}
                            </span>
                            {index !== list.length - 1 && (
                              <ArrowLeft size={14} className="text-text-neutral" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 text-xs leading-6 text-text-neutral">
                      <p>
                        <strong className="text-text">هدف شما: </strong>
                        {displayedProfile.goalDescription}
                      </p>
                      <p>
                        <strong className="text-text">برنامه زمانی: </strong>
                        {displayedProfile.timeDescription}
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <BookOpen size={20} className="text-primary-default" />
                        <h3 className="font-extrabold text-text">
                          دوره‌های پیشنهادی شما
                        </h3>
                      </div>
                      <p className="mt-2 text-xs leading-6 text-text-neutral">
                        دوره‌ها بر اساس میزان تطابق با پاسخ‌های شما مرتب شده‌اند.
                      </p>
                    </div>

                    <span className="shrink-0 rounded-lg bg-primary-default/10 px-3 py-2 text-xs font-bold text-primary-default shadow-sm">
                      {recommendations.length} دوره
                    </span>
                  </div>

                  {isLoading ? (
                    <div className="rounded-2xl bg-background-carts p-10 text-center shadow-lg">
                      <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-primary-default/20 border-t-primary-default" />
                      <p className="text-sm text-text-neutral">
                        در حال دریافت دوره‌ها...
                      </p>
                    </div>
                  ) : recommendations.length === 0 ? (
                    <div className="rounded-2xl bg-background-carts p-8 text-center shadow-lg">
                      <CircleAlert size={32} className="mx-auto mb-3 text-text-neutral" />
                      <h4 className="font-bold text-text">دوره مناسبی پیدا نشد</h4>
                      <p className="mt-2 text-sm leading-7 text-text-neutral">
                        در اطلاعات فعلی دوره‌های فعال و معتبر کافی برای پیشنهاد پیدا نشد.
                      </p>
                      <button
                        type="button"
                        onClick={handleBack}
                        className="mt-5 rounded-xl bg-background-default px-5 py-2.5 text-sm text-text shadow-md transition-all hover:bg-primary-default/10 hover:text-primary-default"
                      >
                        بررسی پاسخ‌ها
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {recommendations.map((course, index) => {
                        const isSelected = selectedCourses.some(
                          (id) => String(id) === String(course.courseId),
                        );

                        const isReserved = reservedCourseIds.some(
                          (id) => String(id) === String(course.courseId),
                        );

                        const isTop = index === 0;

                        const courseIsFavorite = favoriteCourseIds.some(
                          (id) => String(id) === String(course.courseId),
                        );

                        return (
                          <article
                            key={course.courseId}
                            className={`w-full rounded-2xl bg-background-carts p-4 transition-all duration-200 ${
                              isSelected
                                ? "bg-primary-default/[0.045] shadow-[0_5px_22px_rgba(12,189,226,0.15)]"
                                : "shadow-[0_4px_16px_rgba(0,0,0,0.07)] hover:shadow-[0_7px_22px_rgba(0,0,0,0.11)] dark:shadow-[0_2px_14px_rgba(255,255,255,0.07)] dark:hover:shadow-[0_4px_20px_rgba(255,255,255,0.13)]"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <button
                                type="button"
                                onClick={() => handleToggleCourse(course.courseId)}
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold shadow-md transition-all ${
                                  isSelected
                                    ? "bg-primary-default text-white"
                                    : isTop
                                      ? "bg-primary-default text-white"
                                      : "bg-neutral-stroke/60 text-text-neutral"
                                }`}
                                aria-label={`انتخاب دوره ${course.title}`}
                              >
                                {isReserved ? <Check size={19} /> : index + 1}
                              </button>

                              <div className="min-w-0 flex-1">
                                <div className="mb-2 flex flex-wrap items-center gap-2">
                                  {isTop && (
                                    <span className="rounded-md bg-primary-default/10 px-2.5 py-1 text-[10px] font-bold text-primary-default shadow-sm">
                                      پیشنهاد برتر
                                    </span>
                                  )}

                                  {isSelected && (
                                    <span className="rounded-md bg-primary-default px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
                                      انتخاب شده
                                    </span>
                                  )}

                                  {isReserved && (
                                    <span className="rounded-md bg-green-500/10 px-2.5 py-1 text-[10px] font-bold text-green-600 shadow-sm">
                                      رزرو شده
                                    </span>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleOpenDetails(course.courseId)}
                                  className="text-right"
                                >
                                  <h4 className="text-sm font-bold leading-7 text-text transition-colors hover:text-primary-default sm:text-base">
                                    {course.title}
                                  </h4>
                                </button>

                                <p className="mt-1 text-xs leading-6 text-text-neutral">
                                  مدرس: {course.teacherName || "نامشخص"}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleToggleCourse(course.courseId)}
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full shadow-md transition-all duration-150 ${
                                  isSelected
                                    ? "bg-primary-default text-white"
                                    : "bg-background-default text-transparent hover:bg-primary-default/10"
                                }`}
                                aria-label="انتخاب این دوره"
                              >
                                <Check size={14} />
                              </button>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                              <div className="rounded-xl bg-background-default p-3 shadow-md">
                                <p className="text-[10px] font-medium text-text-neutral">
                                  قیمت دوره
                                </p>
                                <p className="mt-1.5 text-xs font-bold leading-5 text-text">
                                  {formatPrice(course.cost)}
                                </p>
                              </div>

                              <div className="rounded-xl bg-background-default p-3 shadow-md">
                                <p className="text-[10px] font-medium text-text-neutral">
                                  ظرفیت باقی‌مانده
                                </p>
                                <p className="mt-1.5 text-xs font-bold leading-5 text-text">
                                  {getCapacity(course)}
                                </p>
                              </div>

                              <div className="col-span-2 rounded-xl bg-background-default p-3 shadow-md sm:col-span-1">
                                <p className="text-[10px] font-medium text-text-neutral">
                                  سطح دوره
                                </p>
                                <p className="mt-1.5 text-xs font-bold leading-5 text-text">
                                  {course.levelName || "نامشخص"}
                                </p>
                              </div>
                            </div>

                            <div className="mt-4 rounded-xl bg-background-default p-3 shadow-md">
                              <p className="mb-2.5 text-xs font-bold text-text">
                                چرا این دوره پیشنهاد شده؟
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {course.recommendationReasons.map((reason, reasonIndex) => (
                                  <span
                                    key={`${reason}-${reasonIndex}`}
                                    className="rounded-lg bg-primary-default/[0.07] px-2.5 py-1.5 text-[10px] font-medium leading-5 text-text-neutral shadow-sm"
                                  >
                                    {reason}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {(course.statusName || !course.hasCapacity) && (
                              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                                {course.statusName && (
                                  <p className="text-[11px] text-text-neutral">
                                    وضعیت دوره: {course.statusName}
                                  </p>
                                )}
                                {!course.hasCapacity && (
                                  <p className="text-[11px] text-amber-600">
                                    ظرفیت آزاد دوره مشخص نیست یا تکمیل شده است.
                                  </p>
                                )}
                              </div>
                            )}

                            <div className="mt-4 flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleOpenDetails(course.courseId)}
                                className="inline-flex items-center gap-2 rounded-xl bg-primary-default/10 px-3 py-2.5 text-xs font-bold text-primary-default shadow-md transition-all hover:bg-primary-default/15 hover:shadow-lg"
                              >
                                <Eye size={15} />
                                مشاهده جزئیات
                              </button>

                              <button
                                type="button"
                                onClick={() => handleToggleFavorite(course.courseId)}
                                disabled={favoriteLoadingId === course.courseId}
                                className={`inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold shadow-md transition-all disabled:opacity-50 ${
                                  courseIsFavorite
                                    ? "bg-primary-default/10 text-primary-default"
                                    : "bg-background-default text-text-neutral hover:bg-primary-default/10 hover:text-primary-default"
                                }`}
                              >
                                {favoriteLoadingId === course.courseId ? (
                                  <LoaderCircle size={15} className="animate-spin" />
                                ) : courseIsFavorite ? (
                                  <BookmarkCheck size={15} />
                                ) : (
                                  <Bookmark size={15} />
                                )}
                                {courseIsFavorite ? "ذخیره شده" : "ذخیره دوره"}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleToggleCourse(course.courseId)}
                                className={`mr-auto inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold shadow-md transition-all ${
                                  isSelected
                                    ? "bg-primary-default text-white"
                                    : "bg-background-default text-text-neutral hover:bg-primary-default/10 hover:text-primary-default"
                                }`}
                              >
                                <Check size={15} />
                                {isSelected ? "لغو انتخاب" : "انتخاب دوره"}
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </section>

                {selectedCoursesData.length > 0 && (
                  <div className="rounded-2xl bg-primary-default/5 p-4 shadow-lg shadow-primary-default/10">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-default/10 text-primary-default shadow-md">
                        <Check size={21} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-text">
                          دوره‌های انتخاب‌شده شما
                        </h4>

                        <p className="mt-1 text-sm text-primary-default">
                          {selectedCoursesData.length.toLocaleString("fa-IR")} دوره انتخاب شده است.
                        </p>

                        <div className="mt-3 space-y-2">
                          {selectedCoursesData.map((course) => {
                            const isReserved = reservedCourseIds.some(
                              (id) => String(id) === String(course.courseId),
                            );

                            return (
                              <div
                                key={course.courseId}
                                className="flex items-center justify-between gap-3 rounded-xl bg-background-carts p-3 shadow-md"
                              >
                                <span className="text-xs font-medium text-text">
                                  {course.title}
                                </span>

                                {isReserved && (
                                  <span className="shrink-0 text-[10px] font-bold text-green-600">
                                    رزرو شده
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {selectionConfirmed && (
                      <div className="mt-4 rounded-xl bg-background-carts p-3 text-xs leading-6 text-green-600 shadow-md">
                        تمام دوره‌های انتخاب‌شده با موفقیت رزرو شدند.
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </main>

          <footer className="flex shrink-0 items-center justify-between gap-3 bg-background-carts px-5 py-4 shadow-[0_-4px_14px_rgba(0,0,0,0.035)] sm:px-8">
            {!showResults ? (
              <>
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={step === 0}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-text-neutral shadow-sm transition-all duration-150 hover:bg-neutral-stroke/40 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowRight size={17} />
                  مرحله قبل
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!selectedAnswer || isAnalyzing}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-default px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary-default/15 transition-all duration-150 hover:bg-primary-hover hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {step === questions.length - 1
                    ? "تحلیل و مشاهده پیشنهادها"
                    : "مرحله بعد"}
                  <ArrowLeft size={17} />
                </button>
              </>
            ) : detailCourseId ? (
              <>
                <button
                  type="button"
                  onClick={() => setDetailCourseId(null)}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-text-neutral shadow-sm transition-all hover:bg-neutral-stroke/40 hover:shadow-md"
                >
                  <ArrowRight size={17} />
                  بازگشت به پیشنهادها
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-default px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary-default/15 transition-all hover:bg-primary-hover hover:shadow-xl"
                >
                  بستن
                  <X size={17} />
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleChangeAnswers}
                  disabled={isAnalyzing || isReserving}
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-text-neutral shadow-sm transition-all duration-150 hover:bg-neutral-stroke/40 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw size={16} />
                  تغییر پاسخ‌ها
                </button>

                <button
                  type="button"
                  onClick={
                    selectionConfirmed ? handleClose : handleConfirmSelection
                  }
                  disabled={
                    selectedCourses.length === 0 ||
                    isAnalyzing ||
                    isReserving
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-default px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary-default/15 transition-all duration-150 hover:bg-primary-hover hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isReserving ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      در حال رزرو...
                    </>
                  ) : selectionConfirmed || allSelectedCoursesReserved ? (
                    <>
                      پایان
                      <Check size={17} />
                    </>
                  ) : (
                    <>
                      رزرو {selectedCourses.length.toLocaleString("fa-IR")} دوره
                      <Check size={17} />
                    </>
                  )}
                </button>
              </>
            )}
          </footer>
        </div>
      </div>
    </>,
    document.body,
  );
}