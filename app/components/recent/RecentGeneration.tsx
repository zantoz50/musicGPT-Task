"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo } from "react";
import { useGenerationStore } from "@/app/store/generation.store";
import { GenerationCard } from "../generation/GenerationCard";
import { EmptyState } from "../generation/EmptyState";
import { SkeletonLoader } from "../generation/SkeletonLoader";
import { usePaginatedGenerations } from "@/app/hooks/usePaginatedGenerations";

export function RecentGenerations() {
  const generations = useGenerationStore((s) => s.generations);
  const isLoadingMore = useGenerationStore((s) => s.isLoadingMore);
  const setLoadingMore = useGenerationStore((s) => s.setLoadingMore);

  // Filter out error/invalid generations (only show normal ones)
  const normalGenerations = useMemo(() => {
    return generations.filter(
      (gen) => gen.status !== "error" && gen.status !== "failed" && gen.status !== "invalid"
    );
  }, [generations]);

  // Use pagination hook to show 4 items at a time
  const {
    visibleItems: paginatedGenerations,
    hasNext,
    hasPrevious,
    nextPage,
    previousPage,
    currentPage,
    totalPages,
  } = usePaginatedGenerations(normalGenerations, 4);

  const isEmpty = normalGenerations.length === 0;

  const handleNext = () => {
    setLoadingMore(true);
    setTimeout(() => {
      nextPage();
      setLoadingMore(false);
    }, 500);
  };

  const handlePrevious = () => {
    setLoadingMore(true);
    setTimeout(() => {
      previousPage();
      setLoadingMore(false);
    }, 500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6">
      <motion.h3
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-lg font-semibold text-white mb-6"
      >
        Recent Generations
      </motion.h3>

      <AnimatePresence mode="popLayout">
        {/* Empty State */}
        {isEmpty && (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <EmptyState />
          </motion.div>
        )}

        {/* Generations List */}
        {!isEmpty && (
          <motion.div
            key="generations-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {paginatedGenerations.map((g, index) => (
              <motion.div
                key={g.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <GenerationCard g={g} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Skeleton Loaders - Show while loading more */}
        {isLoadingMore && (
          <AnimatePresence>
            {[...Array(2)].map((_, i) => (
              <motion.div
                key={`skeleton-${i}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: i * 0.1 }}
                className="pb-2"
              >
                <SkeletonLoader />
              </motion.div>
            ))}
          </AnimatePresence>
        )}

        {/* Pagination Buttons - Show when there are more than 4 items */}
        {!isEmpty && (hasNext || hasPrevious) && !isLoadingMore && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="pt-4 flex items-center justify-between gap-3"
          >
            {/* Previous Button */}
            <motion.button
              onClick={handlePrevious}
              disabled={!hasPrevious}
              whileHover={hasPrevious ? { scale: 1.02 } : {}}
              whileTap={hasPrevious ? { scale: 0.98 } : {}}
              className={`flex-1 py-3 px-4 rounded-xl border font-medium transition-colors flex items-center justify-center gap-2 ${
                hasPrevious
                  ? "bg-neutral-800 hover:bg-neutral-700 border-neutral-700 text-white cursor-pointer"
                  : "bg-neutral-900 border-neutral-800 text-neutral-600 cursor-not-allowed"
              }`}
            >
              <motion.svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={
                  hasPrevious
                    ? {
                        x: [0, -4, 0],
                      }
                    : {}
                }
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <polyline points="15 18 9 12 15 6" />
              </motion.svg>
              <span>Previous</span>
            </motion.button>

            {/* Page Indicator */}
            {totalPages > 1 && (
              <div className="text-sm text-neutral-400 px-3">
                {currentPage + 1} / {totalPages}
              </div>
            )}

            {/* Next Button */}
            <motion.button
              onClick={handleNext}
              disabled={!hasNext}
              whileHover={hasNext ? { scale: 1.02 } : {}}
              whileTap={hasNext ? { scale: 0.98 } : {}}
              className={`flex-1 py-3 px-4 rounded-xl border font-medium transition-colors flex items-center justify-center gap-2 ${
                hasNext
                  ? "bg-neutral-800 hover:bg-neutral-700 border-neutral-700 text-white cursor-pointer"
                  : "bg-neutral-900 border-neutral-800 text-neutral-600 cursor-not-allowed"
              }`}
            >
              <span>Next</span>
              <motion.svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={
                  hasNext
                    ? {
                        x: [0, 4, 0],
                      }
                    : {}
                }
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <polyline points="9 18 15 12 9 6" />
              </motion.svg>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}