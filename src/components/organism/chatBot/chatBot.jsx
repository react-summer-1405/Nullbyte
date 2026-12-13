
import { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Mic,
  Square,
  Paperclip,
  ImagePlus,
  Sparkles,
  Plus,
  LoaderCircle,
  MessageSquarePlus,
  ArrowLeft,
  BookOpen,
  UserRound,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/chat";
const STORAGE_KEY = "nullbyte-ai-chat";
const MAX_HISTORY_MESSAGES = 20;

function createMessageId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function createHistory(messages) {
  return messages
    .filter((item) => item.sender === "user" || item.sender === "bot")
    .map((item) => ({
      role: item.sender === "user" ? "user" : "assistant",
      content: [
        item.text || "",
        item.hasImage ? "[کاربر قبلاً تصویری ارسال کرده است]" : "",
        item.hasAudio ? "[پیام صوتی ارسال شده است]" : "",
      ]
        .filter(Boolean)
        .join("\n"),
    }))
    .filter((item) => item.content.trim())
    .slice(-MAX_HISTORY_MESSAGES);
}

function normalizeText(value = "") {
  return value
    .toString()
    .toLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[^\u0600-\u06FFa-z0-9\s]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatPrice(price) {
  if (price === null || price === undefined || price === "") {
    return "نامشخص";
  }

  const number = Number(price);

  if (Number.isNaN(number)) {
    return price;
  }

  if (number === 0) {
    return "رایگان";
  }

  return `${number.toLocaleString("fa-IR")} تومان`;
}

function formatDate(date) {
  if (!date) return "نامشخص";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "نامشخص";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsedDate);
}

function ChatBot({
  courses = [],
  isCoursesLoading = false,
  onReserveCourse,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isNewChatModalOpen, setIsNewChatModalOpen] = useState(false);

  const [isEnglish, setIsEnglish] = useState(() =>
    document.documentElement.lang.toLowerCase().startsWith("en")
  );

  const [messages, setMessages] = useState(() => {
    try {
      const savedMessages = localStorage.getItem(STORAGE_KEY);
      return savedMessages ? JSON.parse(savedMessages) : [];
    } catch (error) {
      console.error("Chat Storage Error:", error);
      return [];
    }
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [pendingReservation, setPendingReservation] = useState(null);
  const [isReserving, setIsReserving] = useState(false);

  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const updateLanguage = () => {
      setIsEnglish(
        document.documentElement.lang.toLowerCase().startsWith("en")
      );
    };

    updateLanguage();

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    try {
      const messagesToSave = messages.map((item) => ({
        id: item.id,
        sender: item.sender,
        text: item.text || "",
        hasImage: item.hasImage || !!item.imageUrl,
        hasAudio: item.hasAudio || !!item.audioUrl,
        courseResults: item.courseResults || [],
        reservationConfirmation: item.reservationConfirmation || false,
        courseId: item.courseId || null,
      }));

      localStorage.setItem(STORAGE_KEY, JSON.stringify(messagesToSave));
    } catch (error) {
      console.error("Saving Chat Error:", error);
    }
  }, [messages]);

  useEffect(() => {
    if (!isOpen) return;

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());

      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, []);

  const addMessage = (newMessage) => {
    setMessages((prev) => [
      ...prev,
      {
        id: createMessageId(),
        ...newMessage,
      },
    ]);
  };


  const getCourseCatalog = () => {
    return courses.slice(0, 111).map((course) => ({
      courseId: course.courseId,
      title: course.title,
      description: course.miniDescribe || course.describe || "",
      teacherName: course.teacherName || "",
      cost: course.cost,
      levelName: course.levelName || "",
      technologyList: course.technologyList || "",
      startTime: course.startTime || "",
      endTime: course.endTime || "",
      statusName: course.statusName || "",
    }));
  };

  const sendTextToAI = async (
    userMessage,
    history = [],
    courseResults = []
  ) => {
    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          history: history.slice(-MAX_HISTORY_MESSAGES),
          courses: getCourseCatalog(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "خطا در دریافت پاسخ");
      }

      addMessage({
        sender: "bot",
        text: data.reply,
        courseResults,
      });
    } catch (error) {
      console.error("Chat Error:", error);

      addMessage({
        sender: "bot",
        text: "ارتباط با دستیار برقرار نشد. لطفاً دوباره تلاش کن.",
        courseResults,
      });
    } finally {
      setIsLoading(false);
    }
  };


  const isCourseRequest = (value) => {
    const text = normalizeText(value);

    const keywords = [
      "دوره",
      "آموزش",
      "یادگیری",
      "یاد بگیرم",
      "کلاس",
      "react",
      "javascript",
      "جاوااسکریپت",
      "برنامه نویسی",
      "پایتون",
      "python",
      "طراحی سایت",
      "فرانت اند",
      "بک اند",
    ];

    return keywords.some((word) =>
      text.includes(normalizeText(word))
    );
  };


  const isReservationRequest = (value) => {
    const text = normalizeText(value);

    const keywords = [
      "رزرو کن",
      "رزرو کنم",
      "ثبت نام کن",
      "ثبت نامم کن",
      "میخوام رزرو",
      "می خواهم رزرو",
      "این دوره رو بگیر",
      "این دوره را بگیر",
    ];

    return keywords.some((word) =>
      text.includes(normalizeText(word))
    );
  };


  const isConfirmationMessage = (value) => {
    const text = normalizeText(value);

    const keywords = [
      "بله",
      "بلی",
      "آره",
      "اره",
      "تایید",
      "تایید میکنم",
      "تایید می کنم",
      "تأیید",
      "تأیید میکنم",
      "تأیید می کنم",
      "موافقم",
      "انجام بده",
      "رزرو کن",
      "قطعا",
      "حتما",
    ];

    return keywords.some((word) =>
      text === normalizeText(word)
    );
  };


  const isCancellationMessage = (value) => {
    const text = normalizeText(value);

    const keywords = [
      "نه",
      "خیر",
      "لغو",
      "لغو کن",
      "انصراف",
      "نمیخوام",
      "نمی خواهم",
      "منصرف شدم",
    ];

    return keywords.some((word) =>
      text === normalizeText(word)
    );
  };


  const findMatchingCourses = (query) => {
    const words = normalizeText(query)
      .split(" ")
      .filter((word) => word.length > 1);

    return courses
      .map((course) => {
        const searchableText = normalizeText(
          [
            course.title,
            course.miniDescribe,
            course.describe,
            course.teacherName,
            course.technologyList,
            course.levelName,
          ].join(" ")
        );

        const score = words.reduce((total, word) => {
          return total + (searchableText.includes(word) ? 1 : 0);
        }, 0);

        return {
          ...course,
          matchScore: score,
        };
      })
      .filter((course) => course.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 5);
  };


  const cancelReservation = () => {
    if (!pendingReservation) return;

    setPendingReservation(null);

    addMessage({
      sender: "bot",
      text: "درخواست رزرو لغو شد. هر زمان خواستی می‌تونی دوباره اقدام کنی.",
    });
  };


  const confirmReservation = async () => {
    if (
      !pendingReservation ||
      !onReserveCourse ||
      isReserving
    ) {
      return;
    }

    const courseToReserve = pendingReservation;

    setIsReserving(true);

    try {
      const response = await onReserveCourse(
        courseToReserve.courseId
      );

      if (response?.data?.success === false) {
        throw new Error(
          response.data.message || "رزرو دوره انجام نشد."
        );
      }

      addMessage({
        sender: "bot",
        text: `رزرو دوره «${courseToReserve.title}» با موفقیت انجام شد. 🎉`,
      });

      setSelectedCourse(null);
      setPendingReservation(null);
    } catch (error) {
      console.error("Course Reservation Error:", error);

      addMessage({
        sender: "bot",
        text:
          error.response?.data?.message ||
          error.message ||
          "رزرو دوره انجام نشد. لطفاً دوباره تلاش کن.",
      });
    } finally {
      setIsReserving(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();

    if (isLoading || isRecording || isReserving) return;

    if (selectedImage) {
      await sendImageToAI();
      return;
    }

    if (!message.trim()) return;

    const userMessage = message.trim();
    const history = createHistory(messages);

    addMessage({
      sender: "user",
      text: userMessage,
    });

    setMessage("");


    if (pendingReservation) {
      if (isConfirmationMessage(userMessage)) {
        await confirmReservation();
        return;
      }

      if (isCancellationMessage(userMessage)) {
        cancelReservation();
        return;
      }

      addMessage({
        sender: "bot",
        text: `لطفاً مشخص کن که می‌خوای دوره «${pendingReservation.title}» رزرو بشه یا نه.\n\nبرای تأیید بنویس «بله» و برای لغو بنویس «نه».`,
      });

      return;
    }


    if (isReservationRequest(userMessage)) {
      if (!selectedCourse) {
        addMessage({
          sender: "bot",
          text: "برای رزرو، ابتدا یکی از دوره‌های معرفی‌شده رو انتخاب کن.",
        });

        return;
      }

      setPendingReservation(selectedCourse);

      addMessage({
        sender: "bot",
        text: `آیا مطمئنی که می‌خوای دوره «${selectedCourse.title}» رو رزرو کنی؟\n\nبرای تأیید بنویس «بله» و برای انصراف بنویس «نه».`,
      });

      return;
    }


    if (isCourseRequest(userMessage)) {
      if (isCoursesLoading) {
        addMessage({
          sender: "bot",
          text: "در حال دریافت فهرست دوره‌ها هستم. لطفاً کمی صبر کن.",
        });

        return;
      }

      const results = findMatchingCourses(userMessage);

      await sendTextToAI(userMessage, history, results);
      return;
    }


    await sendTextToAI(userMessage, history);
  };

  const handleSelectCourse = (course) => {
    setSelectedCourse(course);

    addMessage({
      sender: "bot",
      text: `دوره «${course.title}» انتخاب شد. هر زمان خواستی می‌تونی بگی «این دوره رو رزرو کن».`,
    });
  };

  const handleImageFile = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      e.target.value = "";
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));

    e.target.value = "";
  };

  const removeImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setSelectedImage(null);
    setImagePreview("");
  };

  const sendImageToAI = async () => {
    if (!selectedImage || isLoading) return;

    const currentImage = selectedImage;
    const currentImageUrl = imagePreview;
    const userQuestion = message.trim();
    const history = createHistory(messages);

    addMessage({
      sender: "user",
      text: userQuestion,
      imageUrl: currentImageUrl,
      hasImage: true,
    });

    setMessage("");
    setSelectedImage(null);
    setImagePreview("");
    setIsLoading(true);

    try {
      const formData = new FormData();

      formData.append("image", currentImage);
      formData.append("message", userQuestion);
      formData.append("history", JSON.stringify(history));

      const response = await fetch(`${API_URL}/image`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "تحلیل تصویر ناموفق بود.");
      }

      addMessage({
        sender: "bot",
        text: data.reply,
      });
    } catch (error) {
      console.error("Image Error:", error);

      addMessage({
        sender: "bot",
        text: "تحلیل تصویر با مشکل مواجه شد. لطفاً دوباره تلاش کن.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const processAudio = async (audioBlob) => {
    if (!audioBlob || !audioBlob.size || isLoading) return;

    const history = createHistory(messages);
    const audioUrl = URL.createObjectURL(audioBlob);
    const audioMessageId = createMessageId();

    setMessages((prev) => [
      ...prev,
      {
        id: audioMessageId,
        sender: "user",
        audioUrl,
        hasAudio: true,
        text: "در حال تبدیل ویس به متن...",
      },
    ]);

    setIsLoading(true);

    try {
      const formData = new FormData();

      formData.append("audio", audioBlob, "voice.webm");

      const response = await fetch(`${API_URL}/transcribe`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "تبدیل ویس ناموفق بود.");
      }

      const transcript = data.transcript?.trim();

      if (!transcript) {
        throw new Error("متنی از فایل صوتی تشخیص داده نشد.");
      }

      setMessages((prev) =>
        prev.map((item) =>
          item.id === audioMessageId
            ? { ...item, text: transcript }
            : item
        )
      );

      await sendTextToAI(transcript, history);
    } catch (error) {
      console.error("Audio Error:", error);

      setMessages((prev) =>
        prev.map((item) =>
          item.id === audioMessageId
            ? {
                ...item,
                text: "تبدیل ویس به متن ناموفق بود.",
              }
            : item
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("ضبط صدا در این مرورگر پشتیبانی نمی‌شود.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      streamRef.current = stream;

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      const audioChunks = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunks.push(event.data);
        }
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, {
          type: recorder.mimeType || "audio/webm",
        });

        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;

        processAudio(audioBlob);
      };

      recorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error("Microphone Error:", error);

      alert(
        "دسترسی به میکروفون امکان‌پذیر نیست. لطفاً مجوز میکروفون را بررسی کن."
      );
    }
  };

  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "recording"
    ) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleAudioFile = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("audio/")) {
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      e.target.value = "";
      return;
    }

    if (!isLoading) {
      processAudio(file);
    }

    e.target.value = "";
  };

  const startNewChat = () => {
    if (isLoading || isRecording || isReserving) return;

    setIsNewChatModalOpen(true);
  };

  const confirmNewChat = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setMessages([]);
    setMessage("");
    setSelectedImage(null);
    setImagePreview("");
    setSelectedCourse(null);
    setPendingReservation(null);
    setIsNewChatModalOpen(false);
  };

  const suggestions = [
    "برای یادگیری React چه دوره‌هایی دارید؟",
    "دوره‌های برنامه‌نویسی رو معرفی کن.",
    "برای پروژه‌ام چه مهارتی یاد بگیرم؟",
  ];

  return (
    <div
      dir={isEnglish ? "ltr" : "rtl"}
      className={`fixed bottom-40 z-[5000] ${
        isEnglish ? "left-4" : "right-0"
      }`}
    >
      {isOpen && (
        <div
          className={`mb-0 flex h-[min(65vh,520px)] w-[calc(100vw-2rem)] max-w-[450px] flex-col overflow-hidden rounded-2xl border border-neutral-stroke bg-background-carts shadow-2xl sm:w-[550px] ${
            isEnglish ? "ml-15" : "mr-15"
          }`}
        >

          <div className="flex shrink-0 items-center justify-between bg-primary-default px-4 py-4 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <Sparkles size={23} />
              </div>

              <div className="min-w-0">
                <h3 className="truncate font-bold">
                  دستیار هوشمند Nullbyte
                </h3>

                <div className="mt-1 flex items-center gap-1.5 text-xs text-white/80">
                  <span className="h-2 w-2 rounded-full bg-green-300" />
                  همیشه آماده پاسخگویی
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={startNewChat}
                disabled={isLoading || isRecording || isReserving}
                title="گفتگوی جدید"
                className="rounded-lg p-2 transition hover:bg-white/15 disabled:opacity-40"
              >
                <Plus size={20} />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="بستن چت"
                className="rounded-lg p-2 transition hover:bg-white/15"
              >
                <X size={21} />
              </button>
            </div>
          </div>


          <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto bg-layout-background p-4 text-sm">
            {messages.length === 0 && (
              <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-default/10 text-primary-default">
                  <Sparkles size={32} />
                </div>

                <h3 className="mb-2 text-lg font-bold text-text">
                  سلام! خوش اومدی 👋
                </h3>

                <p className="mb-6 max-w-[280px] leading-7 text-text-neutral">
                  من دستیار هوشمند Nullbyte هستم. هر سؤالی داری بپرس تا با هم حلش کنیم.
                </p>

                <div className="flex w-full flex-col gap-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setMessage(suggestion)}
                      className="w-full rounded-xl border border-neutral-stroke bg-background-carts p-3 text-right text-text transition hover:border-primary-default hover:bg-primary-default/5"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((item) => (
              <div
                key={item.id}
                className={`flex w-full min-w-0 ${
                  item.sender === "user" ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`min-w-0 max-w-[92%] overflow-hidden rounded-2xl px-4 py-3 leading-7 ${
                    item.sender === "user"
                      ? "rounded-tr-sm bg-primary-default text-white"
                      : "rounded-tl-sm border border-neutral-stroke bg-background-carts text-text shadow-sm"
                  }`}
                >
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt="تصویر ارسال‌شده"
                      className="mb-2 max-h-56 max-w-full rounded-xl object-contain"
                    />
                  )}

                  {item.hasImage && !item.imageUrl && (
                    <div className="mb-2 flex items-center gap-2 rounded-lg bg-black/5 p-2 text-xs">
                      <ImagePlus size={17} />
                      تصویر ارسال‌شده
                    </div>
                  )}

                  {item.audioUrl && (
                    <audio
                      controls
                      src={item.audioUrl}
                      className="mb-2 max-w-full"
                    />
                  )}

                  {item.hasAudio && !item.audioUrl && (
                    <div className="mb-2 flex items-center gap-2 text-xs opacity-80">
                      <Mic size={16} />
                      پیام صوتی
                    </div>
                  )}

                  {item.text && (
                    <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
                      {item.text}
                    </p>
                  )}


                  {item.courseResults?.length > 0 && (
                    <div className="mt-3 flex w-full flex-col gap-3">
                      {item.courseResults.map((course) => (
                        <div
                          key={course.courseId}
                          className="overflow-hidden rounded-xl bg-layout-background text-text shadow-md"
                        >
                          <img
                            src="/images/1001Rec.png"
                            alt={course.title}
                            className="h-36 w-full object-cover"
                          />

                          <div className="p-3">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-bold leading-6">
                                {course.title}
                              </h4>

                              <BookOpen
                                size={18}
                                className="shrink-0 text-primary-default"
                              />
                            </div>

                            <p className="mt-2 line-clamp-3 text-xs leading-6 text-text-neutral">
                              {course.miniDescribe ||
                                course.describe ||
                                "توضیحی برای این دوره ثبت نشده است."}
                            </p>

                            <div className="mt-3 flex flex-col gap-2 text-xs text-text-neutral">
                              {course.teacherName && (
                                <div className="flex items-center gap-2">
                                  <UserRound
                                    size={15}
                                    className="text-primary-default"
                                  />
                                  <span>
                                    مدرس: {course.teacherName}
                                  </span>
                                </div>
                              )}

                              <div className="flex items-center gap-2">
                                <CalendarDays
                                  size={15}
                                  className="text-primary-default"
                                />
                                <span>
                                  شروع: {formatDate(course.startTime)}
                                </span>
                              </div>

                              {course.levelName && (
                                <span>
                                  سطح: {course.levelName}
                                </span>
                              )}

                              <span>
                                هزینه: {formatPrice(course.cost)}
                              </span>
                            </div>

                            {course.technologyList && (
                              <p className="mt-2 text-xs leading-6 text-text-neutral">
                                سرفصل‌ها و تکنولوژی‌ها:{" "}
                                {course.technologyList}
                              </p>
                            )}

                            <div className="mt-4 flex flex-col gap-2">
                              <button
                                type="button"
                                onClick={() => handleSelectCourse(course)}
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-default px-3 py-2 text-sm font-semibold text-white transition hover:bg-primary-hover"
                              >
                                <CheckCircle2 size={17} />
                                انتخاب این دوره
                              </button>

                              <a
                                href={`/course/${course.courseId}`}
                                className="w-full rounded-lg bg-primary-default/10 px-3 py-2 text-center text-sm font-medium text-primary-default transition hover:bg-primary-default/20"
                              >
                                مشاهده جزئیات دوره
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-end">
                <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-neutral-stroke bg-background-carts px-4 py-3 text-text shadow-sm">
                  <LoaderCircle
                    size={17}
                    className="animate-spin text-primary-default"
                  />
                  <span>در حال پاسخگویی...</span>
                </div>
              </div>
            )}

            {isReserving && (
              <div className="flex justify-end">
                <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-neutral-stroke bg-background-carts px-4 py-3 text-text shadow-sm">
                  <LoaderCircle
                    size={17}
                    className="animate-spin text-primary-default"
                  />
                  <span>در حال ثبت رزرو...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>


          <form
            onSubmit={sendMessage}
            className="flex shrink-0 flex-col gap-3 border-t border-neutral-stroke bg-background-carts p-3"
          >
            {imagePreview && (
              <div className="relative w-fit">
                <img
                  src={imagePreview}
                  alt="پیش‌نمایش تصویر"
                  className="h-20 w-20 rounded-xl border border-neutral-stroke object-cover"
                />

                <button
                  type="button"
                  onClick={removeImage}
                  title="حذف تصویر"
                  className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white shadow"
                >
                  <X size={14} />
                </button>
              </div>
            )}

            <div className="flex min-w-0 items-center gap-1.5 rounded-xl border border-neutral-stroke bg-layout-background p-1.5 transition focus-within:border-primary-default">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  selectedImage
                    ? "درباره تصویر سؤال کن..."
                    : pendingReservation
                      ? "برای تأیید بنویس بله یا نه..."
                      : "پیامت رو بنویس..."
                }
                disabled={isLoading || isRecording || isReserving}
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-text outline-none placeholder:text-text-neutral"
              />

              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={handleAudioFile}
              />

              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageFile}
              />

              <button
                type="button"
                disabled={isLoading || isRecording}
                onClick={() => fileInputRef.current?.click()}
                title="انتخاب فایل صوتی"
                className="shrink-0 rounded-lg p-2 text-text-neutral transition hover:bg-background-carts hover:text-primary-default disabled:opacity-40"
              >
                <Paperclip size={19} />
              </button>

              <button
                type="button"
                disabled={isLoading || isRecording || !!selectedImage}
                onClick={() => imageInputRef.current?.click()}
                title="ارسال تصویر"
                className="shrink-0 rounded-lg p-2 text-text-neutral transition hover:bg-background-carts hover:text-primary-default disabled:opacity-40"
              >
                <ImagePlus size={19} />
              </button>

              <button
                type="button"
                disabled={isLoading}
                onClick={isRecording ? stopRecording : startRecording}
                title={isRecording ? "توقف ضبط" : "ضبط ویس"}
                className={`shrink-0 rounded-lg p-2 text-white transition disabled:opacity-40 ${
                  isRecording
                    ? "bg-red-500 hover:bg-red-600"
                    : "bg-primary-default hover:bg-primary-hover"
                }`}
              >
                {isRecording ? (
                  <Square size={19} />
                ) : (
                  <Mic size={19} />
                )}
              </button>

              <button
                type="submit"
                disabled={
                  isLoading ||
                  isRecording ||
                  isReserving ||
                  (!message.trim() && !selectedImage)
                }
                title="ارسال پیام"
                className="shrink-0 rounded-lg bg-primary-default p-2 text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={19} />
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 px-1 text-[10px] text-text-neutral">
              <span>دستیار هوشمند Nullbyte</span>
              <span>ذخیره خودکار گفتگو</span>
            </div>
          </form>
        </div>
      )}


      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "بستن دستیار" : "باز کردن دستیار"}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-default text-white shadow-xl transition hover:scale-105 hover:bg-primary-hover"
      >
        {isOpen ? <X size={26} /> : <MessageCircle size={26} />}
      </button>


      {isNewChatModalOpen && (
        <div
          className="fixed inset-0 z-[6000] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => setIsNewChatModalOpen(false)}
        >
          <div
            dir={isEnglish ? "ltr" : "rtl"}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[380px] overflow-hidden rounded-3xl border border-neutral-stroke bg-background-carts shadow-2xl"
          >
            <div className="relative flex flex-col items-center px-6 pb-6 pt-8 text-center">
              <button
                type="button"
                onClick={() => setIsNewChatModalOpen(false)}
                className="absolute right-4 top-4 rounded-xl p-2 text-text-neutral transition hover:bg-layout-background hover:text-text"
                aria-label="بستن"
              >
                <X size={19} />
              </button>

              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-default/10 text-primary-default">
                <MessageSquarePlus size={31} />
              </div>

              <h3 className="mb-2 text-lg font-bold text-text">
                گفتگوی تازه شروع کنیم؟
              </h3>

              <p className="max-w-[290px] text-sm leading-7 text-text-neutral">
                با شروع گفتگوی جدید، پیام‌های گفتگوی فعلی پاک می‌شوند و می‌توانی یک موضوع تازه را شروع کنی.
              </p>

              <div className="mt-7 flex w-full flex-col gap-2.5">
                <button
                  type="button"
                  onClick={confirmNewChat}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-default px-4 py-3 font-semibold text-white shadow-md shadow-primary-default/20 transition hover:bg-primary-hover"
                >
                  <MessageSquarePlus size={18} />
                  شروع گفتگوی جدید
                </button>

                <button
                  type="button"
                  onClick={() => setIsNewChatModalOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-stroke bg-layout-background px-4 py-3 font-medium text-text transition hover:bg-background-carts"
                >
                  <ArrowLeft size={17} />
                  انصراف
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 border-t border-neutral-stroke bg-layout-background px-4 py-3 text-xs text-text-neutral">
              <Sparkles size={14} className="text-primary-default" />
              دستیار هوشمند Nullbyte
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatBot;
