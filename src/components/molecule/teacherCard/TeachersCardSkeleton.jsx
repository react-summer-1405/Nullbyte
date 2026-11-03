export default function TeacherCardSkeleton() {
  return (
    <div className="flex w-full max-w-[280px] animate-pulse flex-col items-center rounded-3xl bg-[#E4E4E4] p-5">
      <div className="size-28 rounded-full bg-[#D5D5D5]" />

      <div className="mt-5 h-5 w-36 rounded-lg bg-[#D5D5D5]" />

      <div className="mt-3 h-4 w-24 rounded-lg bg-[#D5D5D5]" />

      <div className="mt-6 h-10 w-32 rounded-xl bg-[#D5D5D5]" />
    </div>
  );
}