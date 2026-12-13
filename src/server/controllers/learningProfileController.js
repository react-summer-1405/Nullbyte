
import { generateAIResponse } from "../services/cloudflareService.js";

const allowedAnswers = {
  level: ["beginner", "basic", "intermediate", "advanced"],
  field: ["web", "frontend", "backend", "mobile", "ai", "any"],
  goal: ["job", "skill", "project", "learning"],
  time: ["low", "medium", "high", "veryHigh"],
  budget: ["free", "low", "medium", "high", "any"],
};

const cleanText = (value, maxLength = 500) => {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
};

function validateAnswers(answers) {
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
    return false;
  }

  return Object.entries(allowedAnswers).every(([key, allowedValues]) =>
    allowedValues.includes(answers[key]),
  );
}

function cleanCourses(courses) {
  if (!Array.isArray(courses)) return [];

  return courses
    .slice(0, 6)
    .map((course, index) => ({
      id: index + 1,
      title: cleanText(course?.title, 150),
      teacherName: cleanText(course?.teacherName, 100),
      levelName: cleanText(course?.levelName, 100),
      technologyList: cleanText(course?.technologyList, 300),
      cost: Number(course?.cost) || 0,
      recommendationReasons: Array.isArray(
        course?.recommendationReasons,
      )
        ? course.recommendationReasons
            .slice(0, 5)
            .map((reason) => cleanText(reason, 150))
            .filter(Boolean)
        : [],
    }))
    .filter((course) => course.title.length >= 3);
}

function extractJSON(response) {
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
    console.error("AI response does not contain JSON.");
    throw new Error("AI response does not contain valid JSON.");
  }

  try {
    return JSON.parse(cleaned.slice(start, end + 1));
  } catch (error) {
    console.error("AI JSON Parse Error:", error.message);
    throw new Error("AI returned invalid JSON.");
  }
}

function parseAIResponse(response) {
  const parsed = extractJSON(response);

  const requiredFields = [
    "summary",
    "strengths",
    "growthAreas",
    "learningPath",
    "goalDescription",
    "timeDescription",
    "priorityCourse",
    "coursePriorities",
    "finalRecommendation",
  ];

  const missingFields = requiredFields.filter(
    (field) => parsed[field] === undefined || parsed[field] === null,
  );

  if (missingFields.length > 0) {
    console.error("AI Missing Fields:", missingFields);
    throw new Error(
      `AI response is missing fields: ${missingFields.join(", ")}`,
    );
  }

  if (
    typeof parsed.summary !== "string" ||
    !Array.isArray(parsed.strengths) ||
    !Array.isArray(parsed.growthAreas) ||
    !Array.isArray(parsed.learningPath) ||
    typeof parsed.goalDescription !== "string" ||
    typeof parsed.timeDescription !== "string" ||
    typeof parsed.priorityCourse !== "object" ||
    !Array.isArray(parsed.coursePriorities) ||
    typeof parsed.finalRecommendation !== "string"
  ) {
    throw new Error("AI response structure is invalid.");
  }

  return {
    summary: cleanText(parsed.summary, 2000),

    strengths: parsed.strengths
      .filter((item) => typeof item === "string")
      .slice(0, 6)
      .map((item) => cleanText(item, 400)),

    growthAreas: parsed.growthAreas
      .filter((item) => typeof item === "string")
      .slice(0, 6)
      .map((item) => cleanText(item, 400)),

    learningPath: parsed.learningPath
      .filter((item) => typeof item === "string")
      .slice(0, 8)
      .map((item) => cleanText(item, 500)),

    goalDescription: cleanText(parsed.goalDescription, 1000),

    timeDescription: cleanText(parsed.timeDescription, 1000),

    priorityCourse: {
      title: cleanText(parsed.priorityCourse.title, 150),
      reason: cleanText(parsed.priorityCourse.reason, 700),
      whyFirst: cleanText(parsed.priorityCourse.whyFirst, 700),
    },

    coursePriorities: parsed.coursePriorities
      .filter((item) => item && typeof item === "object")
      .slice(0, 6)
      .map((item) => ({
        title: cleanText(item.title, 150),
        priority: cleanText(item.priority, 50),
        reason: cleanText(item.reason, 500),
        prerequisite: cleanText(item.prerequisite, 400),
      })),

    finalRecommendation: cleanText(parsed.finalRecommendation, 1200),
  };
}

