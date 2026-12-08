
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Send, CheckCircle2, AlertCircle, X } from "lucide-react";
import { createUserTicket } from "../../core/service/Tickets";

export default function CreateTicket() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [problem, setProblem] = useState("");
  const [describe, setDescribe] = useState("");
  const [notification, setNotification] = useState(null);

  const createMutation = useMutation({
    mutationFn: async (data) => {
      const response = await createUserTicket(data);

      if (response?.success === false) {
        throw new Error(response.message || "ثبت تیکت ناموفق بود.");
      }

      return response;
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["userTickets"],
        refetchType: "none",
      });

      setNotification({
        type: "success",
        message: "تیکت شما با موفقیت ثبت شد.",
      });

      setProblem("");
      setDescribe("");

      navigate("/usertickets", {
        state: {
          notification: {
            type: "success",
            message: "تیکت شما با موفقیت ثبت شد.",
          },
        },
      });
    },

    onError: (error) => {
      setNotification({
        type: "error",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "خطا در ثبت تیکت. دوباره تلاش کنید.",
      });
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    setNotification(null);

    if (!problem.trim()) {
      setNotification({
        type: "error",
        message: "لطفاً موضوع تیکت را وارد کنید.",
      });
      return;
    }

    if (!describe.trim()) {
      setNotification({
        type: "error",
        message: "لطفاً توضیحات تیکت را وارد کنید.",
      });
      return;
    }

    createMutation.mutate({
      problem: problem.trim(),
      describe: describe.trim(),
    });
  };

  return (
    <section dir="rtl" className="relative w-full space-y-6 p-2 md:p-5">
      {notification && (
        <div
          role="alert"
          className={`fixed left-5 top-6 z-[9999] flex max-w-[420px] items-center gap-3 rounded-xl border p-4 shadow-xl ${
            notification.type === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {notification.type === "success" ? (
            <CheckCircle2 size={21} />
          ) : (
            <AlertCircle size={21} />
          )}

          <span className="flex-1 text-sm font-medium">
            {notification.message}
          </span>

          <button
            type="button"
            onClick={() => setNotification(null)}
            aria-label="بستن پیام"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-text md:text-2xl">
            ایجاد تیکت جدید
          </h1>

          <p className="mt-2 text-sm text-form-text-caption">
            درخواست پشتیبانی خود را ثبت کنید.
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

      <div className="rounded-[20px] bg-form-background p-5 shadow-card md:p-7">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="ticket-problem"
              className="mb-3 block text-sm font-bold text-text"
            >
              موضوع تیکت
            </label>

            <input
              id="ticket-problem"
              type="text"
              value={problem}
              onChange={(event) => setProblem(event.target.value)}
              placeholder="موضوع درخواست خود را وارد کنید"
              maxLength={200}
              disabled={createMutation.isPending}
              className="w-full rounded-xl border border-gray-200 bg-input-background px-4 py-3 text-sm text-text outline-none focus:border-primary-default disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="ticket-describe"
              className="mb-3 block text-sm font-bold text-text"
            >
              توضیحات
            </label>

            <textarea
              id="ticket-describe"
              value={describe}
              onChange={(event) => setDescribe(event.target.value)}
              rows={7}
              placeholder="مشکل یا درخواست خود را به طور کامل توضیح دهید..."
              disabled={createMutation.isPending}
              className="w-full resize-y rounded-xl border border-gray-200 bg-input-background px-4 py-3 text-sm leading-8 text-text outline-none focus:border-primary-default disabled:opacity-60"
            />
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/usertickets")}
              className="cursor-pointer rounded-xl border border-gray-200 px-6 py-3 text-sm font-bold text-text"
            >
              انصراف
            </button>

            <button
              type="submit"
              disabled={createMutation.isPending}
              className="flex cursor-pointer items-center gap-2 rounded-xl bg-primary-default px-7 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {createMutation.isPending ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <Send size={17} />
              )}

              {createMutation.isPending
                ? "در حال ثبت..."
                : "ثبت تیکت"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
