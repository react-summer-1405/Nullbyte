
export default function CourseCardSkeleton() {
  return (
    <div className="w-full animate-pulse rounded-2xl bg-default-light p-4 shadow-sm">
      <div className="h-40 w-full rounded-xl bg-light-gray" />

      <div className="mt-4 h-5 w-3/4 rounded bg-light-gray" />

      <div className="mt-3 h-4 w-full rounded bg-light-gray" />
      <div className="mt-2 h-4 w-2/3 rounded bg-light-gray" />

      <div className="mt-5 flex items-center justify-between">
        <div className="h-4 w-16 rounded bg-light-gray" />
        <div className="h-5 w-20 rounded bg-light-gray" />
      </div>
    </div>
  );
}
