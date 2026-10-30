import { useState } from "react";
import { Search, LayoutGrid, ChevronDown, Rows3 } from "lucide-react";
import Button from "../../atom/button/Button";
import { AnimatePresence, motion } from "motion/react";

export default function SortingHeader({
  searchQuery,
  onSearchChange,
  onSortChange,
  viewMode,
  onViewModeChange,
  isLoading,
  mobileFilters,
}) {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedSortValue, setSelectedSortValue] = useState("popular");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const sortOptions = [
    { label: "محبوب‌ترین‌ها", value: "popular" },
    { label: "پربازدیدترین‌ها", value: "mostViewed" },
  ];

  const selectedSort =
    sortOptions.find((option) => option.value === selectedSortValue) ??
    sortOptions[0];

  return (
    <>
    <div className="flex w-full flex-row sm:items-center justify-center gap-2 sm:gap-5">
      <div className="order-1  hidden flex h-12 shrink-0 bg-input-background items-center gap-2 rounded-2xl  p-1 self-start sm:self-auto lg:flex">
        <button
          type="button"
          onClick={() => onViewModeChange("grid")}
          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
            viewMode === "grid"
              ? "bg-background-carts text-text"
              : "text-text hover:bg-background-carts"
          }`}
        >
          <LayoutGrid
            size={24}
            strokeWidth={1.7}
            className={isLoading ? "text-news-skeleton" : "text-text"}
          />
        </button>

        <button
          type="button"
          onClick={() => onViewModeChange("list")}
          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
            viewMode === "list"
              ? "bg-background-carts text-text"
              : "text-text hover:bg-background-carts"
          }`}
        >
          <Rows3
            size={24}
            strokeWidth={1.7}
            className={isLoading ? "text-news-skeleton" : "text-text"}
          />
        </button>
      </div>

      <div className="order-2 flex h-12 min-w-0 self-start flex-1 items-center rounded-2xl bg-input-background sm:px-3 px-2">
        <Search
          size={22}
          strokeWidth={1.6}
          className={`shrink-0 ${
            isLoading ? "text-news-skeleton" : "text-text"
          }`}
        />

        {isLoading ? (
          <span className="mx-2 h-4 w-24 rounded-full bg-news-skeleton animate-pulse" />
        ) : (
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="متن ورودی"
            className="min-w-0  flex-1 text-sm
         outline-none placeholder-text px-2 text-text"
          />
        )}
      </div>

      <div className="hidden lg:flex relative order-3 w-full shrink-0 sm:w-auto">
        <button
          type="button"
          onClick={() => setIsSortOpen((prev) => !prev)}
          className={`flex h-12 w-full items-center justify-between gap-2 rounded-2xl bg-input-background px-5 text-sm sm:w-auto ${
            isLoading ? "text-news-skeleton" : "text-text"
          }`}
        >
          <Rows3 size={23} strokeWidth={1.8} />

          {isLoading ? (
            <span className="bg-news-skeleton h-4 w-25 rounded-md animate-pulse"></span>
          ) : (
            <span className="whitespace-nowrap">{selectedSort.label}</span>
          )}

          <motion.div
            animate={{ rotate: isSortOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown size={18} />
          </motion.div>
        </button>

        <AnimatePresence>
          {isSortOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-input-background absolute right-0 top-full z-20 mt-2 overflow-hidden rounded-2xl p-1 sm:w-44 lg:w-full"
            >
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setSelectedSortValue(option.value);
                    onSortChange?.(option.value);
                    setIsSortOpen(false);
                  }}
                  className={`w-full rounded-lg px-3 py-2 text-right text-sm ${
                    selectedSortValue === option.value
                      ? "bg-[#E7F8FB] text-[#07687C]"
                      : "text-text"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Button
        theme="light_default_primary"
          onClick={() => setIsMobileMenuOpen(true)}
        className="!mt-0 order-4 w-auto h-12 self-start sm:text-base font-bold px-4 lg:hidden  text-[20px] rounded-2xl "
      >
        ترتیب و فیلتر
      </Button>
    </div>






<AnimatePresence>
  {isMobileMenuOpen && (
    <>
      {/* Background Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsMobileMenuOpen(false)}
        className="fixed inset-0 z-[99] bg-background-carts lg:hidden"
      />

      {/* Bottom Menu */}
      <motion.div   
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed bottom-0 left-0 right-0 z-[100] max-h-[85dvh] overflow-y-auto rounded-t-[28px] bg-background-default p-6 shadow-2xl lg:hidden"
      >
        {/* Menu Handle */}
        <div className="mb-6 flex justify-center">
          <div className="h-[6px] w-[50px] rounded-full bg-[#E4E4E4]" />
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl font-bold text-text">
            ترتیب و فیلتر
          </h3>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-sm text-text"
          >
            بستن
          </button>
        </div>

        {/* Sorting */}
        <div className="mb-6">
          <h4 className="mb-4 font-bold text-text">
            مرتب‌سازی بر اساس
          </h4>

          <div className="flex flex-col gap-3">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  setSelectedSortValue(option.value);
                  onSortChange?.(option.value);
                }}
                className={`rounded-xl p-4 text-right text-sm ${
                  selectedSortValue === option.value
                    ? "bg-[#E7F8FB] text-[#07687C]"
                    : "bg-input-background text-text"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div>
          <h4 className="mb-4 font-bold text-text">
            فیلتر دسته‌بندی
          </h4>

          {mobileFilters}
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(false)}
          className="mt-6 h-12 w-full rounded-2xl bg-[#0CBDE2] font-bold text-white"
        >
          مشاهده نتایج
        </button>
      </motion.div>
    </>
  )}
</AnimatePresence>
    </>
  );
}
