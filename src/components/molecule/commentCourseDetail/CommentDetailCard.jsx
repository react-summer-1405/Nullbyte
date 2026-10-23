export default function CommentDetailCard({ comment }) {
  return (
    <article className="w-full rounded-2xl p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <img
          src={'../../../../public/profile.jpg '}
          alt={comment.fullName}
          className="h-14 w-14 shrink-0 rounded-full object-cover sm:h-16 sm:w-16"
        />


        <div className="flex flex-col gap-2">
          <h3 className="min-[1024px]:text-[20px] font-bold text-text-h1">
            {comment.fullName}
          </h3>
          <span className="text-sm text-[#AAAAAA]">
            {comment.username}
          </span>
        </div>
      </div>

      <div className="my-3 h-px w-full bg-[#DDDDDD]" />

      <div className="text-right text-sm leading-6 text-[#999999]">
        {comment.title && (
          <p className="mb-1 ">{comment.title}</p>
        )}
        <p className="break-words">{comment.message}</p>
      </div>
    </article>
  );
}