
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

const assignments = [
  {
    id: 1,
    title: "تمرین ۱",
    description: "کد ماشین حساب را با استفاده از مطالب جلسات گذشته طراحی کنید.",
    group: "گروه الف",
    dueDate: "۱۴۰۵/۰۹/۲۸",
    status: "pending",
  },
  {
    id: 2,
    title: "تمرین ۲",
    description: "یک صفحه ورود با استفاده از HTML و CSS طراحی کنید.",
    group: "گروه الف",
    dueDate: "۱۴۰۵/۱۰/۰۵",
    status: "submitted",
  },
  {
    id: 3,
    title: "تمرین ۳",
    description: "مفاهیم کامپوننت‌ها و Props در React را تمرین کنید.",
    group: "گروه ب",
    dueDate: "۱۴۰۵/۱۰/۱۲",
    status: "pending",
  },
  {
    id: 4,
    title: "پروژه پایانی",
    description: "یک پروژه کوچک با استفاده از React پیاده‌سازی کنید.",
    group: "گروه ب",
    dueDate: "۱۴۰۵/۱۰/۲۰",
    status: "approved",
  },
  {
    id: 5,
    title: "تمرین ۴",
    description: "یک فرم ثبت‌نام با اعتبارسنجی ورودی‌ها بسازید.",
    group: "گروه الف",
    dueDate: "۱۴۰۵/۱۰/۲۵",
    status: "pending",
  },
];

