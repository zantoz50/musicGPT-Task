"use client";

import { motion } from "framer-motion";
import { WarnVector } from "../icons/profile";

interface FailedStateProps {
  error: string;
  prompt?: string;
}

export function FailedState({ error, prompt }: FailedStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, x: -10 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl bg-red-900/30 border  backdrop-blur-sm"
    >
      <div className=" border-b border-neutral-800">
        <div className="bg-[#27181E] p-4 rounded-lg flex items-center justify-between">
          <div className="flex-col ">
            <div className="flex items-center space-x-3 ">
              <WarnVector stroke="#EE0D37" />
              <p className="font-bold text-red-700">Oops! Server busy.</p>
            </div>
            <p className="text-sm text-gray-400">
              4.9K users in the queue.{" "}
              <span className="font-semibold underline">Retry</span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
