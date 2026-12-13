
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  const pages = Math.max(1, Number(totalPages) || 1);
  const current = Math.min(
    Math.max(1, Number(currentPage) || 1),
    pages
  );

  const getVisiblePages = () => {
    if (pages <= 5) {
      return Array.from(
        { length: pages },
        (_, index) => index + 1
      );
    }

    const start = Math.min(
      Math.max(1, current - 2),
      pages - 4
    );

    return Array.from(
      { length: 5 },
      (_, index) => start + index
    );
  };

  const visiblePages = getVisiblePages();

  const changePage = (page) => {
    if (page < 1 || page > pages || page === current) return;
    onPageChange(page);
  };

  const buttonClass =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-input-background text-text disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div
      dir="ltr"
      className="mt-8 flex w-full flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        disabled={current <= 1}
        onClick={() => changePage(current - 1)}
        className={buttonClass}
        aria-label="صفحه قبل"
      >
        <ChevronLeft size={20} />
      </button>

      {visiblePages[0] > 1 && (
        <>
          <button
            type="button"
            onClick={() => changePage(1)}
            className={buttonClass}
          >
            1
          </button>

          {visiblePages[0] > 2 && (
            <span className="px-1 text-text">...</span>
          )}
        </>
      )}

      {visiblePages.map((page) => (
        <button
          key={page}
          type="button"
          disabled={page === current}
          onClick={() => changePage(page)}
          aria-label={`صفحه ${page}`}
          aria-current={page === current ? "page" : undefined}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
            current === page
              ? "bg-primary-default text-white"
              : "bg-input-background text-text"
          }`}
        >
          {page}
        </button>
      ))}

      {visiblePages[visiblePages.length - 1] < pages && (
        <>
          {visiblePages[visiblePages.length - 1] < pages - 1 && (
            <span className="px-1 text-text">...</span>
          )}

          <button
            type="button"
            onClick={() => changePage(pages)}
            className={buttonClass}
          >
            {pages}
          </button>
        </>
      )}

      <button
        type="button"
        disabled={current >= pages}
        onClick={() => changePage(current + 1)}
        className={buttonClass}
        aria-label="صفحه بعد"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
