
import CommentDetailCard from "../commentCourseDetail/CommentDetailCard";

export default function CommentDetailReply({ comment }) {
  return (
    <div className="rounded-2xl border-r-4 border-[#00C2E8] bg-comment-reply-background p-4 sm:p-5">
      <CommentDetailCard comment={comment} />
    </div>
  );
}
