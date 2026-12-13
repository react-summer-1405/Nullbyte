
const MODEL = "@cf/openai/whisper-large-v3-turbo";

export async function transcribeController(req, res) {
    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "فایل صوتی ارسال نشده است.",
            });
        }

        const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
        const apiToken = process.env.CLOUDFLARE_API_TOKEN;

        if (!accountId || !apiToken) {
            throw new Error("Cloudflare credentials are missing.");
        }


        const audioBase64 = req.file.buffer.toString("base64");

        const url = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${MODEL}`;


        const response = await fetch(url, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                audio: audioBase64,
                task: "transcribe",
                language: "fa",
            }),
        });

        const data = await response.json();

        if (!response.ok || data.success === false) {
            const errorMessage =
                data.errors?.map((error) => error.message).join(", ") ||
                "Cloudflare transcription failed.";

            throw new Error(errorMessage);
        }

        const transcript = data.result?.text;

        if (!transcript || typeof transcript !== "string") {
            console.error("Invalid transcription response:", data.result);
            throw new Error("Invalid transcription response.");
        }

        return res.status(200).json({
            success: true,
            transcript: transcript.trim(),
        });
    } catch (error) {
        console.error("Transcription Error:", error.message);

        return res.status(502).json({
            success: false,
            message: "تبدیل فایل صوتی به متن با مشکل مواجه شد.",
        });
    }
}
