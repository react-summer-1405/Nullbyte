import { useState } from "react";
import { motion, LayoutGroup } from "motion/react";

import NewsFilter from "./NewsFilter";
import SortingHeader from "../../molecule/sorting header/SortingHeader";
import LastedNewsCard from "../../molecule/lastedNewsCards/lastedNewsCard";
import useNews from "../../../core/hooks/useNews";
import Pagination from "../../molecule/Pagination/Pagination";
import { Link } from "react-router-dom";

export default function NewsAndFilter() {
  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isPending, isError, error } = useNews(currentPage, searchQuery);

  const itemsPerPage = 12;

  const currentNews = data?.news ?? [];

  const totalPages = Math.max(
    1,
    Math.ceil((data?.totalCount ?? 0) / itemsPerPage),
  );

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  return (
    <section
      dir="rtl"
      className="w-full bg-background-default px-6 sm:px-8 lg:px-6"
    >
      <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        {/* Filters */}
        <div className="hidden min-w-0 lg:block">
          <NewsFilter
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
          />
        </div>

        {/* News */}
        <div className="min-w-0">
          <SortingHeader
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            sortBy={sortBy}
            onSortChange={setSortBy}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          {isPending ? (
            <p className="mt-6 text-center">در حال دریافت اخبار...</p>
          ) : isError ? (
            <p className="mt-6 text-center text-red-500">
              خطا در دریافت اخبار: {error.message}
            </p>
          ) : (
            <>
              <LayoutGroup>
                <motion.div
                  layout
                  dir="ltr"
                  className={`mt-6 grid gap-4 ${
                    viewMode === "grid"
                      ? "grid-cols-1 min-[1400px]:grid-cols-3"
                      : "grid-cols-1"
                  }`}
                  transition={{
                    layout: {
                      duration: 0.85,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                >
                  {currentNews.map((item, index) => (
                    <motion.div
                      key={item.id ?? index}
                      layout
                      initial={false}
                      dir="rtl"
                      animate={{
                        opacity: viewMode === "grid" ? 1 : 0.92,
                      }}
                      transition={{
                        layout: {
                          duration: 0.85,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        opacity: {
                          duration: 0.35,
                        },
                      }}
                      className="min-w-0 [&>a>div]:!w-full [&>a>div]:hover:!w-full"
                    >
                      <Link
                        to={`/news/${item.id}`}
                        className="block w-full"
                      >
                      <LastedNewsCard
                        title={item.title}
                        description={
                          item.miniDescribe?.length > 60
                            ? item.miniDescribe.slice(0, 60) + "..."
                            : item.miniDescribe
                        }
                        image={item.currentImageAddress}
                        views={item.newsRate?.count ?? 0}
                        lessons={0}
                      />
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </LayoutGroup>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
