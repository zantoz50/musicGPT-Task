"use client";

import { motion } from "framer-motion";

interface InvalidStateProps {
  prompt?: string;
}

export function InvalidState({ prompt }: InvalidStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, x: -10 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="backdrop-blur-sm"
    >
      <div className="flex items-start gap-3">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-yellow-600/20"
        >
          <motion.span
            animate={{
              rotate: [0, -5, 5, -5, 0],
            }}
            transition={{
              duration: 0.5,
            }}
            className="text-2xl"
          >
            🥲
          </motion.span>
        </motion.div>

        <div className="flex-1 min-w-0">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-yellow-300 font-bold text-sm mb-1"
          >
            Invalid Prompt
          </motion.p>
          {prompt && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="text-sm text-neutral-300 mb-2 truncate"
            >
              {prompt}
            </motion.p>
          )}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-yellow-400/80 text-xs mb-1"
          >
            Your prompt does not seem to be valid.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="text-neutral-400 text-xs"
          >
            Please provide a prompt related to song creation, remixing, covers, or
            similar.
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}
