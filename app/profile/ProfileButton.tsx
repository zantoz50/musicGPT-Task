"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProfilePopup } from "./ProfilePopup";

export function ProfileButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-pink-500 text-sm font-semibold text-white shadow-lg"
      >
        J
        <motion.span
          className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-green-500 border-2 border-black"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.button>

      <AnimatePresence>
        {open && <ProfilePopup open={open} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}