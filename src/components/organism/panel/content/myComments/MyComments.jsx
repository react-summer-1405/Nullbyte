
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import useMyCoursesComments from "../../../../../core/hooks/useMyCoursesComments";
import useMyNewsComments from "../../../../../core/hooks/useMyNewsComments";
import { deleteCourseComment } from "../../../../../core/service/Delete";

const ITEMS_PER_PAGE = 5;

const formatDate = (date, language) => {
  if (!date) {
    return language.startsWith("fa") ? "نامشخص" : "Unknown";
  }

  return new Date(date).toLocaleDateString(
    language.startsWith("fa") ? "fa-IR" : "en-US",
    {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }
  );
};

const CommentsSkeleton = () => {
  return (
    <div className="flex flex-col gap-3 animate-pulse">
      <div className="grid grid-cols-[1.5fr_2fr_1fr_1.2fr_1fr] gap-3 bg-layout-background rounded-xl px-4 py-3">
        {[1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="h-3 bg-black/10 dark:bg-white/10 rounded"
          />
        ))}
      </div>

      {[1, 2, 3, 4, 5].map((item) => (
        <div
          key={item}
          className="grid grid-cols-[1.5fr_2fr_1fr_1.2fr_1fr] items-center gap-3 min-h-[68px] rounded-xl border border-black/10 dark:border-white/10 px-4 py-3"
        >
          <div className="h-3 w-3/4 bg-black/10 dark:bg-white/10 rounded" />
          <div className="h-3 w-full bg-black/10 dark:bg-white/10 rounded" />
          <div className="h-6 w-16 mx-auto bg-black/10 dark:bg-white/10 rounded-full" />
          <div className="h-3 w-16 mx-auto bg-black/10 dark:bg-white/10 rounded" />

          <div className="flex justify-center gap-2">
            <div className="w-8 h-8 bg-black/10 dark:bg-white/10 rounded-lg" />
            <div className="w-8 h-8 bg-black/10 dark:bg-white/10 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
};

const MyComments = () => {
  const { t, i18n } = useTranslation("panelContent");

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const language = i18n.resolvedLanguage || i18n.language;
  const direction = i18n.dir(language);

  const translate = (key) => t(`content.myComments.${key}`);

  const {
    data: coursesData,
    isLoading: coursesLoading,
    isError: coursesError,
    refetch: refetchCourses,
  } = useMyCoursesComments();

  const {
    data: newsData,
    isLoading: newsLoading,
    isError: newsError,
    refetch: refetchNews,
  } = useMyNewsComments();

  const deleteMutation = useMutation({
    mutationFn: deleteCourseComment,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["myCoursesComments"],
      });
    },
  });

  const [search, setSearch] = useState("");
  const [contentType, setContentType] = useState("courses");
  const [page, setPage] = useState(1);

  const isCourses = contentType === "courses";

  const isLoading = isCourses ? coursesLoading : newsLoading;
  const isError = isCourses ? coursesError : newsError;
  const refetch = isCourses ? refetchCourses : refetchNews;

  const comments = isCourses
    ? coursesData?.myCommentsDtos ?? []
    : newsData?.myNewsCommetDtos ?? [];

  const filteredComments = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return comments.filter((comment) => {
      const matchesSearch =
        !searchValue ||
        comment.title?.toLowerCase().includes(searchValue) ||
        comment.describe?.toLowerCase().includes(searchValue) ||
        comment.courseTitle?.toLowerCase().includes(searchValue);

      return matchesSearch;
    });
  }, [comments, search]);

  const totalPages = Math.ceil(
    filteredComments.length / ITEMS_PER_PAGE
  );

  const currentComments = filteredComments.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  useEffect(() => {
    if (totalPages > 0 && page > totalPages) {
      setPage(totalPages);
    }

    if (totalPages === 0 && page !== 1) {
      setPage(1);
    }
  }, [page, totalPages]);

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleContentType = (value) => {
    setContentType(value);
    setPage(1);
    deleteMutation.reset();
  };

  const handleViewContent = (comment) => {
    if (isCourses) {
      const courseId =
        comment.courseId || comment.course?.courseId;

      if (courseId) {
        navigate(`/course/${courseId}`);
      }

      return;
    }

    if (comment.newsId) {
      navigate(`/news/${comment.newsId}`);
    }
  };

  const handleDeleteComment = (commentId) => {
    if (!commentId || deleteMutation.isPending) return;

    deleteMutation.mutate(commentId);
  };

  if (isLoading) {
    return (
      <section dir={direction} className="w-full min-w-0">
        <h2 className="text-text text-xl font-bold mb-5">
          {translate("title")}
        </h2>

        <div className="w-full min-h-[480px] bg-form-background rounded-2xl p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-6">
            <div className="w-full sm:w-64">
              <div className="h-4 w-28 bg-layout-background rounded mb-3 animate-pulse" />
              <div className="h-10 w-full bg-layout-background rounded-lg animate-pulse" />
            </div>

            <div className="h-10 w-32 bg-layout-background rounded-lg animate-pulse" />
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[720px]">
              <CommentsSkeleton />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section dir={direction} className="w-full min-w-0">
        <h2 className="text-text text-xl font-bold mb-5">
          {translate("title")}
        </h2>

        <div className="w-full bg-form-background rounded-2xl p-8 text-center">
          <p className="text-text mb-4">
            {translate("loadError")}
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="bg-primary-default text-white rounded-lg px-5 py-2 cursor-pointer"
          >
            {translate("retry")}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section dir={direction} className="w-full min-w-0">
      <h2 className="text-text text-xl font-bold mb-5">
        {translate("title")}
      </h2>

      <div className="w-full min-h-[480px] bg-form-background rounded-2xl p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-6">
          <div className="w-full sm:w-64">
            <label className="block text-sm font-medium text-text mb-2">
              {translate("searchLabel")}
            </label>

            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={translate("searchPlaceholder")}
              className="w-full h-10 rounded-lg bg-layout-background text-text border border-black/10 dark:border-white/10 px-3 text-xs outline-none focus:border-primary-default placeholder:text-form-text-caption"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-form-text-caption">
              {translate("contentType")}
            </span>

            <select
              value={contentType}
              onChange={(e) => handleContentType(e.target.value)}
              className="h-10 min-w-28 rounded-lg border border-black/10 dark:border-white/10 bg-layout-background text-text text-xs px-3 outline-none cursor-pointer focus:border-primary-default"
            >
              <option value="courses">
                {translate("courses")}
              </option>

              <option value="news">
                {translate("news")}
              </option>
            </select>
          </div>
        </div>

        {deleteMutation.isError && (
          <div className="mb-4 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 px-4 py-3 text-xs">
            {translate("deleteError")}
          </div>
        )}

        <div className="w-full overflow-x-auto">
          <div className="min-w-[720px]">
            <div className="grid grid-cols-[1.5fr_2fr_1fr_1.2fr_1fr] items-center gap-3 bg-layout-background rounded-xl px-4 py-3 mb-3 text-xs text-form-text-caption">
              <span>{translate("columns.title")}</span>
              <span className="text-center">{translate("columns.details")}</span>
              <span className="text-center">{translate("columns.status")}</span>
              <span className="text-center">{translate("columns.date")}</span>
              <span className="text-center">{translate("columns.actions")}</span>
            </div>

            <div className="flex flex-col gap-3">
              {currentComments.length > 0 ? (
                currentComments.map((comment) => {
                  const courseId =
                    comment.courseId || comment.course?.courseId;

                  const isAccepted = comment.accept;

                  return (
                    <article
                      key={comment.id}
                      className="grid grid-cols-[1.5fr_2fr_1fr_1.2fr_1fr] items-center gap-3 min-h-[68px] rounded-xl border border-black/10 dark:border-white/10 bg-form-background px-4 py-3 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="min-w-0">
                        <p className="text-text text-xs font-semibold truncate">
                          {comment.title || translate("noTitle")}
                        </p>
                      </div>

                      <p className="text-xs text-form-text-caption leading-6 line-clamp-2 break-words">
                        {comment.describe || translate("noDescription")}
                      </p>

                      <div className="flex justify-center">
                        {isCourses ? (
                          <span
                            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] ${
                              isAccepted
                                ? "bg-success-default/10 text-success-default"
                                : "bg-danger-default/10 text-danger-default"
                            }`}
                          >
                            {isAccepted
                              ? translate("approved")
                              : translate("notApproved")}
                          </span>
                        ) : (
                          <span className="whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] bg-primary-default/10 text-primary-default">
                            {translate("registered")}
                          </span>
                        )}
                      </div>

                      <span className="text-center text-xs text-form-text-caption">
                        {formatDate(
                          comment.insertDate || comment.inserDate,
                          language
                        )}
                      </span>

                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          disabled={
                            isCourses ? !courseId : !comment.newsId
                          }
                          onClick={() => handleViewContent(comment)}
                          title={
                            isCourses
                              ? translate("viewCourse")
                              : translate("viewNews")
                          }
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-primary-default dark:text-cyan-300 bg-primary-default/10 dark:bg-cyan-300/15 hover:bg-primary-default hover:text-white dark:hover:bg-cyan-300 dark:hover:text-gray-900 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          disabled={
                            !isCourses ||
                            deleteMutation.isPending
                          }
                          onClick={() =>
                            handleDeleteComment(comment.id)
                          }
                          title={
                            isCourses
                              ? translate("delete")
                              : translate("newsDeleteUnavailable")
                          }
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-red-600 dark:text-red-400 bg-red-500/10 dark:bg-red-400/15 hover:bg-red-500 hover:text-white transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          {deleteMutation.isPending &&
                          deleteMutation.variables === comment.id ? (
                            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <svg
                              width="17"
                              height="17"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M3 6h18" />
                              <path d="M8 6V4h8v2" />
                              <path d="m19 6-1 14H6L5 6" />
                              <path d="M10 11v5M14 11v5" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })
              ) : (
                <div className="text-center py-16">
                  <p className="text-text text-sm font-semibold mb-2">
                    {translate("empty.title")}
                  </p>

                  <p className="text-form-text-caption text-xs">
                    {search.trim()
                      ? translate("empty.search")
                      : isCourses
                        ? translate("empty.courses")
                        : translate("empty.news")}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {totalPages > 0 && (
          <div className="flex justify-center items-center gap-1 mt-6">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
              className="w-8 h-8 rounded-lg bg-layout-background text-text text-sm disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              ‹
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                className={`w-8 h-8 rounded-lg text-xs cursor-pointer ${
                  page === pageNumber
                    ? "bg-primary-default text-white"
                    : "bg-layout-background text-text"
                }`}
              >
                {pageNumber.toLocaleString(
                  language.startsWith("fa") ? "fa-IR" : "en-US"
                )}
              </button>
            ))}

            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="w-8 h-8 rounded-lg bg-layout-background text-text text-sm disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              ›
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyComments;