const Assignments = () => {
  const { t, i18n } = useTranslation("panelContent");
  const direction = i18n.dir(i18n.language);

  const [search, setSearch] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const groups = ["all", ...new Set(assignments.map((item) => item.group))];

  const filteredAssignments = useMemo(() => {
    return assignments.filter((item) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(searchValue) ||
        item.description.toLowerCase().includes(searchValue);

      const matchesGroup =
        selectedGroup === "all" || item.group === selectedGroup;

      const matchesStatus =
        selectedStatus === "all" || item.status === selectedStatus;

      return matchesSearch && matchesGroup && matchesStatus;
    });
  }, [search, selectedGroup, selectedStatus]);

  const getStatus = (status) => {
    const statusClasses = {
      pending: "bg-amber-100 text-amber-700",
      submitted: "bg-blue-100 text-blue-700",
      approved: "bg-green-100 text-green-700",
    };

    const statusLabels = {
      pending: t("content.assignments.status.pending"),
      submitted: t("content.assignments.status.submitted"),
      approved: t("content.assignments.status.approved"),
    };

    return (
      <span
        className={`inline-flex min-w-[105px] justify-center rounded-full px-3 py-2 text-xs font-medium ${statusClasses[status]}`}
      >
        {statusLabels[status]}
      </span>
    );
  };

  return (
    <div dir={direction} className="w-full">
      <h1 className="my-5 text-[32px] font-bold text-text-form max-[600px]:text-[25px]">
        {t("content.assignments.title")}
      </h1>

      <div className="flex min-h-[350px] w-full flex-col gap-7 rounded-2xl bg-header-background p-4 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-xl border border-neutral-300 px-4 py-3">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="shrink-0 text-viewCard-icon"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t("content.assignments.search")}
              className="w-full bg-transparent text-sm text-text-form outline-none placeholder:text-neutral-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedGroup}
              onChange={(event) => setSelectedGroup(event.target.value)}
              className="min-w-[130px] rounded-xl border border-neutral-300 bg-header-background px-4 py-3 text-sm text-text-form outline-none"
            >
              {groups.map((group) => (
                <option key={group} value={group}>
                  {group === "all"
                    ? t("content.assignments.allGroups")
                    : group}
                </option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(event) => setSelectedStatus(event.target.value)}
              className="min-w-[130px] rounded-xl border border-neutral-300 bg-header-background px-4 py-3 text-sm text-text-form outline-none"
            >
              <option value="all">
                {t("content.assignments.allStatuses")}
              </option>
              <option value="pending">
                {t("content.assignments.status.pending")}
              </option>
              <option value="submitted">
                {t("content.assignments.status.submitted")}
              </option>
              <option value="approved">
                {t("content.assignments.status.approved")}
              </option>
            </select>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[720px] border-separate border-spacing-0 text-center">
            <thead>
              <tr className="text-sm font-bold text-text-form">
                <th className="rounded-r-xl bg-light-gray px-4 py-4">
                  {t("content.assignments.columns.title")}
                </th>
                <th className="bg-light-gray px-4 py-4">
                  {t("content.assignments.columns.description")}
                </th>
                <th className="bg-light-gray px-4 py-4">
                  {t("content.assignments.columns.group")}
                </th>
                <th className="bg-light-gray px-4 py-4">
                  {t("content.assignments.columns.dueDate")}
                </th>
                <th className="bg-light-gray px-4 py-4">
                  {t("content.assignments.columns.status")}
                </th>
                <th className="rounded-l-xl bg-light-gray px-4 py-4">
                  {t("content.assignments.columns.actions")}
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredAssignments.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-16 text-center text-sm text-text-form"
                  >
                    {t("content.assignments.empty")}
                  </td>
                </tr>
              ) : (
                filteredAssignments.map((assignment) => (
                  <tr
                    key={assignment.id}
                    className="text-sm text-text-form"
                  >
                    <td className="border-b border-neutral-200 px-4 py-5 font-semibold">
                      {assignment.title}
                    </td>

                    <td className="max-w-[280px] border-b border-neutral-200 px-4 py-5">
                      <p className="line-clamp-2">
                        {assignment.description}
                      </p>
                    </td>

                    <td className="border-b border-neutral-200 px-4 py-5">
                      <span className="rounded-full bg-blue-50 px-3 py-2 text-xs text-blue-600">
                        {assignment.group}
                      </span>
                    </td>

                    <td className="border-b border-neutral-200 px-4 py-5 whitespace-nowrap">
                      {assignment.dueDate}
                    </td>

                    <td className="border-b border-neutral-200 px-4 py-5">
                      {getStatus(assignment.status)}
                    </td>

                    <td className="border-b border-neutral-200 px-4 py-5">
                      <button
                        onClick={() => setSelectedAssignment(assignment)}
                        className="whitespace-nowrap rounded-full bg-primary-default px-5 py-2 text-xs font-medium text-white transition-colors hover:opacity-90"
                      >
                        {t("content.assignments.view")}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-neutral-200 pt-4 text-sm text-text-form">
          <span>
            {t("content.assignments.total")}: {filteredAssignments.length}
          </span>

          <button
            onClick={() => {
              setSearch("");
              setSelectedGroup("all");
              setSelectedStatus("all");
            }}
            className="text-primary-default transition-colors hover:opacity-70"
          >
            {t("content.assignments.clearFilters")}
          </button>
        </div>
      </div>

      {selectedAssignment && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedAssignment(null)}
        >
          <div
            dir={direction}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[520px] rounded-2xl bg-header-background p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-text-form">
                {selectedAssignment.title}
              </h2>

              <button
                onClick={() => setSelectedAssignment(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-text-form hover:bg-light-gray"
                aria-label={t("content.assignments.close")}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="m18 6-12 12M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex flex-col gap-5 text-sm text-text-form">
              <div>
                <p className="mb-2 font-bold">
                  {t("content.assignments.columns.description")}
                </p>
                <p className="leading-7 text-neutral-500">
                  {selectedAssignment.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-8">
                <div>
                  <p className="mb-2 font-bold">
                    {t("content.assignments.columns.group")}
                  </p>
                  <p className="text-neutral-500">
                    {selectedAssignment.group}
                  </p>
                </div>

                <div>
                  <p className="mb-2 font-bold">
                    {t("content.assignments.columns.dueDate")}
                  </p>
                  <p className="text-neutral-500">
                    {selectedAssignment.dueDate}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2 font-bold">
                  {t("content.assignments.columns.status")}
                </p>
                {getStatus(selectedAssignment.status)}
              </div>
            </div>

            <button
              onClick={() => setSelectedAssignment(null)}
              className="mt-8 w-full rounded-full bg-primary-default py-3 text-sm font-medium text-white hover:opacity-90"
            >
              {t("content.assignments.close")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments;
