
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import { getPublicMeetings } from "../../../../../services/meetingService";

const getMeetingStatus = (meeting) => {
  const now = new Date();
  const start = new Date(meeting.startAt);
  const end = new Date(meeting.endAt);

  if (meeting.isEnded || now >= end) return "finished";
  if (meeting.isStarted && now < end) return "ongoing";
  if (now < start) return "upcoming";

  return "waiting";
};

const statusConfig = {
  ongoing: {
    label: "در حال برگزاری",
    style: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  },

  upcoming: {
    label: "برنامه‌ریزی شده",
    style: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  },

  waiting: {
    label: "در انتظار شروع",
    style: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  },

  finished: {
    label: "پایان یافته",
    style: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  },
};

const formatDate = (value) => {
  if (!value) return "-";

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(value));
};

const formatTime = (value) => {
  if (!value) return "-";

  return new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
};

const UserMeetings = () => {
  const navigate = useNavigate();

  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState("all");

  const fetchMeetings = async (refresh = false) => {
    try {
      if (refresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const data = await getPublicMeetings();
      setMeetings(data);
    } catch (error) {
      console.error("Get meetings error:", error);
      toast.error("دریافت جلسات با خطا مواجه شد");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMeetings();
  }, []);

  const meetingsWithStatus = meetings.map((meeting) => ({
    ...meeting,
    status: getMeetingStatus(meeting),
  }));

  const filteredMeetings =
    filter === "all"
      ? meetingsWithStatus
      : meetingsWithStatus.filter(
          (meeting) => meeting.status === filter
        );

  const stats = [
    {
      title: "تمام جلسات",
      value: meetings.length,
      description: "کل جلسات ثبت شده",
      icon: "▦",
    },
    {
      title: "در حال برگزاری",
      value: meetingsWithStatus.filter(
        (meeting) => meeting.status === "ongoing"
      ).length,
      description: "جلسات فعال",
      icon: "●",
    },
    {
      title: "جلسات آینده",
      value: meetingsWithStatus.filter(
        (meeting) => meeting.status === "upcoming"
      ).length,
      description: "جلسات برنامه‌ریزی شده",
      icon: "◷",
    },
    {
      title: "پایان یافته",
      value: meetingsWithStatus.filter(
        (meeting) => meeting.status === "finished"
      ).length,
      description: "جلسات برگزار شده",
      icon: "✓",
    },
  ];

  const filters = [
    { value: "all", label: "همه جلسات" },
    { value: "ongoing", label: "در حال برگزاری" },
    { value: "upcoming", label: "جلسات آینده" },
    { value: "finished", label: "پایان یافته" },
  ];

  const handleJoinMeeting = (meeting) => {
    if (meeting.status !== "ongoing") {
      toast.error("این جلسه در حال حاضر قابل ورود نیست");
      return;
    }

    navigate(`/meeting-room/${meeting.$id}`);
  };

  return (
    <div dir="rtl" className="w-full p-4 md:p-6">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text dark:text-white">
            جلسات آنلاین
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            مشاهده جلسات آنلاین و ورود به جلسات در حال برگزاری
          </p>
        </div>

        <button
          onClick={() => fetchMeetings(true)}
          disabled={refreshing}
          className="flex items-center gap-3 rounded-xl bg-primary-default px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover disabled:opacity-50"
        >
          <span
            className={`text-2xl leading-none ${
              refreshing ? "animate-spin" : ""
            }`}
          >
            ↻
          </span>

          {refreshing ? "در حال بروزرسانی..." : "بروزرسانی"}
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card transition hover:border-primary-default dark:border-gray-700 dark:bg-[#2e2e2e]"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {item.title}
              </p>

              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-default/10 text-3xl font-bold text-primary-default">
                {item.icon}
              </span>
            </div>

            <p className="text-3xl font-bold text-text dark:text-white">
              {item.value}
            </p>

            <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.value}
            onClick={() => setFilter(item.value)}
            className={`rounded-xl border px-5 py-2.5 text-sm font-medium transition ${
              filter === item.value
                ? "border-primary-default bg-primary-default text-white shadow-sm"
                : "border-gray-200 bg-white text-gray-600 hover:border-primary-default hover:text-primary-default dark:border-gray-700 dark:bg-[#2e2e2e] dark:text-gray-300"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Meetings */}
      {loading ? (
        <div className="flex min-h-60 items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-default border-t-transparent" />
        </div>
      ) : filteredMeetings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-20 text-center dark:border-gray-700 dark:bg-[#2e2e2e]">
          <div className="mb-5 text-6xl font-bold text-primary-default">
            ◷
          </div>

          <h3 className="text-lg font-bold text-text dark:text-white">
            جلسه‌ای برای نمایش وجود ندارد
          </h3>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            جلسات در این بخش نمایش داده می‌شوند.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
          {filteredMeetings.map((meeting) => {
            const status = statusConfig[meeting.status];

            return (
              <div
                key={meeting.$id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card transition hover:-translate-y-1 hover:border-primary-default dark:border-gray-700 dark:bg-[#2e2e2e]"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3 border-b border-gray-100 p-5 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary-default/10 text-3xl font-bold text-primary-default">
                      ◉
                    </div>

                    <div>
                      <h3 className="font-bold text-text dark:text-white">
                        {meeting.title || "جلسه آنلاین"}
                      </h3>

                      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                        جلسه عمومی
                      </p>
                    </div>
                  </div>

                  <span
                    className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${status.style}`}
                  >
                    {status.label}
                  </span>
                </div>

                {/* Card Details */}
                <div className="space-y-5 p-5 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-default/10 text-2xl font-bold text-primary-default">
                      ▦
                    </span>

                    <span>
                      تاریخ: {formatDate(meeting.startAt)}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-default/10 text-2xl font-bold text-primary-default">
                      ◷
                    </span>

                    <span>
                      ساعت: {formatTime(meeting.startAt)} تا{" "}
                      {formatTime(meeting.endAt)}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-default/10 text-2xl font-bold text-primary-default">
                      ♧
                    </span>

                    <span>نوع جلسه: عمومی</span>
                  </div>
                </div>

                {/* Join Button */}
                <div className="border-t border-gray-100 p-5 dark:border-gray-700">
                  <button
                    onClick={() => handleJoinMeeting(meeting)}
                    disabled={meeting.status !== "ongoing"}
                    className={`w-full rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      meeting.status === "ongoing"
                        ? "bg-primary-default text-white hover:bg-primary-hover"
                        : "cursor-not-allowed bg-gray-100 text-gray-400 dark:bg-[#3c3c3c] dark:text-gray-500"
                    }`}
                  >
                    {meeting.status === "ongoing"
                      ? "ورود به جلسه"
                      : meeting.status === "finished"
                      ? "جلسه پایان یافته"
                      : "هنوز شروع نشده"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default UserMeetings;
