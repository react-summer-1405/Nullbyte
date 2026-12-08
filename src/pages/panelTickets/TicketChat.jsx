
import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  RefreshCw,
  Send,
  MessageCircle,
} from "lucide-react";
import {
  getUserTicketChat,
  getUserTickets,
  sendUserTicketMessage,
} from "../../core/service/Tickets";

const formatDate = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

const extractMessages = (data) => {
  if (Array.isArray(data)) return data;

  const candidates = [
    data?.messages,
    data?.ticketMessages,
    data?.chatMessages,
    data?.data,
    data?.data?.messages,
    data?.result,
    data?.result?.messages,
  ];

  return candidates.find(Array.isArray) ?? null;
};

const getMessageText = (message) => {
  if (typeof message === "string") return message;

  return (
    message?.text ??
    message?.message ??
    message?.messageText ??
    message?.content ??
    message?.body ??
    ""
  );
};

const getMessageDate = (message) =>
  message?.createdAt ??
  message?.createDate ??
  message?.insertDate ??
  message?.sendDate ??
  message?.date ??
  message?.time;

const isFromSupport = (message) => {
  const role = String(
    message?.senderRole ??
      message?.senderType ??
      message?.role ??
      ""
  ).toLowerCase();

  return (
    message?.isSupport === true ||
    message?.isSupporter === true ||
    message?.fromSupport === true ||
    ["support", "supporter", "admin"].includes(role)
  );
};

