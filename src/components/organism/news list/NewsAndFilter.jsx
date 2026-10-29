import { useState } from "react";
import { motion, LayoutGroup } from "motion/react";

import NewsFilter from "./NewsFilter";
import SortingHeader from "../../molecule/sorting header/SortingHeader";
import LastedNewsCard from "../../molecule/lastedNewsCards/lastedNewsCard";
import useNews from "../../../core/hooks/useNews";
import Pagination from "../../molecule/Pagination/Pagination";
import ErrorPage from "../../../pages/error/ErrorPage";

export default function NewsAndFilter() {
  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [currentPage, setCurrentPage] = useState(1);
const [selectedCategory, setSelectedCategory] = useState(null); 

  const { data, isLoading, isFetching, } = useNews(currentPage, searchQuery, selectedCategory);

  const itemsPerPage = 12;

  const currentNews = data?.news ?? [];

  const sortedNews = [...currentNews].sort((a, b) => {
  if (sortBy === "popular") {
    return (b.newsRate?.avg ?? 0) - (a.newsRate?.avg ?? 0);
  }

  if (sortBy === "mostViewed") {
    return (b.currentView ?? 0) - (a.currentView ?? 0);
  }

  return 0;
});

  const totalPages = Math.max(
    1,
    Math.ceil((data?.totalCount ?? 0) / itemsPerPage),
  );

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  return (
    <section className="w-full bg-background-default px-6 sm:px-8 lg:px-6"
    >
      <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        {/* Filters */}
        <div className="hidden min-w-0 lg:block">
          <NewsFilter
  searchQuery={searchQuery}
  onSearchChange={handleSearchChange}
  selectedCategory={selectedCategory}
  onCategoriesChange={(categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  }}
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
              isLoading={isLoading || isFetching}
          />

            <>
              <LayoutGroup>
                <motion.div
                  layout
                  className={`mt-6 grid gap-4 ${ viewMode === "grid"  ? "grid-cols-1 min-[1400px]:grid-cols-3"  : "grid-cols-1"}`}
                  transition={{
                    layout: {
                      duration: 0.85,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                >
                  {sortedNews.map((item, index) => (
                    <motion.div
                      key={item.id ?? index}
                      layout
                      initial={false}
                      animate={{
                        opacity: viewMode === "grid" ? 1 : 0.90,
                      }}
                      transition={{
                        layout: {
                          duration: 0.90,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        opacity: {
                          duration: 0.30,
                        },
                      }}
                      className="min-w-0 [&>div]:!w-full [&>div]:hover:!w-full"
                    >
                      <LastedNewsCard
                        title={item.title}
                        description={
                          item.miniDescribe?.length > 60
                            ? item.miniDescribe.slice(0, 60) + "..."
                            : item.miniDescribe
                        }
                        image={item.currentImageAddress}
                        views={item.currentView ?? 0}
                        category={item.newsCatregoryName}
                      />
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
          
        </div>
      </div>
    </section>
  );
}
