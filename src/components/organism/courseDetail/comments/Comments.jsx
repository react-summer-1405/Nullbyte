import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import CommentDetailCard from "../../../molecule/commentCourseDetail/CommentDetailCard";
import Button from "../../../atom/button/Button";
import useCourseComments from "../../../../core/hooks/useCourseDetail/useCourseComments";
import { getCourseReplies } from "../../../../core/service/Get";
import {
  addCourseCommentLike,
  addCourseCommentDissLike,
  addReplyCourseComment,
  addCommentCourse,
} from "../../../../core/service/Post";

export default function Comments() {
  const { courseId } = useParams();
  const queryClient = useQueryClient();

  const [showAll, setShowAll] = useState(false);
  const [message, setMessage] = useState("");
  const [likedComments, setLikedComments] = useState({});
  const [dislikedComments, setDislikedComments] = useState({});
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [isSendingReply, setIsSendingReply] = useState(false);

  const [showCommentForm, setShowCommentForm] = useState(false);
  const [commentTitle, setCommentTitle] = useState("");
  const [commentText, setCommentText] = useState("");
  const [isSendingComment, setIsSendingComment] = useState(false);

  const {
    data: comments = [],
    isLoading,
    isError,
  } = useCourseComments(courseId);
  const showSkeleton = isLoading ;

  const mainComments = comments.filter((comment) => !comment.parentId);

  const { data: repliesByComment = {} } = useQuery({
    queryKey: [
      "courseReplies",
      courseId,
      mainComments.map((comment) => comment.id),
    ],
    queryFn: async () => {
      const replies = await Promise.all(
        mainComments.map(async (comment) => {
          const data = await getCourseReplies(courseId, comment.id);

          return {
            commentId: comment.id,
            replies: data,
          };
        }),
      );

      const result = {};

      replies.forEach((item) => {
        result[item.commentId] = item.replies;
      });

      return result;
    },
    enabled: !!courseId && mainComments.length > 0,
    staleTime: 60 * 1000,
  });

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

  const handleLike = async (comment) => {
     setMessage("در حال ارسال  ...");
    try {
      await addCourseCommentLike(comment.id);
      setMessage("✅ لایک کامنت با موفقیت ثبت شد.");

      setLikedComments((prev) => ({
        ...prev,
        [comment.id]: true,
      }));

      setDislikedComments((prev) => ({
        ...prev,
        [comment.id]: false,
      }));

      await queryClient.invalidateQueries({
        queryKey: ["courseComments", courseId],
      });
    } catch (error) {
      setMessage("ثبت لایک کامنت با خطا مواجه شد. ❌");
      console.log("خطا در لایک کامنت:", error);
    }
  };

  const handleDislike = async (comment) => {
    setMessage("در حال ارسال  ...");

    try {
      await addCourseCommentDissLike(comment.id);
      setMessage("✅ دیسلایک کامنت با موفقیت ثبت شد.");

      setDislikedComments((prev) => ({
        ...prev,
        [comment.id]: true,
      }));

      setLikedComments((prev) => ({
        ...prev,
        [comment.id]: false,
      }));

      await queryClient.invalidateQueries({
        queryKey: ["courseComments", courseId],
      });
    } catch (error) {
      setMessage("ثبت دیسلایک کامنت با خطا مواجه شد. ❌");
      console.log("خطا در دیسلایک کامنت:", error);
    }
  };

  const handleSubmitComment = async (event) => {
    event.preventDefault();

    if (!commentTitle.trim() || !commentText.trim()) {
      setMessage("لطفاً عنوان و متن دیدگاه را وارد کن.");
      return;
    }

    try {
      setIsSendingComment(true);

      const result = await addCommentCourse(
        courseId,
        commentTitle.trim(),
        commentText.trim(),
      );

      console.log("پاسخ ثبت کامنت:", result);

      setCommentTitle("");
      setCommentText("");
      setShowCommentForm(false);
      setMessage("✅ دیدگاه با موفقیت ثبت شد.");

      await queryClient.invalidateQueries({
        queryKey: ["courseComments", courseId],
      });
    } catch (error) {
      setMessage("ثبت دیدگاه با خطا مواجه شد. ❌");
      console.log("خطا در ثبت دیدگاه:", error);
    } finally {
      setIsSendingComment(false);
    }
  };

  const handleSubmitReply = async (event, comment) => {
    event.preventDefault();

    if (!replyText.trim()) {
      setMessage("لطفاً متن پاسخ را بنویس.");
      return;
    }

    try {
      setIsSendingReply(true);

      await addReplyCourseComment(comment.id, courseId, "", replyText.trim());

      setReplyText("");
      setReplyingTo(null);
      setMessage("✅ پاسخ کامنت با موفقیت ثبت شد.");

      await queryClient.invalidateQueries({
        queryKey: ["courseReplies", courseId],
      });
    } catch (error) {
      setMessage("ثبت پاسخ کامنت با خطا مواجه شد. ❌");
      console.log("خطا در ثبت پاسخ:", error);
    } finally {
      setIsSendingReply(false);
    }
  };

  if (!showSkeleton && isError) {
    return <p>دریافت نظرات با خطا مواجه شد.</p>;
  }

  return (
    <section dir="rtl" className="relative  pb-10">
      {message && (
        <p
          role="status"
          className="fixed top-[40px] left-1/2 z-50 -translate-x-1/2 rounded-2xl bg-white px-5 py-3 text-sm text-gray-800 shadow-lg"
        >
          {message}
        </p>
      )}

      <div className="flex w-full justify-between">
        {showSkeleton ? (
          <span className="mb-6 h-8 w-28 rounded-lg bg-[#E4E4E4] animate-pulse" />
        ) : (
          <h2 className="mb-6 text-[22px] font-bold text-text min-[640px]:text-[24px] min-[1024px]:text-[32px]">
            نظرات
          </h2>
        )}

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
            src="/CourseDetail/comment add-02.png"
            alt=""
          />

          {showSkeleton ? (
            <span className="h-4 w-28 rounded-md bg-[#E4E4E4] animate-pulse" />
          ) : (
            "ارسال دیدگاه جدید"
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
            placeholder="عنوان دیدگاه"
            className="w-full rounded-xl bg-comment-reply-background p-3 text-sm text-text outline-none"
          />

          <textarea
            value={commentText}
            onChange={(event) => {
              setCommentText(event.target.value);
              event.target.style.height = "auto";
              event.target.style.height = event.target.scrollHeight + "px";
            }}
            placeholder="متن دیدگاه خود را بنویسید..."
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
              انصراف
            </button>

            <button
              type="submit"
              disabled={isSendingComment}
              className="rounded-xl bg-primary-default px-4 py-2 text-sm text-white disabled:opacity-50"
            >
              {isSendingComment ? "در حال ارسال..." : "ثبت دیدگاه"}
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-col gap-5 rounded-[28px]">
        {showSkeleton ? (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-5 rounded-[28px] bg-form-background p-5 shadow-card animate-pulse">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 shrink-0 rounded-full bg-[#E4E4E4]" />

                <div className="flex flex-col gap-3">
                  <span className="h-5 w-36 rounded-md bg-[#E4E4E4]" />
                  <span className="h-4 w-24 rounded-md bg-[#E4E4E4]" />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <span className="h-5 w-[45%] rounded-md bg-[#E4E4E4]" />
                <span className="h-4 w-full rounded-md bg-[#E4E4E4]" />
                <span className="h-4 w-[80%] rounded-md bg-[#E4E4E4]" />
              </div>

              <div className="flex gap-6">
                <span className="h-6 w-14 rounded-md bg-[#E4E4E4]" />
                <span className="h-6 w-14 rounded-md bg-[#E4E4E4]" />
                <span className="h-6 w-20 rounded-md bg-[#E4E4E4]" />
              </div>
            </div>

            <div className="flex flex-col gap-5 rounded-[28px] bg-form-background p-5 shadow-card animate-pulse">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 shrink-0 rounded-full bg-[#E4E4E4]" />

                <div className="flex flex-col gap-3">
                  <span className="h-5 w-36 rounded-md bg-[#E4E4E4]" />
                  <span className="h-4 w-24 rounded-md bg-[#E4E4E4]" />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <span className="h-5 w-[45%] rounded-md bg-[#E4E4E4]" />
                <span className="h-4 w-full rounded-md bg-[#E4E4E4]" />
                <span className="h-4 w-[80%] rounded-md bg-[#E4E4E4]" />
              </div>

              <div className="flex gap-6">
                <span className="h-6 w-14 rounded-md bg-[#E4E4E4]" />
                <span className="h-6 w-14 rounded-md bg-[#E4E4E4]" />
                <span className="h-6 w-20 rounded-md bg-[#E4E4E4]" />
              </div>
            </div>
          </div>
        ) : mainComments.length === 0 ? (
          <p className="py-4 text-center text-form-text-caption">
            هنوز نظری ثبت نشده است.
          </p>
        ) : (
          mainComments
            .slice(0, showAll ? mainComments.length : 2)
            .map((comment) => {
              const isLiked = likedComments[comment.id] ?? false;
              const isDisliked = dislikedComments[comment.id] ?? false;
              const commentReplies = repliesByComment[comment.id] ?? [];

              return (
                <div
                  key={comment.id}
                  className="flex flex-col gap-5 rounded-[28px] bg-form-background p-5 shadow-card"
                >
                  <CommentDetailCard
                    comment={{
                      id: comment.id,
                      fullName: comment.author,
                      username: `کاربر ${comment.userId}`,
                      message: comment.describe,
                      title: comment.title,
                      avatar: comment.pictureAddress,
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
                          alt="لایک"
                        />
                        <img
                          className="hidden h-6 w-6 dark:block cursor-pointer"
                          src={
                            isLiked
                              ? "/CourseDetail/like-dark-active.png"
                              : "/CourseDetail/like-dark.png"
                          }
                          alt="لایک"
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
                          alt="دیسلایک"
                        />
                        <img
                          className="hidden h-6 w-6 dark:block cursor-pointer"
                          src={
                            isDisliked
                              ? "/CourseDetail/dislike-dark-active.png"
                              : "/CourseDetail/dislike-dark.png"
                          }
                          alt="دیسلایک"
                        />
                        <span className="text-sm text-text">
                          {comment.disslikeCount ?? 0}
                        </span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setReplyingTo(
                          replyingTo === comment.id ? null : comment.id,
                        );
                        setReplyText("");
                      }}
                      aria-label="پاسخ به کامنت"
                      aria-expanded={replyingTo === comment.id}
                      className="flex items-center gap-2 text-sm text-text cursor-pointer"
                    >
                      <img
                        className="h-6 w-6 dark:hidden"
                        src="/CourseDetail/reply.png"
                        alt="پاسخ"
                      />
                      <img
                        className="hidden h-6 w-6 dark:block"
                        src="/CourseDetail/reply-dark.png"
                        alt="پاسخ"
                      />
                      پاسخ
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
                        placeholder="پاسخ خود را بنویسید..."
                        rows={3}
                        className="w-full resize-none rounded-2xl border border-light-gray bg-form-background p-4 text-sm text-text outline-none focus:border-primary-default"
                      />

                      <div className="flex gap-3">
                        <button
                          type="submit"
                          disabled={isSendingReply}
                          className="rounded-xl bg-primary-default px-5 py-2 text-white disabled:opacity-50 cursor-pointer"
                        >
                          {isSendingReply ? "در حال ارسال..." : "ارسال پاسخ"}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setReplyingTo(null);
                            setReplyText("");
                          }}
                          className="rounded-xl border border-light-gray px-5 py-2 text-text cursor-pointer"
                        >
                          انصراف
                        </button>
                      </div>
                    </form>
                  )}

                  {commentReplies.map((reply) => (
                    <div
                      key={reply.id}
                      className="mr-5 rounded-2xl border-r-3 border-primary-disabled bg-comment-reply-background pr-4"
                    >
                      <CommentDetailCard
                        comment={{
                          id: reply.id,
                          fullName: reply.author,
                          username: `کاربر ${reply.userId}`,
                          message: reply.describe,
                          title: reply.title,
                          avatar: reply.pictureAddress,
                        }}
                      />
                    </div>
                  ))}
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
            {showAll ? "نمایش کمتر" : "مشاهده بیشتر"}
          </Button>
        </div>
      )}
    </section>
  );
}
