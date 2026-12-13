
import { useState } from "react";
import { ChevronDown, Filter, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";

import useTechnologies from "../../../../../../core/hooks/useTechnologies";
import { setRowsOfPage } from "../../../../../store/courses/CoursesStateManagment";

const Category = () => {
  const { t } = useTranslation("courseFilters");
  const dispatch = useDispatch();

  const [open, setOpen] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [search, setSearch] = useState("");
  const [checkedIds, setCheckedIds] = useState([]);

  const { data, isLoading, isFetching } = useTechnologies();

  const tech = data ?? [];
  const showSkeleton = isLoading || isFetching;

  const filteredTech = tech.filter((item) =>
    (item.techName ?? "")
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  const visibleTech =
    showAll || search.trim()
      ? filteredTech
      : filteredTech.slice(0, 5);

  const handleFilter = (id) => {
    const newTech = checkedIds.includes(id)
      ? checkedIds.filter((selected) => selected !== id)
      : [...checkedIds, id];

    setCheckedIds(newTech);

    dispatch(
      setRowsOfPage({
        key: "ListTech",
        value: String(newTech),
      })
    );

    dispatch(
      setRowsOfPage({
        key: "TechCount",
        value: newTech.length,
      })
    );
  };

  return (
    <div
      dir="rtl"
      className="w-full pb-5"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between py-1 text-lg text-text"
      >
        <span>{t("category.title")}</span>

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
              <Filter className="h-5 w-5 shrink-0 text-input-text" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("category.searchPlaceholder")}
                className="w-full min-w-0 bg-transparent text-base text-text outline-none placeholder:text-input-text"
              />
            </div>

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
              ) : visibleTech.length === 0 ? (
                <p className="text-sm text-text-neutral">
                  موردی پیدا نشد.
                </p>
              ) : (
                visibleTech.map((item) => {
                  const checked = checkedIds.includes(item.id);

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
                        {item.techName}
                      </span>
                    </label>
                  );
                })
              )}
            </div>


            {!showSkeleton &&
              !search.trim() &&
              filteredTech.length > 5 && (
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="mt-6 w-full text-center text-base text-primary-default hover:opacity-80"
                >
                  {showAll
                    ? t("category.showLess")
                    : t("category.showMore")}
                </button>
              )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Category;
