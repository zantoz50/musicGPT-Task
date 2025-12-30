import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

export function MotionGlowBorder() {
    const progress = useMotionValue(0);
  
    const background = useTransform(progress, (v) => `
      linear-gradient(
        ${v * 360}deg,
        transparent 0%,
        rgba(255,123,22,0.9) 20%,
        rgba(234,46,255,1) 50%,
        rgba(255,123,22,0.9) 80%,
        transparent 100%
      )
    `);
  
    useEffect(() => {
      const controls = animate(progress, 1, {
        duration: 4,
        ease: "linear",
        repeat: Infinity,
      });
  
      return () => controls.stop();
    }, [progress]);
  
    return (
      <motion.div
        className="absolute -inset-[6px] rounded-[40px] pointer-events-none"
        style={{
          background,
          filter: "blur(6px)",
          padding: "6px",
          /* border-only mask */
          mask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
        }}
      />
    );
  }