"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState, useEffect } from "react";
import { useGenerationStore } from "@/app/store/generation.store";
import { GeneratingState } from "../components/generation/GeneratingState";
import { SkeletonLoader } from "../components/generation/SkeletonLoader";
import {
  ArrowVector,
  InfoVector,
  SettingIcon,
  WarnVector,
} from "../components/icons/profile";
import { FailedState } from "../components/generation/FailedState";
import { CompletedState } from "../components/generation/CompletedState";
import { InvalidState } from "../components/generation/InvalidState";
import { usePaginatedGenerations } from "../hooks/usePaginatedGenerations";

interface ProfilePopupProps {
  open: boolean;
  onClose: () => void;
}

export function ProfilePopup({ open, onClose }: ProfilePopupProps) {
  const [visible, setVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  const generations = useGenerationStore((s) => s.generations);
  const isLoadingMore = useGenerationStore((s) => s.isLoadingMore);
  const activeId = useGenerationStore((s) => s.activeId);
  const setLoadingMore = useGenerationStore((s) => s.setLoadingMore);

  // Separate normal generations from error/invalid ones
  const { normalGenerations, errorGeneration, invalidGeneration } =
    // eslint-disable-next-line react-hooks/preserve-manual-memoization
    useMemo(() => {
      const normal: typeof generations = [];
      let error: (typeof generations)[0] | undefined;
      let invalid: (typeof generations)[0] | undefined;

      generations.forEach((gen) => {
        if (gen.status === "error" || gen.status === "failed") {
          // Only keep the first error/failed
          if (!error) {
            error = gen;
          }
        } else if (gen.status === "invalid") {
          // Only keep the first invalid
          if (!invalid) {
            invalid = gen;
          }
        } else {
          normal.push(gen);
        }
      });

      return {
        normalGenerations: normal,
        errorGeneration: error,
        invalidGeneration: invalid,
      };
    }, [generations]);

  // Use pagination hook to show 4 items at a time
  const {
    visibleItems: recentGenerations,
    hasNext,
    hasPrevious,
    nextPage,
    previousPage,
    currentPage,
    totalPages,
  } = usePaginatedGenerations(normalGenerations, 4);

  const isEmpty =
    normalGenerations.length === 0 && !errorGeneration && !invalidGeneration;

  // Ensure component is mounted on client before showing animations
  // This prevents hydration mismatches by only showing animated content after mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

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

  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
      />

      {/* Popup */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -10 }}
        transition={{ duration: 0.2 }}
        className="fixed right-6 top-14 z-50 w-100 py-2 rounded-[20] bg-neutral-900 shadow-2xl border border-neutral-800 overflow-hidden max-h-[80vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-4 border-b border-neutral-800">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              {/* Gradient Ring Avatar */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-[60px] h-[60px] rounded-full p-[2px] bg-gradient-to-br from-orange-500 to-pink-500"
              >
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center font-semibold text-white">
                  J
                </div>
              </motion.div>

              {/* Name and Handle */}
              <div className="flex flex-col">
                <span className="text-white font-medium text-base leading-tight">
                  Johnny
                </span>
                <span className="text-neutral-400 text-sm leading-tight">
                  @johnny
                </span>
              </div>
            </div>

            <SettingIcon />
          </div>
        </div>

        {/* Credits */}
        <div className="px-4 py-3 border-b border-neutral-800">
          <div className="bg-[#212529] rounded-xl p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-neutral-400 text-stone-100">
                120 / 500 credits <InfoVector />
              </span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 text-[#777A80]  transition-colors"
              >
                Top Up <ArrowVector />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Credit Warning Sections */}
        {isMounted && visible && !isLoadingMore && !isEmpty &&  (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="relative px-4 py-3 border-b border-neutral-800"
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setVisible(false)}
              className="absolute top-3 right-3 z-10 h-6 w-6 rounded-full border border-neutral-600 text-white bg-neutral-900 hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-purple-500 flex items-center justify-center text-base font-bold transition-colors duration-200"
            >
              ×
            </motion.button>

            <div className="py-3">
              <div className="flex items-center justify-between rounded-xl border bg-[#25231F] px-3 py-4">
                {/* Left Section */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <WarnVector className="h-6 w-6 text-yellow-400" />
                    <p className="text-base font-medium text-yellow-400">
                      Insufficient credits
                    </p>
                  </div>
                  <p className="text-sm text-neutral-400">
                    Your credit balance : 0
                  </p>
                </div>

                {/* Right Section */}
                <button className="rounded-full border border-neutral-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-neutral-800">
                  Top Up
                </button>
              </div>
            </div>
          </motion.div>
        )}

        <div className="px-4 space-y-2 overflow-y-auto flex-1">
          {/* Empty State */}
          {isEmpty && (
            <div className="text-center text-neutral-400 py-6">
              No music generations yet. Submit a prompt to get started.
            </div>
          )}

          {/* Render normal generations (first 4) */}
          {!isEmpty && (
            <AnimatePresence mode="popLayout">
              {recentGenerations.map((gen) => {
                const isActive = gen.id === activeId;
                const progress = isActive ? gen.progress ?? 0 : 100;

                // Active item: show generating state
                if (
                  isActive &&
                  (gen.status === "generating" || gen.status === "pending")
                ) {
                  return (
                    <GeneratingState
                      key={gen.id}
                      progress={progress}
                      status="generating"
                      prompt={gen.prompt}
                    />
                  );
                }

                // Completed item
                if (gen.status === "completed") {
                  return (
                    <CompletedState
                      key={gen.id}
                      prompt={gen.prompt}
                      title={gen.title}
                      description={gen.description}
                      thumbnail={gen.thumbnail}
                    />
                  );
                }

                // Fallback: treat as completed
                return (
                  <CompletedState
                    key={gen.id}
                    prompt={gen.prompt}
                    title={gen.title}
                    description={gen.description}
                    thumbnail={gen.thumbnail}
                  />
                );
              })}
            </AnimatePresence>
          )}

          {/* Pagination Buttons - Show when there are more than 4 items */}
          {!isEmpty && (hasNext || hasPrevious) && !isLoadingMore && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="py-4 flex items-center justify-between gap-3"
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
                >
                  <SkeletonLoader />
                </motion.div>
              ))}
            </AnimatePresence>
          )}

          {/* Error/Invalid at the end - Only show once each */}
          <AnimatePresence mode="popLayout">
            {/* Invalid generation - always at the end */}
            {invalidGeneration && (
              <InvalidState
                key={`invalid-${invalidGeneration.id}`}
                prompt={invalidGeneration.prompt}
              />
            )}

            {/* Error/Failed generation - always at the very end */}
            {errorGeneration && (
              <FailedState
                key={`error-${errorGeneration.id}`}
                error={errorGeneration.error || "Generation failed"}
                prompt={errorGeneration.prompt}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}
