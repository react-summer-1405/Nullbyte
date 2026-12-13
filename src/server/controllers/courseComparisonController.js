
import { generateAIResponse } from "../services/cloudflareService.js";

const cleanText = (value, maxLength = 1000) => {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
};

const getRate = (course) => {
  const rate = course?.courseRate ?? course?.currentRate;

  if (typeof rate === "object" && rate !== null) {
    return rate.avg ?? rate.average ?? null;
  }

  return rate ?? null;
};

const cleanCourse = (course) => {
  if (!course || typeof course !== "object" || Array.isArray(course)) {
    return null;
  }

  const technologies = Array.isArray(course.courseTech)
    ? course.courseTech
        .slice(0, 20)
        .map((item) => cleanText(item?.tech?.techName, 100))
        .filter(Boolean)
    : [];

  return {
    title: cleanText(course.title, 150),
    description: cleanText(course.describe, 1500),
    cost: course.cost ?? null,
    teacherName: cleanText(course.teacherName, 150),
    level: cleanText(course.courseLevelName, 100),
    status: cleanText(
      course.courseStatusName || course.statusName,
      100
    ),
    capacity: course.capacity ?? null,
    studentCount: course.studentCount ?? null,
    rating: getRate(course),
    startTime: cleanText(course.startTime, 50),
    endTime: cleanText(course.endTime, 50),
    technologies,
    likeCount: course.likeCount ?? null,
    dislikeCount: course.dissLikeCount ?? null,
  };
};

const extractJSON = (response) => {
  if (typeof response !== "string" || !response.trim()) {
    throw new Error("AI returned an empty response.");
  }

  const cleaned = response
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("AI response does not contain valid JSON.");
  }

  return JSON.parse(cleaned.slice(start, end + 1));
};

const parseAnalysis = (response) => {
  const parsed = extractJSON(response);

  if (
    typeof parsed.introduction !== "string" ||
    !Array.isArray(parsed.details) ||
    !Array.isArray(parsed.firstAdvantages) ||
    !Array.isArray(parsed.secondAdvantages) ||
    typeof parsed.conclusion !== "string"
  ) {
    throw new Error("AI response structure is invalid.");
  }

  return {
    introduction: cleanText(parsed.introduction, 1500),

    details: parsed.details
      .filter((item) => typeof item === "string")
      .slice(0, 8)
      .map((item) => cleanText(item, 700)),

    firstAdvantages: parsed.firstAdvantages
      .filter((item) => typeof item === "string")
      .slice(0, 6)
      .map((item) => cleanText(item, 500)),

    secondAdvantages: parsed.secondAdvantages
      .filter((item) => typeof item === "string")
      .slice(0, 6)
      .map((item) => cleanText(item, 500)),

    conclusion: cleanText(parsed.conclusion, 1500),
  };
};

