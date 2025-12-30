"use client";

import { motion } from "framer-motion";
import { Generation } from "@/app/types/generation";

interface ProfileGenerationItemProps {
  g: Generation;
}

export function ProfileGenerationItem({ g }: ProfileGenerationItemProps) {
  const getStatusColor = () => {
    switch (g.status) {
      case "generating":
      case "pending":
        return "from-orange-500 to-pink-500";
      case "completed":
        return "from-green-500 to-emerald-500";
      case "failed":
      case "error":
        return "from-red-500 to-rose-500";
      case "invalid":
        return "from-yellow-500 to-orange-500";
      default:
        return "from-purple-500 to-pink-500";
    }
  };

  const getStatusText = () => {
    switch (g.status) {
      case "generating":
      case "pending":
        return `Generating ${g.progress}%`;
      case "completed":
        return "Completed";
      case "failed":
      case "error":
        return "Failed";
      case "invalid":
        return "Invalid";
      default:
        return "Pending";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-3 rounded-lg bg-neutral-800/80 hover:bg-neutral-800 p-3 transition-colors cursor-pointer"
    >
      {/* Status indicator with gradient */}
      <motion.div
        className={`h-10 w-10 rounded-full bg-gradient-to-br ${getStatusColor()} flex items-center justify-center text-xs font-semibold text-white flex-shrink-0`}
        animate={
          g.status === "generating" || g.status === "pending"
            ? {
                scale: [1, 1.1, 1],
              }
            : {}
        }
        transition={{
          duration: 2,
          repeat: g.status === "generating" || g.status === "pending" ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        {g.status === "generating" || g.status === "pending" ? (
          <span>{g.progress}%</span>
        ) : g.status === "completed" ? (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            ✓
          </motion.span>
        ) : g.status === "invalid" ? (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            ⚠
          </motion.span>
        ) : (
          <span>✗</span>
        )}
      </motion.div>

      <div className="flex-1 min-w-0">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="truncate text-xs font-medium text-white"
        >
          {g.prompt}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-[10px] text-neutral-400 mt-0.5"
        >
          {getStatusText()}
        </motion.p>
      </div>
    </motion.div>
  );
}