export default function TicketChat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const messagesEndRef = useRef(null);

  const [text, setText] = useState("");
  const [success, setSuccess] = useState("");

  const initialTicket = location.state?.ticket;

  const { data: ticketsData, isLoading: ticketsLoading } = useQuery({
    queryKey: ["userTickets", "detailLookup", id],
    queryFn: () =>
      getUserTickets({
        pageNumber: 1,
        perPage: 100,
      }),
    enabled: !initialTicket,
  });

  const ticket = useMemo(() => {
    if (initialTicket) return initialTicket;

    const records = Array.isArray(ticketsData)
      ? ticketsData
      : [
          ticketsData?.tickets,
          ticketsData?.items,
          ticketsData?.data,
          ticketsData?.result,
        ].find(Array.isArray) || [];

    return records.find(
      (item) => String(item.id ?? item.ticketId) === String(id)
    );
  }, [initialTicket, ticketsData, id]);

  const {
    data: chatData,
    isLoading: chatLoading,
    isFetching: chatFetching,
    isError: chatIsError,
    error: chatError,
    refetch,
  } = useQuery({
    queryKey: ["userTicketChat", id],
    queryFn: () => getUserTicketChat(id),
    enabled: Boolean(id),
  });

  const messages = useMemo(() => {
    const result = extractMessages(chatData);

    if (!result) return null;

    return [...result].sort((a, b) => {
      const first = new Date(getMessageDate(a) || 0).getTime() || 0;
      const second = new Date(getMessageDate(b) || 0).getTime() || 0;

      return first - second;
    });
  }, [chatData]);

  useEffect(() => {
    if (messages?.length) {
      messagesEndRef.current?.scrollIntoView({
        block: "end",
        behavior: "smooth",
      });
    }
  }, [messages?.length]);

  const sendMutation = useMutation({
    mutationFn: sendUserTicketMessage,
    onSuccess: async (response) => {
      if (response?.success === false) {
        setSuccess("");
        return;
      }

      setText("");
      setSuccess("پیام با موفقیت ثبت شد.");

      await queryClient.invalidateQueries({
        queryKey: ["userTicketChat", id],
      });
    },
  });

  const closed = ticket?.isDone === true;

  const handleSend = (event) => {
    event.preventDefault();

    if (!text.trim() || closed || sendMutation.isPending) return;

    setSuccess("");

    sendMutation.mutate({
      ticketId: id,
      text,
    });
  };

  return (
    <section dir="rtl" className="w-full space-y-5 p-2 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-text md:text-2xl">
            جزئیات تیکت
          </h1>
          <p className="mt-2 text-xs text-form-text-caption">
            تیکت‌های من / جزئیات تیکت
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/usertickets")}
          className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm text-text"
        >
          <ArrowRight size={17} />
          بازگشت
        </button>
      </div>

      <div className="overflow-hidden rounded-[20px] bg-form-background shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 p-5">
          <div>
            <h2 className="text-base font-bold text-text">
              {ticket?.problem ||
                (ticketsLoading ? "در حال دریافت..." : "گفت‌وگوی پشتیبانی")}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              {ticket && (
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    closed
                      ? "bg-gray-100 text-gray-600"
                      : ticket.supporterId != null
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-600"
                  }`}
                >
                  {closed
                    ? "بسته شده"
                    : ticket.supporterId != null
                      ? "در حال بررسی"
                      : "در انتظار پشتیبان"}
                </span>
              )}

              {ticket?.updateDate && (
                <span className="text-xs text-form-text-caption">
                  آخرین بروزرسانی: {formatDate(ticket.updateDate)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={chatFetching}
            title="بروزرسانی چت"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-gray-200 text-text disabled:opacity-50"
          >
            <RefreshCw size={17} />
          </button>
        </div>

        <div
          className="min-h-[400px] overflow-y-auto bg-neutral-disabled-bg p-5 md:h-[500px]"
          style={{ height: "min(58vh, 550px)" }}
        >
          {chatLoading ? (
            <div className="flex h-full items-center justify-center text-sm text-form-text-caption">
              در حال دریافت پیام‌ها...
            </div>
          ) : chatIsError ? (
            <p className="py-12 text-center text-sm text-red-500">
              {chatError?.response?.data?.message ||
                "دریافت پیام‌ها با خطا مواجه شد."}
            </p>
          ) : messages === null ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-form-text-caption">
              <MessageCircle size={30} />
              <p className="text-center text-sm">
                سرور اطلاعات پیام‌ها را برنگردانده است.
              </p>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-form-text-caption">
              <MessageCircle size={30} />
              <p className="text-sm">
                هنوز پیامی ثبت نشده است.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {messages.map((message, index) => {
                const support = isFromSupport(message);
                const date = getMessageDate(message);

                return (
                  <div
                    key={message?.id ?? message?.messageId ?? index}
                    className={`flex ${
                      support ? "justify-start" : "justify-end"
                    }`}
                  >
                    <div className="max-w-[85%] md:max-w-[70%]">
                      <p className="mb-2 text-xs text-form-text-caption">
                        {support ? "پشتیبان" : "کاربر"}
                      </p>

                      <div
                        className={`rounded-2xl px-4 py-3 text-sm leading-7 ${
                          support
                            ? "bg-primary-default text-white"
                            : "bg-form-background text-text"
                        }`}
                        style={{
                          whiteSpace: "pre-wrap",
                          overflowWrap: "anywhere",
                        }}
                      >
                        {getMessageText(message) || "-"}
                      </div>

                      {date && (
                        <p className="mt-2 text-xs text-form-text-caption">
                          {formatDate(date)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <div className="border-t border-gray-200 p-4">
          {closed ? (
            <div className="rounded-xl bg-neutral-disabled-bg p-4 text-center text-sm text-form-text-caption">
              این تیکت بسته شده است و امکان ارسال پیام وجود ندارد.
            </div>
          ) : (
            <form
              onSubmit={handleSend}
              className="flex items-center gap-3"
            >
              <input
                type="text"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="پیام خود را اینجا بنویسید..."
                className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-input-background px-4 py-3 text-sm text-text outline-none focus:border-primary-default"
              />

              <button
                type="submit"
                disabled={!text.trim() || sendMutation.isPending}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-primary-default px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={17} />
                <span className="hidden sm:inline">
                  {sendMutation.isPending ? "ارسال..." : "ارسال"}
                </span>
              </button>
            </form>
          )}

          {success && (
            <p className="mt-3 text-xs text-green-600">
              {success}
            </p>
          )}

          {sendMutation.isError && (
            <p className="mt-3 text-xs text-red-500">
              {sendMutation.error?.response?.data?.message ||
                "ارسال پیام با خطا مواجه شد."}
            </p>
          )}

          {sendMutation.isSuccess &&
            sendMutation.data?.success === false && (
              <p className="mt-3 text-xs text-red-500">
                {sendMutation.data?.message ||
                  "سرور ارسال پیام را تأیید نکرد."}
              </p>
            )}
        </div>
      </div>
    </section>
  );
}
