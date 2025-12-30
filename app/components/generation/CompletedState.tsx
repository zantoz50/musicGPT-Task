"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface CompletedStateProps {
  prompt?: string;
  title?: string;
  description?: string;
  thumbnail?: string;
}

export function CompletedState({
  prompt,
  title,
  description,
  thumbnail,
}: CompletedStateProps) {
  const [showAnimation, setShowAnimation] = useState(true);

  useEffect(() => {
    // Hide initial animation after 2 seconds
    const timer = setTimeout(() => {
      setShowAnimation(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="relative"
    >
      {/* Completion animation overlay */}
      {showAnimation && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, delay: 1.7 }}
          className="absolute inset-0 z-10"
        >
          <div className="flex items-start gap-4">
            {/* Thumbnail Skeleton */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-neutral-700 relative"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-neutral-700 via-neutral-600 to-neutral-700"
                animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{ backgroundSize: "200% 100%" }}
              />
            </motion.div>

            <div className="flex-1 min-w-0">
              {/* Title Skeleton */}
              <motion.div
                className="h-4 w-40 bg-neutral-700 rounded mb-2 relative overflow-hidden"
                animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #2d2d2d 0%, #3a3a3a 50%, #2d2d2d 100%)",
                  backgroundSize: "200% 100%",
                }}
              />

              {/* Description Skeleton */}
              <motion.div
                className="h-3 w-64 bg-neutral-700 rounded mb-2 relative overflow-hidden"
                animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #2d2d2d 0%, #3a3a3a 50%, #2d2d2d 100%)",
                  backgroundSize: "200% 100%",
                }}
              />
              <motion.div
                className="h-3 w-48 bg-neutral-700 rounded relative overflow-hidden"
                animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #2d2d2d 0%, #3a3a3a 50%, #2d2d2d 100%)",
                  backgroundSize: "200% 100%",
                }}
              />
            </div>
          </div>
        </motion.div>
      )}

      {/* Content */}
      <div className="flex items-start gap-4">
        {/* Thumbnail */}
        {thumbnail && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: showAnimation ? 2 : 0 }}
            className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-neutral-700"
          >
            <img
              src={thumbnail}
              alt={title || prompt}
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}

        <div className="flex-1 min-w-0">
          {/* Title or Prompt */}
          {(title || prompt) && (
            <motion.h4
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: showAnimation ? 2 : 0.1 }}
              className="text-base font-semibold text-white mb-1 truncate"
            >
              {title || prompt}
            </motion.h4>
          )}

          {/* Description */}
          {description && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: showAnimation ? 2.1 : 0.2 }}
              className="text-sm text-neutral-400 mb-3 line-clamp-2"
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
