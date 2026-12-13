
import { useState } from "react";
import { ChevronDown, Filter, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";

import { useCourseType } from "../../hooks/Usecourses";
import { setRowsOfPage } from "../../../../../store/courses/CoursesStateManagment";

const CourseHoliding = () => {
  const { t } = useTranslation("courseFilters");
  const dispatch = useDispatch();

  const [open, setOpen] = useState(true);
  const [filter, setFilter] = useState([]);
  const [search, setSearch] = useState("");

  const { data, isLoading, isFetching } = useCourseType();

  const courseType = data?.data ?? [];
  const showSkeleton = isLoading || isFetching;

  const filteredCourseTypes = courseType.filter((item) =>
    (item.typeName ?? "")
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  const handleFilter = (id) => {
    const newFilter = filter.includes(id)
      ? filter.filter((selected) => selected !== id)
      : [id];

    setFilter(newFilter);

    dispatch(
      setRowsOfPage({
        key: "CourseTypeId",
        value: String(newFilter),
      })
    );
  };

  return (
    <div
      dir="rtl"
      className="w-full border-b border-[#CCCCCC] pb-5"
    >
      {/* Header */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between py-1 text-lg text-text"
      >
        <span>{t("courseHolding.title")}</span>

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
            {/* Search */}
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-input-background px-3 py-2">
              <Filter className="h-5 w-5 shrink-0 text-input-text" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("courseHolding.searchPlaceholder")}
                className="w-full min-w-0 bg-transparent text-base text-text outline-none placeholder:text-input-text"
              />
            </div>

            {/* Course Types */}
            <div className="mt-5 space-y-4">
              {showSkeleton ? (
                Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex animate-pulse items-center gap-3"
                  >
                    <div className="h-5 w-5 shrink-0 rounded-md bg-[#E4E4E4]" />
                    <div className="h-4 w-28 rounded-full bg-[#E4E4E4]" />
                  </div>
                ))
              ) : filteredCourseTypes.length === 0 ? (
                <p className="text-sm text-text-neutral">
                  موردی پیدا نشد.
                </p>
              ) : (
                filteredCourseTypes.map((item) => {
                  const checked = filter.includes(item.id);

                  return (
                    <label
                      key={item.id}
                      className="flex w-full cursor-pointer items-center gap-3"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleFilter(item.id)}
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
                          <Check
                            size={18}
                            className="text-primary-default"
                          />
                        )}
                      </span>

                      <span className="min-w-0 text-base leading-5 text-text">
                        {item.typeName}
                      </span>
                    </label>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CourseHoliding;
