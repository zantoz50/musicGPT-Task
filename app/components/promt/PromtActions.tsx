import { motion } from "framer-motion";
import { AttachmentIcon, ControlIcon, InstrumentIcon } from "../icons/inputs";

interface SubmitButtonProps {
  isDisabled: boolean;
  onSubmit: () => void;
}

export function PromtActions({ isDisabled, onSubmit }: SubmitButtonProps) {
  return (
    <div className="flex items-center justify-between px-4 pb-4 pt-2 border-t border-neutral-800/50">
      {/* Left Side Controls */}
      <div className="flex items-center gap-3">
        {/* Microphone Icon */}

        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          className="py-2 px-4 rounded-full border border-neutral-600 text-white hover:bg-neutral-800 flex items-center justify-center text-sm font-bold"
          aria-label="File Attachment"
        >
          <AttachmentIcon />
        </motion.button>

        {/* Waveform/Equalizer Icon */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          className="py-2 px-4 rounded-full border border-neutral-600 text-white hover:bg-neutral-800 flex items-center justify-center text-sm font-bold"
          aria-label="Waveform"
        >
          <ControlIcon />
        </motion.button>
        {/* Three Vertical Dots */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          className="py-2 px-4 rounded-full border border-neutral-600 text-white hover:bg-neutral-800 flex items-center justify-center text-sm font-bold"
          aria-label="More options"
        >
          <InstrumentIcon />
        </motion.button>

        {/* + Lyrics Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="py-2 px-4 rounded-full border border-neutral-600 text-white hover:bg-neutral-800 flex items-center justify-center text-sm font-bold"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span className="p-1 font-semibold text-sm"> Lyrics </span>
        </motion.button>
      </div>

      {/* Right Side Controls */}
      <div className="flex items-center gap-2.5">
        {/* Tools Dropdown */}
        <motion.select
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className=" text-white text-sm py-2 px-4 rounded-full border border-neutral-600 text-white hover:border-neutral-600 outline-none cursor-pointer transition-colors appearance-none pr-8"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 4L6 8L10 4' stroke='%23ffffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 8px center",
          }}
        >
          <option className="bg-neutral-900 text-white">Tools</option>
          <option className="bg-neutral-900 text-white">Lyrics</option>
          <option className="bg-neutral-900 text-white">Style</option>
          <option className="bg-neutral-900 text-white">Instruments</option>
        </motion.select>

        {/* Submit Button - Circular with arrow */}
        <motion.button
          onClick={onSubmit}
          onKeyDown={(e) => {
            if (!isDisabled && e.key === "Enter") {
              onSubmit();
            }
          }}
          disabled={isDisabled}
          whileHover={!isDisabled ? { scale: 1.1 } : {}}
          whileTap={!isDisabled ? { scale: 0.9 } : {}}
          className="relative w-9 h-9 rounded-full bg-gray-700 text-white flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-gray-500/50"
          aria-label="Submit"
        >
          <motion.svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={
              !isDisabled
                ? {
                    x: [0, 1, 0],
                  }
                : {}
            }
            transition={{
              duration: 1.5,
              repeat: !isDisabled ? Infinity : 0,
              repeatDelay: 1,
            }}
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </motion.svg>
        </motion.button>
      </div>
    </div>
  );
}
