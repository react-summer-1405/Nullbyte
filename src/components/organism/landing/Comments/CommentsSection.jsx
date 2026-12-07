
import { useState } from "react";
import { useQueries } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { getNewsComments } from "../../../../core/service/Get";
import Button from "../../../atom/button/Button";

const selectedComments = [
  {
    newsId: "69df4634-3acb-4ca0-bf76-85023fa29c63",
    commentId: "352454ea-b876-4c4b-a32e-b15267aee716",
  },
  {
    newsId: "69df4634-3acb-4ca0-bf76-85023fa29c63",
    commentId: "6aabc1d5-dcf7-4cda-a7e3-8f58193e5a68",
  },
  {
    newsId: "e8193333-68e8-4b3f-99a6-f810b23c0405",
    commentId: "afbec96b-3762-4ccd-be3b-0e9e7c6584da",
  },
  {
    newsId: "b4eb2e5e-2d8d-4590-952f-1520530e0fcd",
    commentId: "4edaf5d8-9e77-441d-9bd6-111299eaf877",
  },
];

function CommentsSection() {
  const { t } = useTranslation("commentsSection");

  const [activeIndex, setActiveIndex] = useState(0);

  const commentsQueries = useQueries({
    queries: selectedComments.map((item) => ({
      queryKey: ["newsComments", item.newsId],
      queryFn: () => getNewsComments(item.newsId),
      staleTime: 60 * 1000,
    })),
  });

  const comments = selectedComments
    .map((item, index) => {
      const response = commentsQueries[index].data;

      const commentsList = Array.isArray(response)
        ? response
        : response?.comments || response?.newsComments || [];

      const comment = commentsList.find(
        (comment) => comment.id === item.commentId,
      );

      if (!comment) return null;

      return {
        ...comment,
        newsId: item.newsId,
      };
    })
    .filter(Boolean);

  const isLoading = commentsQueries.some((query) => query.isLoading);

  if (isLoading) {
    return null;
  }

  return (
    <section className="my-16 block w-full overflow-hidden bg-landing-comment-background py-10 text-[#292929] max-[450px]:hidden">
      <div className="flex min-h-[400px] w-full flex-col items-center justify-center gap-10 lg:flex-row lg:gap-0">
        <div className="flex w-full flex-col justify-start gap-[25px] px-6 sm:w-[300px] sm:px-0 mx-10">
          <div className="h-[60px] w-full">
            <Button
              theme="light_default_link"
              className="!m-0 text-[16px] font-bold"
            >
              {t("label")}
            </Button>
          </div>

          <div className="w-full">
            <h2 className="text-[22px] font-bold text-text-h1">
              {t("title")}
            </h2>
          </div>

          <div className="w-full">
            <p className="text-[11px] font-bold text-form-text-caption">
              {t("description")}
            </p>
          </div>

          <div className="flex w-full items-center justify-between">
            <p className="text-[22px] font-bold text-text-h1">4.8</p>

            <div>
              <div
                dir="ltr"
                className="mb-[15px] flex items-center -space-x-4"
              >
                {[1, 2, 3].map((item) => (
                  <img
                    key={item}
                    src="/profile.jpg"
                    alt={t("student")}
                    className="h-[40px] w-[40px] rounded-full border-2 border-white object-cover"
                  />
                ))}

                <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full border-2 border-white bg-[#5CD3EC] text-[12px] font-bold text-[#054F5F]">
                  +15
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative h-[400px] w-full overflow-hidden sm:max-w-[700px]">
          <div
            dir="ltr"
            className="absolute left-0 top-1/2 flex items-center transition-transform duration-700 ease-in-out"
            style={{
              transform: `translate(${200 - activeIndex * 320}px, -50%)`,
            }}
          >
            {comments.map((comment, index) => (
              <article
                key={comment.id}
                dir="rtl"
                onClick={() => setActiveIndex(index)}
                className={`flex h-[300px] w-[300px] shrink-0 cursor-pointer flex-col justify-between rounded-xl p-5 shadow-[0_15px_35px_rgba(0,0,0,0.07)] transition-all duration-700 ease-in-out
                  ${
                    index === activeIndex
                      ? "h-[330px] bg-landing-comment-background-cart z-10"
                      : "bg-landing-comment-background-cart opacity-60 z-0"
                  }`}
              >
                <div>
                  <div className="mb-[15px] flex items-center justify-start gap-[5px]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <img
                        key={star}
                        src="/star.png"
                        alt=""
                        className="h-[13px] w-[13px]"
                      />
                    ))}
                  </div>

                  <p className="text-justify text-[14px] line-clamp-7 font-bold leading-7 text-text-h1">
                    {comment.describe}
                  </p>
                </div>

                <div className="flex items-center justify-start gap-[10px]">
                  <img
                    src={comment.pictureAddress || "/profile.jpg"}
                    alt={comment.author || t("user")}
                    className="h-[50px] w-[50px] rounded-full object-cover"
                  />

                  <div className="flex h-[40px] flex-col justify-between">
                    <p className="text-[12px] font-bold text-text-h1">
                      {comment.author || t("user")}
                    </p>

                    <p className="text-[12px] font-bold text-form-text-caption">
                      {t("submittedComment")}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CommentsSection;
