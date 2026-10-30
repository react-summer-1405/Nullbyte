
import { useState } from "react";
import { ChevronDown, Filter, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useQuery } from "@tanstack/react-query";

import { getNewsCategories } from "../../../core/service/Get";

export default function NewsFilter({
  searchQuery,
  onSearchChange,
  selectedCategory = null,
  onCategoriesChange,
   showSearch = true,
}) {
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const {
    data: categories = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["news-categories"],
    queryFn: getNewsCategories,
  });

  const toggleCategory = (id) => {
    onCategoriesChange(selectedCategory === id ? null : id);
  };

  return (
    <div className="w-full rounded-2xl bg-background-carts p-5 text-text shadow-2xl">

      
      {/* Search */}
      {showSearch && (
      <div className="flex items-center gap-3 rounded-xl bg-input-background px-3 py-2">
        <Filter className={`h-5 w-5 shrink-0 ${
      isLoading ? "text-news-skeleton" : "text-input-text"
    }`} />


{isLoading ? (
    <span className="mx-2 h-4 w-24 rounded-full bg-news-skeleton animate-pulse" />
  ) : (
        <input
          type="text"
          placeholder="جستجوی اخبار"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full min-w-0 bg-transparent text-base outline-none placeholder-text"
        />)}
      
      </div>
      )}

      {/* Categories */}
      <div className="mt-7">
        <button
          type="button"
          onClick={() => setCategoriesOpen(!categoriesOpen)}
          className="flex w-full items-center justify-between py-1 text-lg"
        >
           {isLoading ? (
    <span className="h-4 w-28 rounded-full bg-news-skeleton animate-pulse" />
  ) : (
    <span>دسته‌بندی اخبار</span>
  )}

          <motion.div
            animate={{ rotate: categoriesOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={24} className={
        isLoading ? "text-news-skeleton" : "text-text"} />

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
                {(categories ?? []).map((category) => {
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
                          <Check size={18} className="text-primary-default" />
                        )}
                      </span>

                      <span className="text-base text-text">
                        {category.categoryName}
                      </span>
                    </label>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-5 border-b border-gray-300" />
      </div>
    </div>
  );
}
