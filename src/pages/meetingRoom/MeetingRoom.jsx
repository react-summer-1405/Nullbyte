
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import useProfile from "../../core/hooks/useProfile";

import {
  LiveKitRoom,
  RoomAudioRenderer,
  useParticipants,
  useLocalParticipant,
  useRoomContext,
  useTracks,
  VideoTrack,
} from "@livekit/components-react";

import { RoomEvent, Track } from "livekit-client";

import {
  Mic,
  MicOff,
  PhoneOff,
  Users,
  MessageCircle,
  Send,
  Loader2,
  CircleUserRound,
  Wifi,
  AlertCircle,
  Monitor,
} from "lucide-react";

const API_URL = "http://localhost:5002";

// ======================================
// Main Meeting Room
// ======================================

export default function MeetingRoom() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: user,
    isLoading: profileLoading,
    isError: profileError,
  } = useProfile();

  const [token, setToken] = useState("");
  const [serverUrl, setServerUrl] = useState("");
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const participantName =
    `${user?.fName || ""} ${user?.lName || ""}`.trim() ||
    user?.userName ||
    "کاربر Nullbyte";

  // ======================================
  // Get LiveKit Token
  // ======================================

  useEffect(() => {
    let cancelled = false;

    const connectToMeeting = async () => {
      if (profileLoading) return;

      if (profileError || !user) {
        setError("دریافت اطلاعات حساب کاربری ناموفق بود.");
        setLoading(false);
        return;
      }

      if (!user.id) {
        setError("شناسه حساب کاربری پیدا نشد.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");
        setToken("");
        setServerUrl("");

        let authToken = localStorage.getItem("token");

        try {
          authToken = JSON.parse(authToken);
        } catch {
          // Raw token is also supported.
        }

        if (
          !authToken ||
          typeof authToken !== "string" ||
          !authToken.trim()
        ) {
          throw new Error(
            "نشست کاربری شما معتبر نیست. لطفاً دوباره وارد شوید."
          );
        }

        const response = await fetch(
          `${API_URL}/api/meetings/token`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${authToken}`,
            },
            body: JSON.stringify({
              meetingId: id,
            }),
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "دریافت توکن جلسه ناموفق بود."
          );
        }

        if (!result.token || !result.serverUrl) {
          throw new Error(
            "اطلاعات اتصال به LiveKit ناقص است."
          );
        }

        if (cancelled) return;

        setToken(result.token);
        setServerUrl(result.serverUrl);
      } catch (err) {
        console.error("Meeting token error:", err);

        if (!cancelled) {
          setError(
            err.message || "اتصال به جلسه انجام نشد."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    connectToMeeting();

    return () => {
      cancelled = true;
    };
  }, [
    id,
    user,
    profileLoading,
    profileError,
    retryCount,
  ]);

  // ======================================
  // Loading
  // ======================================

  if (loading || profileLoading) {
    return (
      <LoadingScreen message="در حال ورود به جلسه آنلاین..." />
    );
  }

  // ======================================
  // Error
  // ======================================

  if (error || !token || !serverUrl) {
    return (
      <div
        dir="rtl"
        className="flex min-h-[500px] flex-col items-center justify-center gap-5 rounded-3xl bg-layout-background p-6 text-center"
      >
        <div className="rounded-2xl bg-red-100 p-5 text-red-600 shadow-lg dark:bg-red-900/30">
          <PhoneOff size={42} />
        </div>

        <h2 className="text-xl font-bold text-text">
          ورود به جلسه ناموفق بود
        </h2>

        <p className="max-w-md text-sm leading-7 text-red-500">
          {error || "اطلاعات اتصال جلسه دریافت نشد."}
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              setError("");
              setRetryCount((prev) => prev + 1);
            }}
            className="rounded-xl bg-primary-default px-6 py-3 font-bold text-white shadow-md transition hover:bg-primary-hover"
          >
            تلاش مجدد
          </button>

          <button
            onClick={() => navigate("/usermeetings")}
            className="rounded-xl bg-background-carts px-6 py-3 font-bold text-text shadow-md transition hover:shadow-lg"
          >
            بازگشت به جلسات
          </button>
        </div>
      </div>
    );
  }

  // ======================================
  // LiveKit Room
  // ======================================

  return (
    <LiveKitRoom
      serverUrl={serverUrl}
      token={token}
      connect={true}
      audio={true}
      video={false}
      onError={(err) => {
        console.error("LiveKit error:", err);
      }}
      onDisconnected={() => {
        navigate("/usermeetings", {
          replace: true,
        });
      }}
      options={{
        adaptiveStream: true,
        dynacast: true,
      }}
      style={{ height: "100%" }}
    >
      <RoomAudioRenderer />

      <MeetingContent participantName={participantName} />
    </LiveKitRoom>
  );
}

// ======================================
// Loading Screen
// ======================================

function LoadingScreen({ message }) {
  return (
    <div
      dir="rtl"
      className="flex min-h-[500px] flex-col items-center justify-center gap-4 rounded-3xl bg-layout-background text-text"
    >
      <Loader2
        size={48}
        className="animate-spin text-primary-default"
      />

      <p className="font-semibold">{message}</p>
    </div>
  );
}

// ======================================
// Screen Share Panel
// ======================================

function ScreenSharePanel() {
  const screenTracks = useTracks([
    Track.Source.ScreenShare,
  ]);

  const activeScreens = screenTracks.filter(
    (track) => track.publication?.isSubscribed
  );

  return (
    <div className="mb-5 rounded-3xl bg-background-carts p-5 shadow-lg">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-bold text-text">
          <Monitor
            size={22}
            className="text-primary-default"
          />
          اشتراک صفحه
        </h2>

        {activeScreens.length > 0 && (
          <span className="rounded-xl bg-green-100 px-4 py-2 text-xs font-bold text-green-700 shadow-sm dark:bg-green-900/30 dark:text-green-400">
            در حال نمایش
          </span>
        )}
      </div>

      {activeScreens.length === 0 ? (
        <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl bg-layout-background p-6 text-center shadow-inner">
          <div className="mb-4 rounded-2xl bg-primary-default/10 p-5 text-primary-default">
            <Wifi size={38} />
          </div>

          <p className="font-semibold text-text">
            در حال حاضر صفحه‌ای به اشتراک گذاشته نشده است.
          </p>

          <p className="mt-2 text-xs leading-6 text-text/50">
            با شروع اشتراک صفحه توسط ادمین، تصویر اینجا نمایش داده می‌شود.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {activeScreens.map((track) => (
            <div
              key={`${track.participant.identity}-${track.publication.trackSid}`}
              className="overflow-hidden rounded-2xl bg-black shadow-xl"
            >
              <div className="flex items-center justify-between gap-3 bg-neutral-900 px-4 py-3 text-white">
                <span className="truncate text-sm font-semibold">
                  اشتراک صفحه توسط{" "}
                  {track.participant.name ||
                    track.participant.identity}
                </span>

                <span className="shrink-0 text-xs text-green-400">
                  Live
                </span>
              </div>

              <div className="flex min-h-[220px] items-center justify-center bg-black">
                <VideoTrack
                  trackRef={track}
                  className="block max-h-[75vh] w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ======================================
// Meeting Content
// ======================================

function MeetingContent({ participantName }) {
  const room = useRoomContext();
  const participants = useParticipants();

  const {
    localParticipant,
    isMicrophoneEnabled,
  } = useLocalParticipant();

  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const [chatOpen, setChatOpen] = useState(true);

  const [micLoading, setMicLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState("");

  const messagesEndRef = useRef(null);
  const messageInputRef = useRef(null);

  // ======================================
  // Receive LiveKit Chat Messages
  // ======================================

  useEffect(() => {
    const handleDataReceived = (payload, participant) => {
      try {
        const decoded = new TextDecoder().decode(payload);
        const data = JSON.parse(decoded);

        if (data.type !== "chat-message") return;
        if (!data.text || !data.text.trim()) return;

        setMessages((previous) => {
          if (previous.some((item) => item.id === data.id)) {
            return previous;
          }

          return [
            ...previous,
            {
              id: data.id || `${Date.now()}-${Math.random()}`,
              text: data.text.trim(),
              sender:
                data.sender ||
                participant?.name ||
                "کاربر",
              identity: participant?.identity || "",
              time: data.time || new Date().toISOString(),
            },
          ];
        });
      } catch (err) {
        console.error("Receive chat error:", err);
      }
    };

    room.on(RoomEvent.DataReceived, handleDataReceived);

    return () => {
      room.off(RoomEvent.DataReceived, handleDataReceived);
    };
  }, [room]);

  // ======================================
  // Auto Scroll
  // ======================================

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // ======================================
  // Microphone
  // ======================================

  const toggleMicrophone = async () => {
    try {
      setMicLoading(true);

      await localParticipant.setMicrophoneEnabled(
        !isMicrophoneEnabled
      );
    } catch (err) {
      console.error("Microphone error:", err);
      setChatError(
        "امکان تغییر وضعیت میکروفون وجود ندارد."
      );
    } finally {
      setMicLoading(false);
    }
  };

  // ======================================
  // Send LiveKit Chat Message
  // ======================================

  const sendMessage = async (event) => {
    event.preventDefault();

    const text = messageText.trim();

    if (!text || sending) return;

    try {
      setSending(true);
      setChatError("");

      const chatMessage = {
        type: "chat-message",
        id: `${Date.now()}-${Math.random()}`,
        text,
        sender: participantName,
        time: new Date().toISOString(),
      };

      const payload = new TextEncoder().encode(
        JSON.stringify(chatMessage)
      );

      await localParticipant.publishData(payload, {
        reliable: true,
      });

      setMessages((previous) => [
        ...previous,
        {
          id: chatMessage.id,
          text: chatMessage.text,
          sender: chatMessage.sender,
          identity: localParticipant.identity,
          time: chatMessage.time,
        },
      ]);

      setMessageText("");
      messageInputRef.current?.focus();
    } catch (err) {
      console.error("Send chat error:", err);
      setChatError("ارسال پیام انجام نشد.");
    } finally {
      setSending(false);
    }
  };

  // ======================================
  // Leave Meeting
  // ======================================

  const leaveMeeting = async () => {
    try {
      await room.disconnect();
    } catch (err) {
      console.error("Leave meeting error:", err);
    }
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // ======================================
  // UI
  // ======================================

  return (
    <div
      dir="rtl"
      className="min-h-[calc(100vh-80px)] rounded-3xl bg-layout-background p-3 md:p-6"
    >
      {/* Header */}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-background-carts p-5 shadow-lg">
        <div>
          <h1 className="text-lg font-bold text-text md:text-xl">
            اتاق جلسه آنلاین
          </h1>

          <div className="mt-2 flex items-center gap-2 text-sm text-green-600">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.7)]" />
            متصل به جلسه
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-primary-default/10 px-5 py-3 text-primary-default">
          <Users size={23} />

          <span className="font-bold">
            {participants.length} شرکت‌کننده
          </span>
        </div>
      </div>

      {/* Main Layout */}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main Stage */}

        <div
          className={`min-w-0 ${
            chatOpen ? "lg:col-span-8" : "lg:col-span-12"
          }`}
        >
          <ScreenSharePanel />

          {/* Participants */}

          <div className="rounded-3xl bg-background-carts p-5 shadow-lg md:p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-bold text-text">
                <Users
                  size={23}
                  className="text-primary-default"
                />
                شرکت‌کنندگان جلسه
              </h2>

              <span className="rounded-xl bg-layout-background px-3 py-2 text-sm text-text/60">
                {participants.length} نفر حاضر
              </span>
            </div>

            {participants.length === 0 ? (
              <div className="rounded-2xl bg-layout-background py-12 text-center text-text/50">
                هنوز شرکت‌کننده‌ای در جلسه حضور ندارد.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {participants.map((participant) => (
                  <ParticipantCard
                    key={participant.identity}
                    participant={participant}
                    isLocal={
                      participant.identity ===
                      localParticipant.identity
                    }
                  />
                ))}
              </div>
            )}
          </div>

          {/* Controls */}

          <div className="mt-6 rounded-3xl bg-background-carts p-5 shadow-lg">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={toggleMicrophone}
                disabled={micLoading}
                className={`flex h-16 w-16 items-center justify-center rounded-2xl shadow-md transition hover:-translate-y-1 hover:shadow-lg disabled:opacity-50 ${
                  isMicrophoneEnabled
                    ? "bg-primary-default text-white hover:bg-primary-hover"
                    : "bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400"
                }`}
                title={
                  isMicrophoneEnabled
                    ? "خاموش کردن میکروفون"
                    : "روشن کردن میکروفون"
                }
              >
                {micLoading ? (
                  <Loader2
                    size={28}
                    className="animate-spin"
                  />
                ) : isMicrophoneEnabled ? (
                  <Mic size={28} />
                ) : (
                  <MicOff size={28} />
                )}
              </button>

              <button
                type="button"
                onClick={() => setChatOpen((prev) => !prev)}
                className={`flex h-16 w-16 items-center justify-center rounded-2xl shadow-md transition hover:-translate-y-1 hover:shadow-lg ${
                  chatOpen
                    ? "bg-primary-default/10 text-primary-default"
                    : "bg-layout-background text-text"
                }`}
                title="نمایش یا مخفی کردن چت"
              >
                <MessageCircle size={28} />
              </button>

              <button
                type="button"
                onClick={leaveMeeting}
                className="flex h-16 items-center justify-center gap-3 rounded-2xl bg-red-600 px-7 font-bold text-white shadow-md transition hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
              >
                <PhoneOff size={24} />
                خروج از جلسه
              </button>
            </div>

            <p className="mt-4 text-center text-xs text-text/50">
              برای صحبت کردن، میکروفون خود را روشن کنید.
            </p>
          </div>
        </div>

        {/* Chat */}

        {chatOpen && (
          <div className="flex h-[520px] min-h-0 flex-col overflow-hidden rounded-3xl bg-background-carts shadow-xl lg:col-span-4">
            {/* Chat Header */}

            <div className="flex shrink-0 items-center gap-3 bg-primary-default/5 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-default/10 text-primary-default shadow-sm">
                <MessageCircle size={25} />
              </div>

              <div className="min-w-0">
                <h2 className="font-bold text-text">
                  گفتگوی جلسه
                </h2>

                <p className="mt-1 text-xs text-text/50">
                  پیام‌ها برای همه شرکت‌کنندگان ارسال می‌شوند.
                </p>
              </div>

              <span className="mr-auto h-2.5 w-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            </div>

            {/* Messages */}

            <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto bg-layout-background/40 p-5">
              {messages.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center text-center text-text/40">
                  <div className="rounded-3xl bg-background-carts p-5 shadow-md">
                    <MessageCircle size={45} />
                  </div>

                  <p className="mt-4 font-semibold">
                    هنوز پیامی ارسال نشده است.
                  </p>

                  <p className="mt-2 text-xs">
                    اولین پیام را ارسال کنید.
                  </p>
                </div>
              ) : (
                messages.map((item) => {
                  const isMine =
                    item.identity === localParticipant.identity;

                  return (
                    <div
                      key={item.id}
                      className={`flex flex-col ${
                        isMine ? "items-start" : "items-end"
                      }`}
                    >
                      <span className="mb-2 px-1 text-xs font-medium text-text/50">
                        {item.sender}
                      </span>

                      <div
                        className={`max-w-[92%] break-words rounded-2xl px-5 py-3 text-sm leading-7 shadow-sm ${
                          isMine
                            ? "rounded-tr-sm bg-primary-default text-white shadow-primary-default/10"
                            : "rounded-tl-sm bg-background-carts text-text shadow-md"
                        }`}
                      >
                        {item.text}
                      </div>

                      <span className="mt-2 px-1 text-[10px] text-text/40">
                        {formatTime(item.time)}
                      </span>
                    </div>
                  );
                })
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Error */}

            {chatError && (
              <div className="mx-4 mb-2 flex shrink-0 items-center gap-2 rounded-xl bg-red-100 p-3 text-xs text-red-600 shadow-sm dark:bg-red-900/20 dark:text-red-400">
                <AlertCircle size={16} />
                {chatError}
              </div>
            )}

            {/* Send Form */}

            <form
              onSubmit={sendMessage}
              className="flex shrink-0 items-center gap-3 bg-background-carts p-4"
            >
              <input
                ref={messageInputRef}
                type="text"
                value={messageText}
                onChange={(event) =>
                  setMessageText(event.target.value)
                }
                placeholder="پیام خود را بنویسید..."
                maxLength={1000}
                className="h-13 min-w-0 flex-1 rounded-2xl bg-layout-background px-5 py-4 text-sm text-text shadow-inner outline-none transition placeholder:text-text/40 focus:ring-2 focus:ring-primary-default/40"
              />

              <button
                type="submit"
                disabled={!messageText.trim() || sending}
                className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-primary-default text-white shadow-md transition hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-40"
                title="ارسال پیام"
              >
                {sending ? (
                  <Loader2
                    size={21}
                    className="animate-spin"
                  />
                ) : (
                  <Send size={21} />
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

// ======================================
// Participant Card
// ======================================

function ParticipantCard({ participant, isLocal }) {
  const isSpeaking = participant.isSpeaking;

  return (
    <div
      className={`relative flex items-center gap-4 rounded-2xl p-4 shadow-md transition hover:-translate-y-1 hover:shadow-lg ${
        isSpeaking
          ? "bg-green-50 shadow-green-500/10 dark:bg-green-900/20"
          : "bg-layout-background"
      }`}
    >
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-sm ${
          isSpeaking
            ? "bg-green-500 text-white"
            : "bg-primary-default/10 text-primary-default"
        }`}
      >
        <CircleUserRound size={32} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate font-bold text-text">
          {participant.name || participant.identity}

          {isLocal && (
            <span className="mr-2 text-xs font-normal text-primary-default">
              (شما)
            </span>
          )}
        </p>

        <p className="mt-2 text-xs text-text/50">
          {isSpeaking ? "در حال صحبت..." : "حاضر در جلسه"}
        </p>
      </div>

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background-carts text-text/60 shadow-sm">
        {participant.isMicrophoneEnabled ? (
          <Mic size={19} />
        ) : (
          <MicOff size={19} className="text-red-500" />
        )}
      </div>

      {isSpeaking && (
        <span className="absolute left-3 top-3 h-2 w-2 animate-pulse rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.7)]" />
      )}
    </div>
  );
}
