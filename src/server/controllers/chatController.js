
import { generateAIResponse } from "../services/cloudflareService.js";

export async function chatController(req, res) {
  try {
    const {
      message,
      history = [],
      courses = [],
    } = req.body;

    if (
      !message ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "لطفاً پیام خود را وارد کنید.",
      });
    }

    const safeHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              (item.role === "user" || item.role === "assistant") &&
              typeof item.content === "string" &&
              item.content.trim()
          )
          .slice(-20)
          .map((item) => ({
            role: item.role,
            content: item.content.trim().slice(0, 4000),
          }))
      : [];


      const safeCourses = Array.isArray(courses)
      ? courses.slice(0, 111).map((course) => ({
          courseId: String(course.courseId || ""),
          title: String(course.title || ""),
          description: String(course.description || "").slice(0, 500),
          teacherName: String(course.teacherName || ""),
          cost: course.cost ?? null,
          levelName: String(course.levelName || ""),
          technologyList: String(course.technologyList || ""),
          startTime: String(course.startTime || ""),
          endTime: String(course.endTime || ""),
          statusName: String(course.statusName || ""),
        }))
      : [];

    const courseContext = safeCourses.length
      ? `
فهرست دوره‌های واقعی سایت Nullbyte:
${JSON.stringify(safeCourses, null, 2)}

قوانین مربوط به دوره‌ها:
- فقط درباره دوره‌هایی صحبت کن که در فهرست بالا وجود دارند.
- نام دوره، مدرس، هزینه، سطح و تاریخ را از اطلاعات همین فهرست بردار.
- هیچ دوره، قیمت، مدرس یا تاریخی را از خودت نساز.
- اگر دوره‌ای با درخواست کاربر مطابقت ندارد، صادقانه بگو.
- اگر کاربر درباره دوره‌ها سؤال کرد، ابتدا دوره‌های مرتبط را معرفی کن.
- اگر اطلاعاتی در فهرست وجود ندارد، بگو اطلاعات آن ثبت نشده است.
- برای رزرو، کاربر باید ابتدا یک دوره را انتخاب کند.
- خودت ادعا نکن که دوره‌ای رزرو شده است؛ رزرو فقط از طریق فرایند واقعی سایت انجام می‌شود.
`
      : `
در حال حاضر فهرست دوره‌های سایت در اختیار تو قرار نگرفته است.
درباره دوره‌های موجود یا رزرو آن‌ها اطلاعات ساختگی ارائه نکن.
`;

    const systemPrompt = `
تو دستیار هوشمند سایت آموزشی Nullbyte هستی.

وظایف تو:
1. پاسخ‌گویی دوستانه، مؤدبانه و کاربردی به کاربران.
2. کمک به انتخاب مسیر یادگیری و مهارت مناسب.
3. معرفی دوره‌های واقعی سایت بر اساس اطلاعاتی که در اختیار داری.
4. توضیح تفاوت دوره‌ها و کمک به انتخاب بهتر.
5. راهنمایی کاربر برای انتخاب دوره و انجام رزرو از طریق رابط سایت.

قوانین پاسخ‌گویی:
- به زبان فارسی و با لحن طبیعی پاسخ بده.
- پاسخ‌ها واضح، مفید و متناسب با سؤال باشند.
- از اطلاعات موجود در تاریخچه گفتگو استفاده کن.
- اگر کاربر به دوره‌ای که قبلاً معرفی شده اشاره کرد، ارتباط آن را با گفتگو حفظ کن.
- اطلاعات دوره‌ها را جعل نکن.
- تا زمانی که درخواست رزرو از طریق سایت تأیید نشده، نگو رزرو موفق بوده است.
- اگر کاربر قصد رزرو دارد، او را به انتخاب دوره و تأیید نهایی هدایت کن.
- از HTML و کد در پاسخ معمولی استفاده نکن.

${courseContext}
`;

    const messages = [
      {
        role: "system",
        content: systemPrompt,
      },
      ...safeHistory,
      {
        role: "user",
        content: message.trim(),
      },
    ];

    const reply = await generateAIResponse(messages);

    return res.status(200).json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error("Chat Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "در دریافت پاسخ از دستیار هوشمند مشکلی پیش آمد.",
    });
  }
}
