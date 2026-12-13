
const MODEL = "@cf/meta/llama-3.2-11b-vision-instruct";

export async function imageController(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "لطفاً یک تصویر انتخاب کن.",
      });
    }

    if (!req.file.mimetype.startsWith("image/")) {
      return res.status(400).json({
        success: false,
        message: "فرمت فایل باید تصویر باشد.",
      });
    }

    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const apiToken = process.env.CLOUDFLARE_API_TOKEN;

    if (!accountId || !apiToken) {
      throw new Error("Cloudflare credentials are missing.");
    }


    let history = [];

    try {
      const parsedHistory = JSON.parse(req.body.history || "[]");

      if (Array.isArray(parsedHistory)) {
        history = parsedHistory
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
          }));
      }
    } catch {
      history = [];
    }

    const imageBase64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    const userQuestion =
      typeof req.body.message === "string" && req.body.message.trim()
        ? req.body.message.trim()
        : "این تصویر را بررسی کن و محتوای آن را به فارسی توضیح بده.";

    // ساخت سابقه مکالمه برای مدل بینایی
    const conversationHistory = history
      .map((item) => {
        const speaker =
          item.role === "user" ? "کاربر" : "دستیار";

        return `${speaker}: ${item.content}`;
      })
      .join("\n");

    const prompt = `
تو دستیار هوشمند سایت آموزشی Nullbyte هستی.
با لحنی دوستانه و مفید، به زبان فارسی پاسخ بده.

${
  conversationHistory
    ? `سابقه مکالمه قبلی:\n${conversationHistory}\n`
    : ""
}

پیام فعلی کاربر درباره تصویر:
${userQuestion}

تصویر ارسال‌شده را بررسی کن و با توجه به سابقه مکالمه و سؤال فعلی کاربر پاسخ بده.
اگر کاربر به موضوعی از مکالمه قبلی اشاره کرده، آن را در نظر بگیر.
`;

    const url = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${MODEL}`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        image: imageBase64,
        max_tokens: 1024,
        temperature: 0.6,
      }),
    });

    const data = await response.json();

    if (!response.ok || data.success === false) {
      const errorMessage =
        data.errors?.map((error) => error.message).join(", ") ||
        "Cloudflare image analysis failed.";

      throw new Error(errorMessage);
    }

    const reply = data.result?.response;

    if (!reply || typeof reply !== "string") {
      console.error("Invalid image response:", data.result);
      throw new Error("Invalid response from image model.");
    }

    return res.status(200).json({
      success: true,
      reply: reply.trim(),
    });
  } catch (error) {
    console.error("Image Controller Error:", error.message);

    return res.status(502).json({
      success: false,
      message: "تحلیل تصویر با مشکل مواجه شد.",
    });
  }
}
