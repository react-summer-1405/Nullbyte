
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import useNewsComments from "../../../../core/hooks/useNewsDetail/useNewsComment";
import useNewsReplies from "../../../../core/hooks/useNewsDetail/useNewsReplies";

import {
  addNewsCommentLike,
  addReplyNewsComment,
  addNewsComment,
} from "../../../../core/service/Post";

import CommentDetailCard from "../../../molecule/commentCourseDetail/CommentDetailCard";
import Button from "../../../atom/button/Button";

const emptyComments = [];

export default function Comments() {
  const { t } = useTranslation("newsDetails");

  const { newsId } = useParams();
  const queryClient = useQueryClient();

  const [showAll, setShowAll] = useState(false);
  const [message, setMessage] = useState("");

  const [showCommentForm, setShowCommentForm] = useState(false);
  const [commentTitle, setCommentTitle] = useState("");
  const [commentText, setCommentText] = useState("");
  const [isSendingComment, setIsSendingComment] = useState(false);

  const [likedComments, setLikedComments] = useState({});
  const [dislikedComments, setDislikedComments] = useState({});

  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [isSendingReply, setIsSendingReply] = useState(false);

  const {
    data: comments = emptyComments,
    isLoading,
    isError,
  } = useNewsComments(newsId);

  const showSkeleton = isLoading;

  const {
    data: replies = [],
    isLoading: isRepliesLoading,
    isError: isRepliesError,
  } = useNewsReplies(newsId);

  const mainComments = comments.filter((comment) => !comment.parentId);

  const getCommentReplies = (commentId) => {
    return replies.filter((reply) => reply.parentId === commentId);
  };

  useEffect(() => {
    const liked = {};
    const disliked = {};

    comments.forEach((comment) => {
      liked[comment.id] =
        comment.currentUserIsLike === true ||
        comment.currentUserIsLike === "1" ||
        comment.currentUserIsLike === 1;

      disliked[comment.id] =
        comment.currentUserIsDissLike === true ||
        comment.currentUserIsDissLike === "1" ||
        comment.currentUserIsDissLike === 1;
    });

    setLikedComments(liked);
    setDislikedComments(disliked);
  }, [comments]);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  const handleSubmitComment = async (event) => {
    event.preventDefault();

    if (!commentTitle.trim() || !commentText.trim()) {
      setMessage(t("comments.commentRequired"));
      return;
    }

    try {
      setIsSendingComment(true);

      const result = await addNewsComment(
        newsId,
        commentTitle.trim(),
        commentText.trim(),
      );

      console.log("پاسخ ثبت کامنت:", result);

      setCommentTitle("");
      setCommentText("");
      setShowCommentForm(false);

      setMessage(t("comments.commentSuccess"));

      await queryClient.invalidateQueries({
        queryKey: ["newsComments", newsId],
      });
    } catch (error) {
      setMessage(t("comments.commentError"));
      console.log("خطا در ثبت دیدگاه:", error);
    } finally {
      setIsSendingComment(false);
    }
  };

  const handleLike = async (comment) => {
    const isLiked = likedComments[comment.id];

    try {
      await addNewsCommentLike(comment.id, true);

      setLikedComments((prev) => ({
        ...prev,
        [comment.id]: !isLiked,
      }));

      setDislikedComments((prev) => ({
        ...prev,
        [comment.id]: false,
      }));

      setMessage(
        isLiked
          ? ` ${t("comments.likeRemoved")}✅`
          : ` ${t("comments.likeSuccess")}✅`,
      );

      await queryClient.invalidateQueries({
        queryKey: ["newsComments", newsId],
      });
    } catch (error) {
      setMessage(`${t("comments.likeError")}❌`);
      console.log("خطا در لایک کامنت:", error);
    }
  };

  const handleDislike = async (comment) => {
    const isDisliked = dislikedComments[comment.id];

    try {
      await addNewsCommentLike(comment.id, false);

      setDislikedComments((prev) => ({
        ...prev,
        [comment.id]: !isDisliked,
      }));

      setLikedComments((prev) => ({
        ...prev,
        [comment.id]: false,
      }));

      setMessage(
        isDisliked
          ? ` ${t("comments.dislikeRemoved")}✅`
          : ` ${t("comments.dislikeSuccess")}✅`,
      );

      await queryClient.invalidateQueries({
        queryKey: ["newsComments", newsId],
      });
    } catch (error) {
      setMessage(`${t("comments.dislikeError")}❌`);
      console.log("خطا در دیسلایک کامنت:", error);
    }
  };

  const handleReplyClick = (commentId) => {
    setReplyingTo(replyingTo === commentId ? null : commentId);

    setReplyText("");
  };

  const handleSubmitReply = async (event, comment) => {
    event.preventDefault();

    if (!replyText.trim()) {
      setMessage(t("comments.replyRequired"));
      return;
    }

    try {
      setIsSendingReply(true);

      await addReplyNewsComment(newsId, "", replyText.trim(), comment.id);

      setReplyText("");
      setReplyingTo(null);

      setMessage(`✅ ${t("comments.replySuccess")}`);

      await queryClient.invalidateQueries({
        queryKey: ["newsReplies", newsId],
      });
    } catch (error) {
      setMessage(`${t("comments.replyError")}❌`);
      console.log("خطا در ثبت پاسخ:", error);
    } finally {
      setIsSendingReply(false);
    }
  };

  if (!showSkeleton && isError) {
    return <p>{t("comments.commentsError")}</p>;
  }

  return (
    <section dir="rtl" className="relative pb-10">
      {message && (
        <p
          role="status"
          className="fixed top-[40px] left-1/2 z-50 -translate-x-1/2 rounded-2xl bg-white px-5 py-3 text-sm text-gray-800 shadow-lg"
        >
          {message}
        </p>
      )}

      <div className="flex w-full justify-between">
        <h2 className="mb-6 text-[22px] font-bold text-text min-[640px]:text-[24px] min-[1024px]:text-[32px]">
          {showSkeleton ? (
            <span className="block h-8 w-28 rounded-md bg-[#E4E4E4] animate-pulse" />
          ) : (
            t("comments.title")
          )}
        </h2>

        <Button
          onClick={() => {
            if (!showSkeleton) {
              setShowCommentForm(!showCommentForm);
            }
          }}
          theme="light_default_primary"
          className="!mx-0 !mb-0 !mt-0 h-[45px] rounded-2xl px-5 text-base font-semibold hover:bg-primary-hover"
        >
          <img
            className="h-[24px] w-[24px]"
            src="/CourseDetail/comment add-02.png "
            alt=""
          />

          {showSkeleton ? (
            <span className="h-4 w-28 rounded-md bg-[#E4E4E4] animate-pulse" />
          ) : (
            t("comments.sendNewComment")
          )}
        </Button>
      </div>

      {!showSkeleton && showCommentForm && (
        <form
          onSubmit={handleSubmitComment}
          className="mb-5 flex flex-col gap-3 rounded-2xl bg-form-background p-5 shadow-card"
        >
          <input
            value={commentTitle}
            onChange={(event) => setCommentTitle(event.target.value)}
            placeholder={t("comments.commentTitle")}
            className="w-full rounded-xl bg-comment-reply-background p-3 text-sm text-text outline-none"
          />

          <textarea
            value={commentText}
            onChange={(event) => {
              setCommentText(event.target.value);
              event.target.style.height = "auto";
              event.target.style.height = event.target.scrollHeight + "px";
            }}
            placeholder={t("comments.commentText")}
            rows={2}
            className="w-full resize-none rounded-xl bg-comment-reply-background p-3 text-sm text-text outline-none"
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setShowCommentForm(false);
                setCommentTitle("");
                setCommentText("");
              }}
              className="rounded-xl px-4 py-2 text-sm text-text"
            >
              {t("comments.cancel")}
            </button>

            <button
              type="submit"
              disabled={isSendingComment}
              className="rounded-xl bg-primary-default px-4 py-2 text-sm text-white disabled:opacity-50"
            >
              {isSendingComment
                ? t("comments.sending")
                : t("comments.submitComment")}
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-col gap-5 rounded-[28px]">
        {showSkeleton ? (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-5 rounded-[28px] bg-form-background p-5 shadow-card">
              <div className="flex items-center gap-3">
                <div className="h-14 w-14 shrink-0 rounded-full bg-[#E4E4E4] animate-pulse" />
                <div className="flex flex-col gap-3">
                  <span className="h-5 w-36 rounded-md bg-[#E4E4E4] animate-pulse" />
                  <span className="h-4 w-24 rounded-md bg-[#E4E4E4] animate-pulse" />
                </div>
              </div>

              <span className="h-5 w-40 rounded-md bg-[#E4E4E4] animate-pulse" />
              <span className="h-4 w-full rounded-md bg-[#E4E4E4] animate-pulse" />
              <span className="h-4 w-[85%] rounded-md bg-[#E4E4E4] animate-pulse" />

              <div className="flex gap-8">
                <span className="h-5 w-12 rounded-md bg-[#E4E4E4] animate-pulse" />
                <span className="h-5 w-12 rounded-md bg-[#E4E4E4] animate-pulse" />
                <span className="h-5 w-16 rounded-md bg-[#E4E4E4] animate-pulse" />
              </div>
            </div>

            <div className="flex flex-col gap-5 rounded-[28px] bg-form-background p-5 shadow-card">
              <div className="flex items-center gap-3">
                <div className="h-14 w-14 shrink-0 rounded-full bg-[#E4E4E4] animate-pulse" />
                <div className="flex flex-col gap-3">
                  <span className="h-5 w-32 rounded-md bg-[#E4E4E4] animate-pulse" />
                  <span className="h-4 w-20 rounded-md bg-[#E4E4E4] animate-pulse" />
                </div>
              </div>

              <span className="h-5 w-44 rounded-md bg-[#E4E4E4] animate-pulse" />
              <span className="h-4 w-full rounded-md bg-[#E4E4E4] animate-pulse" />
              <span className="h-4 w-[70%] rounded-md bg-[#E4E4E4] animate-pulse" />

              <div className="flex gap-8">
                <span className="h-5 w-12 rounded-md bg-[#E4E4E4] animate-pulse" />
                <span className="h-5 w-12 rounded-md bg-[#E4E4E4] animate-pulse" />
                <span className="h-5 w-16 rounded-md bg-[#E4E4E4] animate-pulse" />
              </div>
            </div>
          </div>
        ) : mainComments.length === 0 ? (
          <p className="py-4 text-center text-form-text-caption">
            {t("comments.noComments")}
          </p>
        ) : (
          mainComments
            .slice(0, showAll ? mainComments.length : 2)
            .map((comment) => {
              const isLiked = likedComments[comment.id] ?? false;
              const isDisliked = dislikedComments[comment.id] ?? false;
              const commentReplies = getCommentReplies(comment.id);

              return (
                <div
                  key={comment.id}
                  className="flex flex-col gap-5 rounded-[28px] bg-form-background p-5 shadow-card"
                >
                  <CommentDetailCard
                    comment={{
                      id: comment.id,
                      fullName: comment.userFullName || t("comments.user"),
                      username: `${t("comments.user")} ${comment.userId}`,
                      message: comment.describe,
                      title: comment.title,
                      avatar:
                        comment.userPicture ||
                        comment.user?.currentPictureAddress ||
                        "/profile.jpg",
                    }}
                  />

                  <div className="flex items-center gap-10">
                    <div className="flex gap-5">
                      <button
                        type="button"
                        onClick={() => handleLike(comment)}
                        className="flex items-center gap-2"
                      >
                        <img
                          className="h-6 w-6 dark:hidden cursor-pointer"
                          src={
                            isLiked
                              ? "/CourseDetail/like-active.png"
                              : "/CourseDetail/like.png"
                          }
                          alt={t("like")}
                        />

                        <img
                          className="hidden h-6 w-6 dark:block cursor-pointer"
                          src={
                            isLiked
                              ? "/CourseDetail/like-dark-active.png"
                              : "/CourseDetail/like-dark.png"
                          }
                          alt={t("like")}
                        />

                        <span className="text-sm text-text">
                          {comment.likeCount ?? 0}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDislike(comment)}
                        className="flex items-center gap-2"
                      >
                        <img
                          className="h-6 w-6 dark:hidden cursor-pointer"
                          src={
                            isDisliked
                              ? "/CourseDetail/dislike-active.png"
                              : "/CourseDetail/dislike.png"
                          }
                          alt={t("dislike")}
                        />

                        <img
                          className="hidden h-6 w-6 dark:block cursor-pointer"
                          src={
                            isDisliked
                              ? "/CourseDetail/dislike-dark-active.png"
                              : "/CourseDetail/dislike-dark.png"
                          }
                          alt={t("dislike")}
                        />

                        <span className="text-sm text-text">
                          {comment.dissLikeCount ?? 0}
                        </span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleReplyClick(comment.id)}
                      className="flex items-center gap-2 text-sm text-text cursor-pointer"
                    >
                      <img
                        src="/CourseDetail/reply.png "
                        alt={t("comments.reply")}
                        className="h-5 w-5 dark:hidden"
                      />
                      <img
                        src="/CourseDetail/reply-dark.png"
                        alt={t("comments.reply")}
                        className="hidden h-5 w-5 dark:block"
                      />
                      {t("comments.reply")}
                    </button>
                  </div>

                  {replyingTo === comment.id && (
                    <form
                      onSubmit={(event) => handleSubmitReply(event, comment)}
                      className="flex flex-col gap-3"
                    >
                      <textarea
                        value={replyText}
                        onChange={(event) => setReplyText(event.target.value)}
                        placeholder={t("comments.replyText")}
                        rows={3}
                        className="w-full resize-none rounded-2xl border border-light-gray bg-form-background p-4 text-sm text-text outline-none focus:border-primary-default"
                      />

                      <div className="flex gap-3">
                        <button
                          type="submit"
                          disabled={isSendingReply}
                          className="rounded-xl bg-primary-default px-5 py-2 text-white disabled:opacity-50"
                        >
                          {isSendingReply
                            ? t("comments.sending")
                            : t("comments.submitReply")}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setReplyingTo(null);
                            setReplyText("");
                          }}
                          className="rounded-xl border border-light-gray px-5 py-2 text-text"
                        >
                          {t("comments.cancel")}
                        </button>
                      </div>
                    </form>
                  )}

                  {isRepliesLoading ? (
                    <p className="text-sm text-form-text-caption">
                      {t("comments.loadingReplies")}
                    </p>
                  ) : isRepliesError ? (
                    <p className="text-sm text-red-500">
                      {t("comments.repliesError")}
                    </p>
                  ) : (
                    <div className="mr-5 flex flex-col gap-3">
                      {commentReplies.map((reply) => (
                        <div
                          key={reply.id}
                          className="rounded-2xl border-r-3 border-primary-disabled bg-comment-reply-background p-2"
                        >
                          <CommentDetailCard
                            comment={{
                              id: reply.id,
                              fullName:
                                reply.userFullName || t("comments.user"),
                              username: `${t("comments.user")} ${reply.userId}`,
                              message: reply.describe,
                              title: reply.title,
                              avatar:
                                reply.userPicture ||
                                reply.user?.currentPictureAddress ||
                                "/profile.jpg",
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
        )}
      </div>

      {!showSkeleton && mainComments.length > 2 && (
        <div dir="ltr" className="w-full pt-10">
          <Button
            onClick={() => setShowAll(!showAll)}
            theme="light_default_bordered"
            className="!mx-0 !mb-0 !mt-0 !px-10 rounded-2xl border border-[1.5px] text-base"
          >
            {showAll
              ? t("comments.showLess")
              : t("comments.showMore")}
          </Button>
        </div>
      )}
    </section>
  );
}
