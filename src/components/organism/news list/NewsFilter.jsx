import { useState } from "react";
import { ChevronDown, Filter, Search, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const lessons = ["react js", "java", "java script", "python", "html", "css"];

export default function NewsFilter({ searchQuery, onSearchChange }) {
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [lessonsOpen, setLessonsOpen] = useState(true);
  const [showMore, setShowMore] = useState(false);
  const [selectedLessons, setSelectedLessons] = useState(["react js"]);
  const [catSearch, setcatSearch] = useState("");
  const filteredLessons = lessons.filter((lesson) =>
    lesson.toLowerCase().includes(catSearch.trim().toLowerCase()),
  );

  const toggleLesson = (lesson) => {
    setSelectedLessons((prev) =>
      prev.includes(lesson)
        ? prev.filter((item) => item !== lesson)
        : [...prev, lesson],
    );
  };

  return (
    <div className="w-full bg-background-carts rounded-2xl shadow-2xl p-5 text-text">
      <div className="  flex items-center rounded-xl bg-input-background px-3 py-2 gap-3">
        <Filter className="h-5 w-5 shrink-0 text-input-text" />
        <input
          type="text"
          placeholder="متن ورودی"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full min-w-0 bg-transparent text-base outline-none placeholder-text"
        />
      </div>

      <div className="mt-7">
        <button
          type="button"
          onClick={() => setCategoriesOpen(!categoriesOpen)}
          className="flex w-full items-center justify-between py-1 text-lg"
        >
          <span>دسته بندی ها</span>
          <motion.div
            animate={{ rotate: categoriesOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={24} />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {categoriesOpen && (
            <motion.div
              key="categories"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="py-3 text-sm text-input-text">
                دسته‌بندی‌ها به‌زودی اضافه می‌شوند.
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-2 border-b border-gray-300" />
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={() => setLessonsOpen(!lessonsOpen)}
          className="flex justify-between items-center w-full py-1 text-lg"
        >
          <span>دروس</span>
          <motion.div
            animate={{ rotate: lessonsOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={24} />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {lessonsOpen && (
            <motion.div
              key="lessons"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-5">
                <div className="bg-input-background  flex items-center rounded-xl px-4 py-2 gap-3 ">
                  <Search className="h-7 w-5 shrink-0 text-input-text" />
                  <input
                    type="text"
                    placeholder=""
                    value={catSearch}
                    onChange={(e) => setcatSearch(e.target.value)}
                    className="w-full min-w-0  text-base outline-none"
                  />
                </div>

                <div className="mt-6 space-y-5">
                  {(showMore || catSearch
                    ? filteredLessons
                    : filteredLessons.slice(0, 3)
                  ).map((lesson) => {
                    const checked = selectedLessons.includes(lesson);

                    return (
                      <label
                        key={lesson}
                        className="flex cursor-pointer items-center gap-3"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleLesson(lesson)}
                          className=" hidden"
                        />

                        <span
                          className={`flex items-center justify-center h-5 w-5 shrink-0 rounded-md border ${
                            checked
                              ? "border-primary-default bg-[#E8FAFE]"
                              : "border-[#AAA] bg-[#E8FAFE]"
                          }`}
                        >
                          {checked && (
                            <Check size={18} className="text-primary-default" />
                          )}
                        </span>

                        <span className="text-base text-text">{lesson}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="mt-2 border-t border-gray-300 pt-8">
                  <button
                    type="button"
                    onClick={() => setShowMore(!showMore)}
                    className="text-base text-primary-default"
                  >
                    {showMore ? "مشاهده کمتر" : "مشاهده‌ی بیشتر"}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
