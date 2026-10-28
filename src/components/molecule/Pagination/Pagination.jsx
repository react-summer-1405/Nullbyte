

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  const pages = Math.max(1, totalPages);

  return (
    <div
      dir="ltr"
      className="mt-8 flex w-full items-center justify-center gap-2"
    >
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="flex h-10 w-10 items-center justify-center rounded-xl
        bg-input-background text-text
        disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={20} />
      </button>

      {Array.from({ length: pages }, (_, index) => {
        const page = index + 1;

        return (
          <button
            key={page}
            type="button"
            disabled={page === currentPage}
            onClick={() => onPageChange(page)}
            className={`flex h-10 w-10 items-center justify-center
              rounded-xl text-sm font-bold ${
                currentPage === page
                  ? "bg-primary-default text-white"
                  : "bg-input-background text-text"
              }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        disabled={currentPage >= pages}
        onClick={() => onPageChange(currentPage + 1)}
        className="flex h-10 w-10 items-center justify-center rounded-xl
        bg-input-background text-text
        disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
