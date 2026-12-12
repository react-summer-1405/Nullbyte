import { useState } from "react";
import { ChevronDown, Search, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";

import { useTeachers } from "../../hooks/Usecourses";

const TeachersFilter = () => {
  const { t } = useTranslation("courseFilters");

  const [open, setOpen] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedTeachers, setSelectedTeachers] = useState([]);
  const [showAll, setShowAll] = useState(false);

  const { data, isLoading, isError } = useTeachers();

  const teachers = Array.isArray(data) ? data : [];

  const filteredTeachers = teachers.filter((teacher) =>
    (teacher.fullName ?? "")
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  const visibleTeachers =
    showAll || search.trim() ? filteredTeachers : filteredTeachers.slice(0, 5);

  const toggleTeacher = (id) => {
    setSelectedTeachers((prev) =>
      prev.includes(id)
        ? prev.filter((teacherId) => teacherId !== id)
        : [...prev, id],
    );
  };

  return (
    <div dir="rtl" className="w-full pb-5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between py-1 text-lg text-text"
      >
        <span>{t("teachers.title")}</span>

        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-input-background px-3 py-2">
              <Search size={20} className="shrink-0 text-input-text" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("teachers.searchPlaceholder")}
                className="w-full min-w-0 bg-transparent text-base text-text outline-none placeholder:text-input-text"
              />
            </div>

            <div className="mt-5 space-y-4">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex animate-pulse items-center gap-3"
                  >
                    <div className="h-5 w-5 shrink-0 rounded-md bg-[#E4E4E4]" />
                    <div className="h-4 w-28 rounded-full bg-[#E4E4E4]" />
                  </div>
                ))
              ) : isError ? (
                <p className="text-sm text-red-500">خطا در دریافت اساتید</p>
              ) : visibleTeachers.length === 0 ? (
                <p className="text-sm text-text-neutral">استادی پیدا نشد.</p>
              ) : (
                visibleTeachers.map((teacher, index) => {
                  const id = teacher.teacherId ?? teacher.id ?? index;
                  const checked = selectedTeachers.includes(id);

                  return (
                    <label
                      key={id}
                      className="flex w-full cursor-pointer items-center gap-3"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleTeacher(id)}
                        className="sr-only"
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

                      <span className="min-w-0 text-base leading-5 text-text">
                        {teacher.fullName}
                      </span>
                    </label>
                  );
                })
              )}
            </div>

            {!isLoading &&
              !isError &&
              !search.trim() &&
              filteredTeachers.length > 5 && (
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="mt-6 w-full text-center text-base text-primary-default hover:opacity-80"
                >
                  {showAll ? t("category.showLess") : t("category.showMore")}
                </button>
              )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TeachersFilter;
