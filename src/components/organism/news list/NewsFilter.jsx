
import { useState } from "react";
import { ChevronDown, Filter, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useQuery } from "@tanstack/react-query";

import { getNewsCategories } from "../../../core/service/Get";

export default function NewsFilter({
  selectedCategory = null,
  onCategoriesChange,
  showSearch = true,
}) {
  const [categoriesOpen, setCategoriesOpen] = useState(true);
  const [categorySearch, setCategorySearch] = useState("");
  const [showAllCategories, setShowAllCategories] = useState(false);

  const {
    data: categories = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["news-categories"],
    queryFn: getNewsCategories,
  });

  const filteredCategories = categories.filter((category) =>
    (category.categoryName ?? "")
      .toLowerCase()
      .includes(categorySearch.trim().toLowerCase())
  );

  const visibleCategories =
    showAllCategories || categorySearch.trim()
      ? filteredCategories
      : filteredCategories.slice(0, 5);

  const toggleCategory = (id) => {
    onCategoriesChange(selectedCategory === id ? null : id);
  };

  return (
    <div className="sticky top-7 self-start w-full rounded-2xl bg-background-carts p-5 text-text shadow-2xl">
      {showSearch && (
        <div className="flex items-center gap-3 rounded-xl bg-input-background px-3 py-2">
          <Filter className="h-5 w-5 shrink-0 text-input-text" />

          <input
            type="text"
            placeholder="جستجوی دسته‌بندی‌ها"
            value={categorySearch}
            onChange={(e) => setCategorySearch(e.target.value)}
            className="w-full min-w-0 bg-transparent text-base outline-none placeholder-text"
          />
        </div>
      )}

      <div className="mt-7">
        <button
          type="button"
          onClick={() => setCategoriesOpen((prev) => !prev)}
          className="flex w-full items-center justify-between py-1 text-lg"
        >
          <span>دسته‌بندی اخبار</span>

          <motion.div
            animate={{ rotate: categoriesOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={24} className="text-text" />
          </motion.div>
        </button>

        <AnimatePresence>
          {categoriesOpen && (
            <motion.div
              key="categories"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-5 space-y-5">
                {isLoading ? (
                  Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="flex animate-pulse items-center gap-3"
                    >
                      <div className="h-5 w-5 shrink-0 rounded-md bg-news-skeleton" />
                      <div className="h-4 w-28 rounded-full bg-news-skeleton" />
                    </div>
                  ))
                ) : isError ? (
                  <p className="text-sm text-red-500">
                    خطا در دریافت دسته‌بندی‌ها
                  </p>
                ) : filteredCategories.length === 0 ? (
                  <p className="text-sm text-text-neutral">
                    دسته‌بندی موردنظر پیدا نشد.
                  </p>
                ) : (
                  visibleCategories.map((category) => {
                    const checked = selectedCategory === category.id;

                    return (
                      <label
                        key={category.id}
                        className="flex cursor-pointer items-center gap-3"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCategory(category.id)}
                          className="hidden"
                        />

                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            checked
                              ? "border-primary-default bg-[#E8FAFE]"
                              : "border-[#AAA] bg-[#E8FAFE]"
                          }`}
                        >
                          {checked && (
                            <Check
                              size={18}
                              className="text-primary-default"
                            />
                          )}
                        </span>

                        <span className="text-base text-text">
                          {category.categoryName}
                        </span>
                      </label>
                    );
                  })
                )}
              </div>

              {!isLoading &&
                !isError &&
                !categorySearch.trim() &&
                filteredCategories.length > 5 && (
                  <button
                    type="button"
                    onClick={() =>
                      setShowAllCategories((prev) => !prev)
                    }
                    className="mt-6 w-full text-center text-base text-primary-default hover:opacity-80"
                  >
                    {showAllCategories
                      ? "نمایش کمتر"
                      : "نمایش بیشتر"}
                  </button>
                )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-5 border-b border-gray-300" />
      </div>
    </div>
  );
}
