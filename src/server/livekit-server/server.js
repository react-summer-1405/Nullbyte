
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import axios from "axios";
import { AccessToken } from "livekit-server-sdk";



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



const envPath = path.join(__dirname, ".env.livekit");

dotenv.config({
  path: envPath,
  override: true,
});

const PORT = Number(process.env.PORT || 5002);

const FRONTEND_URL =
  process.env.FRONTEND_URL || "http://localhost:5173";

const LIVEKIT_URL = process.env.LIVEKIT_URL?.trim();
const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY?.trim();
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET?.trim();

const PROFILE_API_URL =
  "https://fe-api.hexorix.net/SharePanel/GetProfileInfo";


  
const app = express();

app.use(
  cors({
    origin: [
      FRONTEND_URL,
      "http://localhost:5173",
      "http://localhost:3000",
    ],
    credentials: true,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "1mb" }));



console.log("----------------------------------------");
console.log("[MEETINGS] NULLBYTE LIVEKIT SERVER");
console.log("----------------------------------------");
console.log("[MEETINGS] ENV path:", envPath);
console.log("[MEETINGS] PORT:", PORT);
console.log("[MEETINGS] FRONTEND:", FRONTEND_URL);
console.log("[LIVEKIT] Configuration:", {
  urlLoaded: Boolean(LIVEKIT_URL),
  keyLoaded: Boolean(LIVEKIT_API_KEY),
  secretLoaded: Boolean(LIVEKIT_API_SECRET),
});
console.log("----------------------------------------");



async function getAuthenticatedUser(req) {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    const error = new Error("AUTH_TOKEN_MISSING");
    error.status = 401;
    throw error;
  }

  const authToken = authorization.slice(7).trim();

  if (!authToken) {
    const error = new Error("AUTH_TOKEN_EMPTY");
    error.status = 401;
    throw error;
  }

  console.log("[AUTH] Checking user profile");

  let response;

  try {
    response = await axios.get(PROFILE_API_URL, {
      headers: {
        Authorization: `Bearer ${authToken}`,
        Accept: "application/json",
      },
      timeout: 15000,
    });
  } catch (error) {
    console.error("[AUTH] Profile API failed:", {
      status: error.response?.status,
      message: error.response?.data?.message || error.message,
    });

    const authError = new Error("PROFILE_API_FAILED");
    authError.status = error.response?.status || 502;
    throw authError;
  }

  const data = response.data;

  const profile =
    data?.data ||
    data?.result ||
    data?.user ||
    data;

  const userId =
    profile?.userId ||
    profile?.user?.id ||
    profile?.id ||
    profile?.$id;

  if (!userId) {
    const error = new Error("USER_ID_NOT_FOUND");
    error.status = 401;
    throw error;
  }

  const userName =
    profile?.fullName ||
    profile?.name ||
    profile?.userName ||
    "Nullbyte User";

  console.log("[AUTH] User authenticated:", String(userId));

  return {
    id: String(userId),
    name: userName,
  };
}


app.get("/api/meetings/health", (req, res) => {
  return res.status(200).json({
    success: true,
    status: "ok",
    message: "LiveKit Meeting API is ready",
    port: PORT,
    livekitConfigured: Boolean(
      LIVEKIT_URL &&
      LIVEKIT_API_KEY &&
      LIVEKIT_API_SECRET
    ),
  });
});




app.post("/api/meetings/token", async (req, res) => {
  try {
    console.log("----------------------------------------");
    console.log("[MEETINGS] Token request received");

    const { meetingId } = req.body || {};

    if (
      !meetingId ||
      typeof meetingId !== "string" ||
      !meetingId.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "شناسه جلسه معتبر نیست",
      });
    }

    if (!LIVEKIT_URL || !LIVEKIT_API_KEY || !LIVEKIT_API_SECRET) {
      console.error("[LIVEKIT] Configuration incomplete");

      return res.status(500).json({
        success: false,
        message: "تنظیمات LiveKit کامل نیست",
      });
    }


    const user = await getAuthenticatedUser(req);


    const roomName = `nullbyte-${meetingId.trim()}`;

    const token = new AccessToken(
      LIVEKIT_API_KEY,
      LIVEKIT_API_SECRET,
      {
        identity: `user-${user.id}`,
        name: user.name,
        ttl: "2h",
      }
    );


    token.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });

    const jwt = await token.toJwt();

    console.log("[LIVEKIT] Token created successfully");
    console.log("[LIVEKIT] Room:", roomName);
    console.log("[LIVEKIT] Identity:", `user-${user.id}`);
    console.log("----------------------------------------");

    return res.status(200).json({
      success: true,
      token: jwt,
      serverUrl: LIVEKIT_URL,
      roomName,
      identity: `user-${user.id}`,
    });

  } catch (error) {
    console.error("[MEETINGS] Token creation failed:", {
      message: error.message,
      status: error.status || 500,
    });

    const status = error.status || 500;

    return res.status(status).json({
      success: false,
      message:
        status === 401
          ? "احراز هویت انجام نشد. دوباره وارد حساب کاربری شوید."
          : status === 502
            ? "ارتباط با سرویس احراز هویت برقرار نشد."
            : "ساخت توکن جلسه ناموفق بود.",
    });
  }
});



app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "مسیر مورد نظر پیدا نشد",
  });
});


app.use((error, req, res, next) => {
  console.error("[SERVER ERROR]", error.message);

  return res.status(500).json({
    success: false,
    message: "خطای داخلی سرور",
  });
});


app.listen(PORT, () => {
  console.log("----------------------------------------");
  console.log("[MEETINGS] Nullbyte LiveKit Server running");
  console.log("[MEETINGS] Port:", PORT);
  console.log("[LIVEKIT] URL configured:", Boolean(LIVEKIT_URL));
  console.log("----------------------------------------");
});
