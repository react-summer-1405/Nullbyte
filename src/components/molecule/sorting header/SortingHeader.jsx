import { useState } from "react";
import { Search, LayoutGrid, ChevronDown, Rows3 } from "lucide-react";
import Button from "../../atom/button/Button";
import { AnimatePresence, motion } from "motion/react";

export default function SortingHeader({
  searchQuery,
  isSearching,
  onSearchChange,
  onSortChange,
  viewMode,
  onViewModeChange,
  label1,
  label2,
  sortBy,
}) {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedSortValue, setSelectedSortValue] = useState("popular");

  const sortOptions = [
    { label: label1, value: "popular" },
    { label: label2, value: "mostViewed" },
  ];

  const selectedSort =
    sortOptions.find((option) => option.value === selectedSortValue) ??
    sortOptions[0];

  return (
    <>
      <div className="flex w-full flex-row justify-center gap-2 sm:items-center sm:gap-5">
        {isSearching && (
          <>
            {" "}
            <div className="order-1 hidden h-12 shrink-0 items-center gap-2 self-start rounded-2xl bg-input-background p-1 sm:self-auto lg:flex">
              <button
                type="button"
                onClick={() => onViewModeChange("grid")}
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  viewMode === "grid"
                    ? "bg-background-carts text-text"
                    : "text-text hover:bg-background-carts"
                }`}
              >
                <LayoutGrid size={24} strokeWidth={1.7} className="text-text" />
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
                <Rows3 size={24} strokeWidth={1.7} className="text-text" />
              </button>
            </div>
            <div className="order-2 flex h-12 min-w-0 flex-1 items-center self-start rounded-2xl bg-input-background px-2 sm:px-3">
              <Search
                size={22}
                strokeWidth={1.6}
                className="shrink-0 text-text"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="جستجو خبرها"
                className="min-w-0 flex-1 px-2 text-sm text-text outline-none placeholder-text"
              />
            </div>
          </>
        )}

        <div className="relative order-3 hidden w-full shrink-0 sm:w-auto lg:flex">
          <button
            type="button"
            onClick={() => setIsSortOpen((prev) => !prev)}
            className="flex h-12 w-full items-center justify-between gap-2 rounded-2xl bg-input-background px-5 text-[18px] text-text sm:w-auto"
          >
            <Rows3 size={23} strokeWidth={1.8} />

            <span className="whitespace-nowrap">{selectedSort.label}</span>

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
                className="absolute right-0 top-full z-20 mt-2 overflow-hidden rounded-2xl bg-input-background p-1 sm:w-44 lg:w-full"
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
                    className={`w-full rounded-lg px-3 py-2 text-right text-[18px] ${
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
          className="!mt-0 order-4 h-12 w-auto self-start rounded-2xl px-4 text-[20px] font-bold sm:text-base lg:hidden"
        >
          ترتیب و فیلتر
        </Button>
      </div>
    </>
  );
}
