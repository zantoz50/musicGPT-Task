/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { PromtActions } from "./PromtActions";
import { MotionGlowBorder } from "./AnimationsGlow";

const placeholders = [
  "Describe your song",
  "Add lyrics",
  "Choose a style",
  "Pick instruments",
];

interface PromptBoxProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
}

export function PromptBox({ value, onChange, onSubmit }: PromptBoxProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Ensure component is mounted on client before showing animations
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  // Cycle placeholder text every 3s
  useEffect(() => {
    if (!isMounted) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isMounted]);

  const handleSubmit = () => {
    if (value.trim() && onSubmit) {
      onSubmit();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      handleSubmit();
    }
  };

  const isDisabled = !value.trim();

  return (
    <div className="flex flex-col items-center justify-center min-h-[13vh] px-4">
      <h1 className="text-3xl font-semibold text-white mb-6">
        What Song to Create?
      </h1>
      <motion.div
        className="relative w-full "
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative max-w-4xl mx-auto">
          {isMounted && (
            <>
              {/* Main soft glow layer – sweeping right to left */}
              <MotionGlowBorder />
            </>
          )}

          {/* Input Container */}
          <div className="relative bg-[#1D2125] rounded-4xl overflow-hidden z-10">
            {/* Textarea Input */}
            <div className="relative">
              <textarea
                ref={inputRef}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onKeyDown={handleKeyDown}
                placeholder={placeholders[placeholderIndex]}
                className="w-full min-h-[66px] p-[24px] text-base text-white bg-transparent resize-none outline-none placeholder:text-neutral-500"
              />
            </div>

            {/* Controls Bar - Inside the input box */}
            <PromtActions isDisabled={isDisabled} onSubmit={handleSubmit} />
          </div>
        </div>
        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-center text-sm text-neutral-400"
        >
          MusicGPT v6 Pro – Our latest AI audio model ·{" "}
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            className="underline transition-colors inline-block"
          >
            Example prompts
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
  );
}