export async function courseComparisonController(req, res) {
  try {
    const { firstCourse, secondCourse } = req.body || {};

    const first = cleanCourse(firstCourse);
    const second = cleanCourse(secondCourse);

    if (!first || !second || !first.title || !second.title) {
      return res.status(400).json({
        success: false,
        message: "اطلاعات هر دو دوره باید معتبر باشد.",
      });
    }

    const systemPrompt = `
تو مشاور حرفه‌ای آموزش برنامه‌نویسی در پلتفرم Nullbyte هستی.

وظیفه تو مقایسه دقیق، بی‌طرفانه و کاربردی دو دوره آموزشی است.

قوانین تحلیل:
- تمام تحلیل‌ها باید فقط بر اساس اطلاعات ورودی باشند.
- هیچ اطلاعاتی درباره دوره‌ها، مدرس‌ها یا تکنولوژی‌ها حدس نزن.
- اگر اطلاعات یک معیار موجود نیست، صادقانه به نبود اطلاعات اشاره کن.
- قیمت، سطح، مدرس، ظرفیت، تعداد دانشجو، امتیاز و تکنولوژی‌ها را بررسی کن.
- مزیت هر دوره را جداگانه و بر اساس داده‌های واقعی توضیح بده.
- صرفاً به دلیل قیمت کمتر یا تعداد دانشجوی بیشتر، یک دوره را برنده اعلام نکن.
- با توجه به هدف و نیازهای عمومی یک دانشجو، نتیجه‌گیری کاربردی ارائه بده.
- اگر برتری قطعی وجود ندارد، این موضوع را صریح بیان کن.
- متن‌ها فارسی، روان، مفصل و کاربردی باشند.
- از تکرار و جملات کلیشه‌ای خودداری کن.

قوانین استفاده از آیکون:
- در ابتدای تمام توضیحات از Emoji مناسب و مرتبط استفاده کن.
- introduction با آیکون 🔍 شروع شود.
- هر عضو details با آیکون متناسب با موضوع خودش شروع شود.
- برای قیمت از 💰 استفاده کن.
- برای مدرس و آموزش از 👨‍🏫 یا 🎓 استفاده کن.
- برای سطح آموزشی از 📚 استفاده کن.
- برای ظرفیت و تعداد دانشجو از 👥 استفاده کن.
- برای امتیاز دوره از ⭐ استفاده کن.
- برای تکنولوژی‌ها از 💻 استفاده کن.
- برای مزایای دوره اول و دوم از آیکون‌هایی مثل ✅، 🚀 و 💎 استفاده کن.
- conclusion با آیکون 💡 شروع شود.
- آیکون‌ها باید متناسب با مفهوم توضیح باشند.
- از آیکون‌های تکراری و غیرمرتبط تا حد امکان خودداری کن.
- آیکون باید داخل مقدار متنی هر فیلد قرار بگیرد، نه به‌عنوان کلید جداگانه JSON.
- هیچ توضیحی را بدون آیکون در ابتدای متن باقی نگذار.

قوانین خروجی:
- پاسخ فقط JSON معتبر باشد.
- هیچ متن یا Markdown خارج از JSON ننویس.
- تمام پنج فیلد الزامی باشند.
- آرایه‌ها می‌توانند خالی باشند، اما باید آرایه باقی بمانند.
- تمام مقادیر متنی باید فارسی باشند.
- از ساختار JSON دقیقاً مطابق نمونه زیر استفاده کن.

ساختار اجباری پاسخ:

{
  "introduction": "🔍 معرفی کلی و جمع‌بندی اولیه تفاوت دو دوره",
  "details": [
    "💰 مقایسه قیمت و ارزش خرید",
    "📚 مقایسه سطح و محتوای آموزشی",
    "👨‍🏫 مقایسه مدرس و سایر مشخصات مهم",
    "💻 بررسی تکنولوژی‌های آموزشی"
  ],
  "firstAdvantages": [
    "✅ نقطه قوت واقعی دوره اول همراه با دلیل"
  ],
  "secondAdvantages": [
    "🚀 نقطه قوت واقعی دوره دوم همراه با دلیل"
  ],
  "conclusion": "💡 نتیجه‌گیری نهایی و توضیح اینکه هر دوره برای چه نوع دانشجویی مناسب‌تر است."
}

تمام پنج فیلد باید وجود داشته باشند.
آرایه‌ها می‌توانند خالی باشند، اما باید آرایه باقی بمانند.
`;

    const userPrompt = `
دوره اول:
${JSON.stringify(first, null, 2)}

دوره دوم:
${JSON.stringify(second, null, 2)}

این دو دوره را با دقت مقایسه کن.

موارد زیر را بررسی کن:
- تفاوت قیمت و ارزش خرید
- سطح و وضعیت آموزشی
- مشخصات مدرس
- ظرفیت و تعداد دانشجویان
- امتیاز ثبت‌شده
- تکنولوژی‌های مورد استفاده
- مزایا و محدودیت‌های هر دوره

در پایان مشخص کن انتخاب هر دوره برای چه فردی منطقی‌تر است.

در ابتدای تک‌تک توضیحات از آیکون مناسب استفاده کن.

فقط JSON معتبر برگردان.
`;

    console.log("Course Comparison: Sending request to Cloudflare AI...");

    const response = await generateAIResponse(
      [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
      {
        temperature: 0.2,
        max_completion_tokens: 2500,
        chat_template_kwargs: {
          enable_thinking: false,
        },
        response_format: {
          type: "json_object",
        },
      }
    );

    const analysis = parseAnalysis(response);

    console.log("Course Comparison: Analysis completed successfully.");

    return res.status(200).json({
      success: true,
      analysis,
      source: "cloudflare-ai",
    });
  } catch (error) {
    console.error("Course Comparison Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: "دریافت تحلیل مقایسه دوره‌ها با مشکل مواجه شد.",
      error:
        process.env.NODE_ENV === "development"
          ? error.message
          : undefined,
    });
  }
}
