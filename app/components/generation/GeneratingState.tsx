"use client";
interface GeneratingStateProps {
  progress: number;
  status: string;
  prompt?: string;
}

export function GeneratingState({
  progress,
  status,
  prompt,
}: GeneratingStateProps) {
  // Pick background color based on percentage
  const getBackgroundColor = (p: number) => {
    return `linear-gradient(to right,rgb(47, 52, 57) 0%, #16191c ${p}%)`; // amber → gray
  };

  const getGradientRadial = (progress: number) => {
    const p = Math.max(0, Math.min(100, progress));

    // Helper to compute opacity based on progress
    const getOpacity = () => {
      if (p < 80) return 1; // fully opaque gradient
      if (p < 95) return 0.7; // ~30% image visible
      if (p < 100) return 0.6; // ~40% image visible
      return 0; // fully transparent gradient → full image
    };

    const opacity = getOpacity();

    // 0%: Very dark, almost black with faint reddish-purple hue
    if (p < 25) {
      return `radial-gradient(circle at center,
        rgba(0, 0, 0, ${opacity}) 0%,
        rgba(11, 10, 18, ${opacity}) 40%,
        rgba(30, 15, 25, ${opacity}) 60%,
        rgba(20, 10, 20, ${opacity}) 80%,
        rgba(0, 0, 0, ${opacity}) 100%)`
    }
    // 25%: Dark purple at top to deep rich red at bottom
    if (p < 50) {
      return `radial-gradient(circle at center top,
        rgba(55, 20, 80, ${opacity}) 0%,
        rgba(80, 25, 100, ${opacity}) 30%,
        rgba(120, 20, 60, ${opacity}) 60%,
        rgba(139, 0, 0, ${opacity}) 100%)`
    }
    // 50%: Deep purple at top, bright saturated purple/magenta in middle, darker purple-black at bottom
    if (p < 75) {
      return `radial-gradient(circle at center,
        rgba(88, 28, 135, ${opacity}) 0%,
        rgba(147, 51, 234, ${opacity}) 25%,
        rgba(219, 39, 119, ${opacity}) 50%,
        rgba(168, 85, 247, ${opacity}) 75%,
        rgba(30, 20, 40, ${opacity}) 100%)`
    }
    // 75%: Hazy light purple-pink at top, saturated purple in middle, shades of blue and dark blue at bottom (landscape-like)
    if (p < 95) {
      return `radial-gradient(circle at center top,
        rgba(250, 200, 255, ${opacity}) 0%,
        rgba(200, 150, 255, ${opacity}) 20%,
        rgba(147, 51, 234, ${opacity}) 40%,
        rgba(79, 70, 229, ${opacity}) 60%,
        rgba(30, 58, 138, ${opacity}) 80%,
        rgba(15, 23, 42, ${opacity}) 100%)`
    }
    return "none"; // at 100% → no gradient, full image
  };

  return (
    <div
      className="bg-gray-800 pb-1 rounded-lg flex justify-between items-center "
      style={{ background: getBackgroundColor(progress) }}
    >
      {/* Left percentage box */}
      <div
        className="w-[64px] h-[64px] p-4 m-2 rounded-2xl flex items-center justify-center font-bold text-white"
        style={{
          backgroundImage:
            progress <= 50
              ? getGradientRadial(progress) // ≤50%: only gradient (overrides image)
              : `url('/backgroundimage.jpg'), ${getGradientRadial(progress)}`, // >50%: image + gradient overlay

          backgroundSize: progress <= 50 ? "cover" : "cover, cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundBlendMode: progress > 50 ? "overlay" : "normal", // blend only when image is present
        }}
      >
        {progress.toFixed(0)}%
      </div>
    
      {/* Right content */}
      <div className="flex-1 px-2 min-w-0">
        {/* Top row: prompt + button */}
        <div className="flex items-center justify-between min-w-0">
          <span className="min-w-0 text-sm text-white truncate  pr-4 ">
            {/* Create a funky house song with female v... */}
            {prompt}
            <p className="text-sm text-gray-400">{status}</p>
          </span>
          <button className="rounded-full shrink-0 border border-neutral-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-neutral-800 shrink-0">
            v1
          </button>
        </div>
      </div>
    </div>
  );
}
