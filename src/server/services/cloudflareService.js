
const MODEL =
  process.env.CLOUDFLARE_MODEL || "@cf/zai-org/glm-4.7-flash";

function extractText(data) {
  const message = data?.result?.choices?.[0]?.message;

  const reply =
    message?.content ??
    data?.result?.response ??
    data?.result?.output_text ??
    data?.result?.text;

  if (typeof reply === "string" && reply.trim()) {
    return reply.trim();
  }

  if (Array.isArray(reply)) {
    const text = reply
      .filter((item) => item?.type === "text" && item.text)
      .map((item) => item.text)
      .join("\n");

    if (text.trim()) return text.trim();
  }

  return null;
}

export async function generateAIResponse(messages, options = {}) {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;

  if (!accountId || !apiToken) {
    throw new Error("Cloudflare credentials are missing.");
  }

  const url = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${MODEL}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 160000);

  try {
    console.log("Cloudflare Model:", MODEL);
    console.log("Cloudflare: Sending AI request...");

    const requestBody = {
      messages,
      temperature: options.temperature ?? 0.4,
      max_completion_tokens:
        options.max_completion_tokens ?? options.max_tokens ?? 4096,
    };

    // فقط در صورت درخواست کنترلر، تنظیمات اختصاصی اعمال می‌شوند.
    if (options.chat_template_kwargs) {
      requestBody.chat_template_kwargs = options.chat_template_kwargs;
    }

    if (options.response_format) {
      requestBody.response_format = options.response_format;
    }

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
      signal: controller.signal,
    });

    const responseText = await response.text();

    let data;

    try {
      data = JSON.parse(responseText);
    } catch {
      console.error("Cloudflare Non-JSON Response:", responseText);
      throw new Error("Cloudflare returned an invalid JSON response.");
    }

    if (!response.ok || data.success === false) {
      const errorMessage =
        data.errors?.map((error) => error.message).join(", ") ||
        `Cloudflare request failed with status ${response.status}.`;

      console.error("Cloudflare API Error:", {
        status: response.status,
        errors: data.errors,
      });

      throw new Error(errorMessage);
    }

    const choice = data?.result?.choices?.[0];

    console.log("Cloudflare Finish Reason:", choice?.finish_reason);

    const reply = extractText(data);

    if (!reply) {
      console.error(
        "Cloudflare Raw Response:",
        JSON.stringify(data, null, 2),
      );

      throw new Error(
        choice?.finish_reason === "length"
          ? "Cloudflare output limit reached before generating the final answer."
          : "Cloudflare returned an empty response.",
      );
    }

    console.log("Cloudflare: AI response received successfully.");

    return reply;
  } catch (error) {
    console.error("Cloudflare Service Error:", error);

    if (error.name === "AbortError") {
      throw new Error("Cloudflare AI request timed out.");
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