export async function learningProfileController(req, res) {
  try {
    const { answers, courses } = req.body || {};

    if (!validateAnswers(answers)) {
      return res.status(400).json({
        success: false,
        message: "پاسخ‌های پرسشنامه معتبر نیستند.",
      });
    }

    const safeCourses = cleanCourses(courses);

    const systemPrompt = `
تو مشاور ارشد یادگیری برنامه‌نویسی و طراحی مسیر شغلی در پلتفرم Nullbyte هستی.

وظیفه تو ارائه یک تحلیل دقیق، حرفه‌ای، مفصل و کاملاً شخصی‌سازی‌شده از وضعیت یادگیری کاربر است.

قوانین اصلی:
- تمام تحلیل‌ها باید بر اساس پاسخ‌های واقعی کاربر باشند.
- درباره توانایی‌های کاربر اغراق نکن.
- سطح کاربر را دقیق در نظر بگیر.
- پیشنهادها باید با هدف، زمان آزاد و بودجه کاربر هماهنگ باشند.
- فقط از دوره‌های موجود در اطلاعات ارسالی استفاده کن.
- هرگز عنوان دوره، مدرس یا مشخصات دوره را حدس نزن.
- اگر دوره مناسبی وجود ندارد، صادقانه اعلام کن و مسیر عمومی پیشنهاد بده.
- دوره پولی را برای کاربر با بودجه رایگان به عنوان گزینه قابل خرید معرفی نکن.
- اگر کاربر مبتدی است، دوره‌های پیشرفته را در اولویت اول قرار نده.
- دوره‌ها را بر اساس پیش‌نیازها و ترتیب منطقی یادگیری مرتب کن.
- تحلیل باید مفصل، کاربردی و دارای توضیحات واقعی باشد.
- از جملات کلیشه‌ای و تکراری خودداری کن.
- تمام متن‌ها فارسی و روان باشند.
- پاسخ فقط JSON معتبر باشد.
- هیچ Markdown یا متنی بیرون از JSON ننویس.
- از ایموجی مناسب در ابتدای توضیحات هر بخش استفاده کن.

قواعد اولویت‌بندی دوره‌ها:
1. ارتباط دوره با هدف اصلی کاربر.
2. تناسب سطح دوره با سطح فعلی کاربر.
3. نیاز به پیش‌نیاز و ترتیب منطقی یادگیری.
4. تناسب با حوزه مورد علاقه کاربر.
5. تناسب با بودجه کاربر.
6. میزان کاربردی بودن دوره برای هدف نهایی.

اگر چند دوره مناسب هستند، مشخص کن کدام را اول شروع کند و چرا.
اگر دوره‌ای پیش‌نیاز دوره دیگر است، ترتیب آن‌ها را رعایت کن.
اگر دوره‌ای با سطح کاربر تناسب ندارد، آن را در اولویت پایین‌تر قرار بده.

ساختار اجباری JSON:

{
  "summary": "🎯 تحلیل جامع پروفایل یادگیری کاربر شامل سطح فعلی، حوزه مورد علاقه، وضعیت مهارتی و ارزیابی کلی شرایط او. حداقل چند جمله کامل و کاربردی.",
  "strengths": [
    "💪 توضیح کامل نقطه قوت اول و دلیل اهمیت آن",
    "✨ توضیح کامل نقطه قوت دوم"
  ],
  "growthAreas": [
    "🌱 توضیح زمینه قابل پیشرفت اول همراه با پیشنهاد بهبود",
    "📌 توضیح زمینه قابل پیشرفت دوم همراه با راهکار"
  ],
  "learningPath": [
    "🟢 مرحله اول: توضیح دقیق اقدام و مهارتی که باید یاد گرفته شود",
    "🔵 مرحله دوم: توضیح ادامه مسیر",
    "🟣 مرحله سوم: توضیح مرحله بعد"
  ],
  "goalDescription": "🚀 تحلیل هدف کاربر و توضیح اینکه چه مهارت‌هایی برای رسیدن به آن نیاز دارد.",
  "timeDescription": "⏱️ برنامه پیشنهادی متناسب با زمان آزاد کاربر، همراه با پیشنهاد نحوه تقسیم زمان.",
  "priorityCourse": {
    "title": "عنوان دقیق دوره اولویت اول از فهرست دوره‌ها",
    "reason": "🥇 دلیل انتخاب این دوره و تناسب آن با شرایط کاربر",
    "whyFirst": "توضیح اینکه چرا بهتر است این دوره قبل از سایر دوره‌ها گذرانده شود."
  },
  "coursePriorities": [
    {
      "title": "عنوان دقیق دوره",
      "priority": "اولویت اول",
      "reason": "توضیح دلیل این رتبه‌بندی",
      "prerequisite": "پیش‌نیاز دوره یا توضیح اینکه پیش‌نیاز خاصی لازم نیست"
    }
  ],
  "finalRecommendation": "🎯 توصیه نهایی مفصل و کاربردی برای شروع مسیر یادگیری، اشتباهاتی که باید از آن‌ها دوری کند و اولین اقدام پیشنهادی."
}

نکته:
اگر هیچ دوره مناسبی وجود ندارد:
- priorityCourse.title را خالی قرار بده.
- دلیل انتخاب را توضیح بده.
- coursePriorities را آرایه خالی برگردان.
- یک مسیر یادگیری عمومی و منطقی پیشنهاد بده.
`;

    const userPrompt = `
پاسخ‌های پرسشنامه کاربر:

${JSON.stringify(answers, null, 2)}

فهرست دوره‌های معتبر پیشنهادی Nullbyte:

${JSON.stringify(safeCourses, null, 2)}

اکنون تحلیل را با رعایت تمام قوانین انجام بده.

توجه ویژه:
- کاربر باید دقیقاً بداند از کدام دوره شروع کند.
- اولویت اول را با دلیل روشن مشخص کن.
- تمام دوره‌های مناسب را به ترتیب اولویت مرتب کن.
- اگر دوره‌ای پیش‌نیاز دارد، ترتیب منطقی را رعایت کن.
- دوره نامرتبط را صرفاً برای پر کردن فهرست پیشنهاد نده.
- برای هر نقطه قوت و زمینه قابل پیشرفت توضیح بده چرا اهمیت دارد.
- مسیر یادگیری باید مرحله‌به‌مرحله و قابل اجرا باشد.
- برای زمان آزاد کم، برنامه واقع‌بینانه و کم‌فشار پیشنهاد بده.
- اطلاعات دوره‌ها را دقیقاً از فهرست ورودی استخراج کن.
- اگر اطلاعاتی در دسترس نیست، آن را حدس نزن.

فقط JSON معتبر برگردان.
`;

    console.log("Learning Profile: Sending request to Cloudflare AI...");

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
        max_completion_tokens: 4096,
        chat_template_kwargs: {
          enable_thinking: false,
        },
        response_format: {
          type: "json_object",
        },
      },
    );

    console.log("Learning Profile: AI response received.");

    const analysis = parseAIResponse(response);

    console.log("Learning Profile: Analysis completed successfully.");

    return res.status(200).json({
      success: true,
      analysis,
      source: "cloudflare-ai",
    });
  } catch (error) {
    console.error("Learning Profile Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: "دریافت تحلیل هوش مصنوعی با مشکل مواجه شد.",
      error:
        process.env.NODE_ENV === "development"
          ? error.message
          : undefined,
    });
  }
}
