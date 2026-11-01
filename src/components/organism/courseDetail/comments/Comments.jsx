import { useState } from "react";
import { useParams } from "react-router-dom";
import CommentDetailCard from "../../../molecule/commentCourseDetail/CommentDetailCard";
import CommentDetailReply from "../../../molecule/commentCourseDetail/CommentDetailReply";
import Button from "../../../atom/button/Button";
import useCourseComments from "../../../../core/hooks/useCourseDetail/useCourseComments";

export default function Comments() {
  const { courseId } = useParams();
  const [showAll, setShowAll] = useState(false);

  const {
    data: comments = [],
    isLoading,
    isError,
  } = useCourseComments(courseId);

  const mainComments = comments.filter((comment) => !comment.parentId);

  return (
    <section dir="rtl" className="max-w-[600px] pb-10">
      <div></div>
      <div className="flex w-full justify-between">
        <h2 className="mb-6 text-[22px] font-bold text-text min-[640px]:text-[24px] min-[1024px]:text-[32px]">
          نظرات
        </h2>

        <Button
          theme="light_default_primary"
          className="!mx-0 !mb-0 !mt-0 h-[50px] rounded-2xl px-5 text-base font-semibold hover:bg-primary-hover"
        >
          <img
            className="h-[30px] w-[24px]"
            src="/CourseDetail/comment add-02.png"
            alt=""
          />
          ارسال دیدگاه جدید
        </Button>
      </div>

      <div className="flex flex-col gap-5 rounded-[28px]">
        {isLoading ? (
          <p className="py-4 text-center text-form-text-caption">
            در حال دریافت نظرات...
          </p>
        ) : isError ? (
          <p className="py-4 text-center text-form-text-caption">
            دریافت نظرات با خطا مواجه شد.
          </p>
        ) : mainComments.length === 0 ? (
          <p className="py-4 text-center text-form-text-caption">
            هنوز نظری ثبت نشده است.
          </p>
        ) : (
          mainComments
            .slice(0, showAll ? mainComments.length : 2)
            .map((comment) => (
              <div
                key={comment.id}
                className="flex flex-col gap-5 rounded-[28px] bg-form-background p-5 shadow-card transition-[max-height] duration-1000 ease-in-out"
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

                {comments
                  .filter((reply) => reply.parentId === comment.id)
                  .map((reply) => (
                    <CommentDetailReply
                      key={reply.id}
                      comment={{
                        id: reply.id,
                        fullName: reply.author,
                        username: `کاربر ${reply.userId}`,
                        message: reply.describe,
                        title: reply.title,
                        avatar: reply.pictureAddress,
                      }}
                    />
                  ))}
              </div>
            ))
        )}
      </div>

      {mainComments.length > 2 && !isLoading && !isError && (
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
