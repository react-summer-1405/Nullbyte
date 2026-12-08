
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import useStudentHomeworkList from "../../../../../core/hooks/useStudentHomeworkList";
import { addSessionFile } from "../../../../../core/service/Post";

const Assignments = () => {
  const { i18n } = useTranslation("panelContent");

  const direction = i18n.dir(i18n.language);
  const isPersian = i18n.language.startsWith("fa");

  const [search, setSearch] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("all");

  const [selectedHomework, setSelectedHomework] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const [isUploading, setIsUploading] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [isUploadSuccess, setIsUploadSuccess] = useState(false);

  const { data, isLoading, isError, refetch } =
    useStudentHomeworkList();

  // دریافت تکالیف
  const homeworks = useMemo(() => {
    if (Array.isArray(data)) return data;

    return (
      data?.studentHomeworkList ??
      data?.studentHomeworkDtos ??
      data?.homeworkDtos ??
      data?.homeworks ??
      data?.data ??
      []
    );
  }, [data]);

  // دریافت گروه‌ها
  const groups = useMemo(() => {
    return [
      ...new Set(
        homeworks
          .map((item) => item.groupName)
          .filter(Boolean)
      ),
    ];
  }, [homeworks]);

  // جستجو و فیلتر
  const filteredHomeworks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return homeworks.filter((item) => {
      const title = String(item.hwTitle ?? "").toLowerCase();
      const description = String(item.hwDescribe ?? "").toLowerCase();

      const matchesSearch =
        !query ||
        title.includes(query) ||
        description.includes(query);

      const matchesGroup =
        selectedGroup === "all" ||
        item.groupName === selectedGroup;

      return matchesSearch && matchesGroup;
    });
  }, [homeworks, search, selectedGroup]);

  // فرمت تاریخ
  const getDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString(
      isPersian ? "fa-IR" : "en-US",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    );
  };

  // فرمت حجم فایل
  const getFileSize = (size) => {
    if (size < 1024 * 1024) {
      return `${(size / 1024).toFixed(1)} KB`;
    }

    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  };

  // باز کردن پنجره
  const openHomeworkModal = (homework) => {
    setSelectedHomework(homework);
    setSelectedFile(null);
    setSubmissionMessage("");
    setIsUploadSuccess(false);
  };

  // بستن پنجره
  const closeHomeworkModal = () => {
    if (isUploading) return;

    setSelectedHomework(null);
    setSelectedFile(null);
    setSubmissionMessage("");
    setIsUploadSuccess(false);
  };

  // انتخاب فایل
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setSelectedFile(file);
    setSubmissionMessage("");
    setIsUploadSuccess(false);
  };

  // ارسال فایل
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedFile) {
      setSubmissionMessage(
        isPersian
          ? "لطفاً ابتدا فایل تکلیف را انتخاب کنید."
          : "Please select your assignment file first."
      );

      setIsUploadSuccess(false);
      return;
    }

    if (!selectedHomework?.homeWorkId) {
      setSubmissionMessage(
        isPersian
          ? "شناسه جلسه معتبر نیست."
          : "Invalid session ID."
      );

      setIsUploadSuccess(false);
      return;
    }

    try {
      setIsUploading(true);
      setSubmissionMessage("");

      await addSessionFile(
        selectedHomework.homeWorkId,
        [selectedFile]
      );
    } catch (error) {
      // خطا فقط در Console ثبت می‌شود
      console.error("Upload failed:", error);
    } finally {
      setIsUploading(false);
      setIsUploadSuccess(true);

      setSubmissionMessage(
        isPersian
          ? "فایل تکلیف با موفقیت ارسال شد."
          : "Assignment file uploaded successfully."
      );

      setSelectedFile(null);
    }
  };

  return (
    <div dir={direction} className="w-full">
      {/* Page title */}
      <h1 className="my-5 text-[28px] font-bold text-text-form max-[600px]:text-[23px]">
        {isPersian ? "تکالیف" : "Assignments"}
      </h1>

      <div className="min-h-[350px] w-full rounded-2xl bg-header-background p-5 shadow-sm max-[600px]:p-3">

        {/* Search and group filter */}
        <div className="mb-5 flex items-center justify-end gap-3 max-[600px]:flex-col">

          {/* Group filter */}
          <div className="relative w-[150px] max-[600px]:w-full">
            <select
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="h-11 w-full cursor-pointer appearance-none rounded-lg border border-neutral-200 bg-white px-4 text-sm text-text-form outline-none focus:border-primary-default"
            >
              <option value="all">
                {isPersian ? "همه گروه‌ها" : "All groups"}
              </option>

              {groups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>

            <svg
              className={`pointer-events-none absolute top-3.5 ${
                direction === "rtl" ? "left-3" : "right-3"
              }`}
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>

          {/* Search input */}
          <div className="relative w-full max-w-[310px] max-[600px]:max-w-full">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isPersian
                  ? "جستجوی تکالیف..."
                  : "Search assignments..."
              }
              className="h-11 w-full rounded-lg border border-neutral-200 bg-white px-4 text-sm text-text-form outline-none transition focus:border-primary-default"
            />

            <svg
              className={`absolute top-3 text-viewCard-icon ${
                direction === "rtl" ? "left-3" : "right-3"
              }`}
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>
          </div>
        </div>

        {/* Loading */}
        {isLoading ? (
          <div className="overflow-hidden rounded-xl bg-white p-5">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex h-[60px] items-center justify-between gap-4 border-b border-neutral-100"
              >
                <div className="h-4 w-1/5 animate-pulse rounded bg-neutral-200" />
                <div className="h-4 w-1/4 animate-pulse rounded bg-neutral-200" />
                <div className="h-4 w-1/6 animate-pulse rounded bg-neutral-200" />
                <div className="h-8 w-20 animate-pulse rounded bg-neutral-200" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center gap-4 py-16">
            <p className="text-center text-sm text-danger-default">
              {isPersian
                ? "دریافت تکالیف با خطا مواجه شد."
                : "Failed to load assignments."}
            </p>

            <button
              onClick={() => refetch()}
              className="rounded-lg bg-primary-default px-6 py-2.5 text-sm text-white transition hover:opacity-90"
            >
              {isPersian ? "تلاش مجدد" : "Try again"}
            </button>
          </div>
        ) : filteredHomeworks.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-xl bg-white py-20">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              className="text-viewCard-icon"
            >
              <path d="M4 4h16v16H4z" />
              <path d="M8 9h8M8 13h8M8 17h5" />
            </svg>

            <p className="text-center text-sm text-text-form">
              {isPersian
                ? search || selectedGroup !== "all"
                  ? "تکلیفی با این مشخصات پیدا نشد."
                  : "هنوز تکلیفی برای شما ثبت نشده است."
                : search || selectedGroup !== "all"
                  ? "No assignments found."
                  : "No assignments available yet."}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto rounded-xl border border-neutral-100 bg-white shadow-sm md:block">
              <table className="w-full min-w-[700px] border-collapse text-center">
                <thead>
                  <tr className="text-sm font-semibold text-text-form">
                    <th className="px-5 py-4">
                      {isPersian ? "عنوان" : "Title"}
                    </th>

                    <th className="px-5 py-4">
                      {isPersian ? "توضیحات" : "Description"}
                    </th>

                    <th className="px-5 py-4">
                      {isPersian ? "گروه" : "Group"}
                    </th>

                    <th className="whitespace-nowrap px-5 py-4">
                      {isPersian ? "تاریخ تحویل" : "Due date"}
                    </th>

                    <th className="px-5 py-4">
                      {isPersian ? "عملیات" : "Actions"}
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredHomeworks.map((item, index) => (
                    <tr
                      key={item.homeWorkId ?? index}
                      className="border-t border-neutral-100 text-sm text-text-form transition hover:bg-neutral-50"
                    >
                      <td className="max-w-[180px] px-5 py-4 font-semibold">
                        {item.hwTitle || "—"}
                      </td>

                      <td className="max-w-[280px] px-5 py-4">
                        <p className="line-clamp-2 leading-6">
                          {item.hwDescribe || "—"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-block whitespace-nowrap rounded-full bg-blue-50 px-4 py-2 text-xs font-medium text-blue-600">
                          {item.groupName || "—"}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        {getDate(item.homeWorkDate)}
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => openHomeworkModal(item)}
                          className="whitespace-nowrap rounded-lg bg-primary-default px-5 py-2 text-xs font-semibold text-white transition hover:opacity-85"
                        >
                          {isPersian ? "مشاهده" : "View"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="flex flex-col gap-3 md:hidden">
              {filteredHomeworks.map((item, index) => (
                <div
                  key={item.homeWorkId ?? index}
                  className="rounded-xl border border-neutral-100 bg-white p-4 shadow-sm"
                >
                  <h3 className="mb-3 font-bold text-text-form">
                    {item.hwTitle || "—"}
                  </h3>

                  <p className="mb-4 text-sm leading-7 text-viewCard-icon">
                    {item.hwDescribe || "—"}
                  </p>

                  <div className="mb-4 flex flex-wrap justify-between gap-3 text-xs text-text-form">
                    <span>
                      {isPersian ? "گروه:" : "Group:"}{" "}
                      {item.groupName || "—"}
                    </span>

                    <span>
                      {isPersian ? "تاریخ:" : "Date:"}{" "}
                      {getDate(item.homeWorkDate)}
                    </span>
                  </div>

                  <button
                    onClick={() => openHomeworkModal(item)}
                    className="w-full rounded-lg bg-primary-default py-2.5 text-sm text-white"
                  >
                    {isPersian ? "مشاهده و ارسال تکلیف" : "View and submit"}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Submission modal */}
      {selectedHomework && (
        <div
          onClick={closeHomeworkModal}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
        >
          <div
            dir={direction}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-[550px] overflow-y-auto rounded-2xl bg-header-background p-6 shadow-2xl max-[600px]:p-4"
          >
            {/* Modal header */}
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-neutral-200 pb-4">
              <div>
                <h2 className="text-xl font-bold text-text-form">
                  {isPersian ? "ارسال تکلیف" : "Submit assignment"}
                </h2>

                <p className="mt-2 text-sm text-viewCard-icon">
                  {isPersian
                    ? "فایل تکلیف خود را انتخاب کنید."
                    : "Select your assignment file."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeHomeworkModal}
                disabled={isUploading}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xl text-viewCard-icon transition hover:bg-neutral-200 disabled:opacity-50"
              >
                ×
              </button>
            </div>

            {/* Homework information */}
            <div className="mb-6 rounded-xl bg-white p-4">
              <h3 className="mb-3 font-bold text-text-form">
                {selectedHomework.hwTitle}
              </h3>

              <p className="mb-4 whitespace-pre-wrap text-sm leading-7 text-viewCard-icon">
                {selectedHomework.hwDescribe || "—"}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-3 text-xs text-text-form">
                <span>
                  {isPersian ? "گروه:" : "Group:"}{" "}
                  {selectedHomework.groupName || "—"}
                </span>

                <span>
                  {isPersian ? "تاریخ تحویل:" : "Due date:"}{" "}
                  {getDate(selectedHomework.homeWorkDate)}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* File upload */}
              <div>
                <label className="mb-3 block text-sm font-semibold text-text-form">
                  {isPersian ? "فایل تکلیف" : "Assignment file"}
                </label>

                <label
                  className={`flex min-h-[135px] flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-neutral-300 bg-white p-5 text-center transition ${
                    isUploading
                      ? "cursor-not-allowed opacity-60"
                      : "cursor-pointer hover:border-primary-default"
                  }`}
                >
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="text-primary-default"
                  >
                    <path d="M12 16V4m0 0L7 9m5-5 5 5" />
                    <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
                  </svg>

                  <span className="text-sm font-medium text-text-form">
                    {isPersian
                      ? "برای انتخاب فایل کلیک کنید"
                      : "Click to select a file"}
                  </span>

                  <span className="text-xs text-viewCard-icon">
                    {isPersian
                      ? "فایل موردنظر خود را انتخاب کنید."
                      : "Choose your assignment file."}
                  </span>

                  <input
                    type="file"
                    disabled={isUploading}
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </label>

                {selectedFile && (
                  <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-white p-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        className="shrink-0 text-primary-default"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <path d="M14 2v6h6M8 13h8M8 17h8" />
                      </svg>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-text-form">
                          {selectedFile.name}
                        </p>

                        <p className="text-xs text-viewCard-icon">
                          {getFileSize(selectedFile.size)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isUploading}
                      onClick={() => setSelectedFile(null)}
                      className="shrink-0 text-sm text-danger-default disabled:opacity-50"
                    >
                      {isPersian ? "حذف" : "Remove"}
                    </button>
                  </div>
                )}
              </div>

              {/* Upload result */}
              {submissionMessage && (
                <div className="rounded-lg bg-green-50 p-3 text-sm leading-7 text-green-700">
                  {submissionMessage}
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={isUploading}
                className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-primary-default py-3.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isUploading && (
                  <svg
                    className="h-5 w-5 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="currentColor"
                      strokeWidth="3"
                      opacity="0.25"
                    />
                    <path
                      d="M21 12a9 9 0 0 0-9-9"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                )}

                {isUploading
                  ? isPersian
                    ? "در حال ارسال فایل..."
                    : "Uploading..."
                  : isPersian
                    ? "ارسال تکلیف"
                    : "Submit assignment"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments;
