
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import {
  Search,
  Plus,
  Eye,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Ticket,
} from "lucide-react";
import { getUserTickets } from "../../core/service/Tickets";
import { useLocation, useNavigate } from "react-router-dom";
const getTickets = (data) => {
  if (Array.isArray(data)) return data;

  const values = [
    data?.tickets,
    data?.items,
    data?.data,
    data?.result,
    data?.data?.items,
    data?.data?.tickets,
    data?.result?.items,
  ];

  return values.find(Array.isArray) || [];
};

const formatDate = (value) => {
  if (!value) return "نامشخص";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "نامشخص";

  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
};

export default function UserTickets() {
  const navigate = useNavigate();
const location = useLocation();

const [notification, setNotification] = useState(
  location.state?.notification || null
);

useEffect(() => {
  if (!notification) return;

  const timeout = setTimeout(() => {
    setNotification(null);
  }, 4000);

  return () => clearTimeout(timeout);
}, [notification]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      setQuery(search.trim());
      setPage(1);
    }, 400);

    return () => clearTimeout(timeout);
  }, [search]);

  const { data, isLoading, isFetching, isError, error, refetch } = useQuery({
    queryKey: ["userTickets", page, perPage, query],
    queryFn: () =>
      getUserTickets({
        pageNumber: page,
        perPage,
        query,
      }),
  });

  const tickets = getTickets(data);

  const totalCount =
    typeof data?.totalCount === "number"
      ? data.totalCount
      : typeof data?.total === "number"
        ? data.total
        : typeof data?.data?.totalCount === "number"
          ? data.data.totalCount
          : null;

  const totalPages =
    totalCount !== null
      ? Math.max(1, Math.ceil(totalCount / perPage))
      : null;

  const canNext =
    totalPages !== null
      ? page < totalPages
      : tickets.length === perPage;

  const inputStyle =
    "w-full rounded-xl border border-gray-200 bg-input-background px-4 py-3 text-sm text-text outline-none focus:border-primary-default";

  return (
    <section dir="rtl" className="w-full space-y-6 p-2 md:p-5">
        {notification && (
  <div
    role="alert"
    className={`fixed left-5 top-6 z-[9999] flex max-w-[420px] items-center gap-3 rounded-xl border p-4 shadow-xl ${
      notification.type === "success"
        ? "border-green-200 bg-green-50 text-green-700"
        : "border-red-200 bg-red-50 text-red-700"
    }`}
  >
    <span className="flex-1 text-sm font-bold">
      {notification.message}
    </span>

    <button
      type="button"
      onClick={() => setNotification(null)}
      className="text-lg"
      aria-label="بستن پیام"
    >
      ×
    </button>
  </div>
)}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-text md:text-2xl">
            تیکت‌های من
          </h1>
          <p className="mt-2 text-sm text-form-text-caption">
            درخواست‌های پشتیبانی و گفت‌وگوهای شما
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/createticket")}
          className="flex cursor-pointer items-center gap-2 rounded-xl bg-primary-default px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
        >
          <Plus size={18} />
          ایجاد تیکت جدید
        </button>
      </div>

      <div className="overflow-hidden rounded-[20px] bg-form-background shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 p-5">
          <div className="relative w-full max-w-sm">
            <Search
              size={18}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-form-text-caption"
            />

            <input
              type="text"
              placeholder="جست‌وجوی موضوع تیکت..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className={`${inputStyle} pr-11`}
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-form-text-caption">
              تعداد نمایش
            </span>

            <select
              value={perPage}
              onChange={(event) => {
                setPerPage(Number(event.target.value));
                setPage(1);
              }}
              className="rounded-xl border border-gray-200 bg-input-background px-3 py-2 text-sm text-text outline-none"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>

            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              title="بروزرسانی"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-gray-200 text-text disabled:opacity-50"
            >
              <RefreshCw size={17} />
            </button>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[650px] text-right">
            <thead className="bg-neutral-disabled-bg">
              <tr className="text-sm text-text">
                <th className="px-5 py-4 font-bold">موضوع تیکت</th>
                <th className="px-5 py-4 font-bold">وضعیت</th>
                <th className="px-5 py-4 font-bold">تاریخ بروزرسانی</th>
                <th className="px-5 py-4 text-center font-bold">عملیات</th>
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }, (_, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td colSpan={4} className="p-4">
                      <div className="h-10 animate-pulse rounded-lg bg-[#E4E4E4]" />
                    </td>
                  </tr>
                ))
              ) : isError ? (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center text-sm text-red-500">
                    {error?.response?.data?.message ||
                      "دریافت تیکت‌ها با خطا مواجه شد."}
                  </td>
                </tr>
              ) : tickets.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-16 text-center">
                    <Ticket
                      size={34}
                      className="mx-auto mb-3 text-form-text-caption"
                    />
                    <p className="text-sm text-form-text-caption">
                      تیکتی پیدا نشد.
                    </p>
                  </td>
                </tr>
              ) : (
                tickets.map((ticket) => {
                  const id = ticket.id ?? ticket.ticketId;
                  const closed = ticket.isDone === true;
                  const accepted = ticket.supporterId != null;

                  return (
                    <tr
                      key={id}
                      className="border-b border-gray-100 transition hover:bg-default-light"
                    >
                      <td className="px-5 py-4 text-sm text-text">
                        {ticket.problem || "بدون عنوان"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                            closed
                              ? "bg-gray-100 text-gray-600"
                              : accepted
                                ? "bg-green-100 text-green-700"
                                : "bg-orange-100 text-orange-600"
                          }`}
                        >
                          {closed
                            ? "بسته شده"
                            : accepted
                              ? "در حال بررسی"
                              : "در انتظار پشتیبان"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm text-form-text-caption">
                        {formatDate(ticket.updateDate || ticket.insetDate)}
                      </td>

                      <td className="px-5 py-4 text-center">
                        <button
                          type="button"
                          title="مشاهده چت"
                          onClick={() =>
                            navigate(
                              `/userticket/${encodeURIComponent(id)}`,
                              { state: { ticket } }
                            )
                          }
                          className="inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-primary-default hover:bg-default-light"
                        >
                          <Eye size={19} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-3 p-5">
          <p className="text-xs text-form-text-caption">
            صفحه {page}
            {totalPages !== null ? ` از ${totalPages}` : ""}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page === 1 || isFetching}
              onClick={() => setPage((previous) => previous - 1)}
              className="rounded-lg border border-gray-200 p-2 text-text disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>

            <span className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-primary-default px-3 text-sm text-white">
              {page}
            </span>

            <button
              type="button"
              disabled={!canNext || isFetching}
              onClick={() => setPage((previous) => previous + 1)}
              className="rounded-lg border border-gray-200 p-2 text-text disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
