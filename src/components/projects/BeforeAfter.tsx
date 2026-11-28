"use client";

import { useState } from "react";

interface BeforeAfterProps {
  beforeImageUrl: string;
  afterImageUrl: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfter({
  beforeImageUrl,
  afterImageUrl,
  beforeLabel = "Before",
  afterLabel = "After",
}: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <div className="space-y-4">
      <div className="relative w-full aspect-[16/10] bg-neutral-200 border border-border overflow-hidden select-none">
        {/* "After" Image Container (Full background) */}
        <div className="absolute inset-0 w-full h-full bg-neutral-800 flex items-center justify-center p-8 text-center text-white">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] font-heading font-medium bg-black/80 px-3 py-1 border border-white/20">
              {afterLabel}
            </span>
            <p className="text-xs text-neutral-300 font-body">
              Completed Architectural Execution
            </p>
          </div>
        </div>

        {/* "Before" Image Container (Clipped to sliderPosition %) */}
        <div
          className="absolute inset-0 h-full bg-neutral-400 overflow-hidden flex items-center justify-center p-8 text-center text-black border-r-2 border-white"
          style={{ width: `${sliderPosition}%` }}
        >
          <div className="space-y-2 whitespace-nowrap">
            <span className="text-xs uppercase tracking-[0.25em] font-heading font-medium bg-white/90 px-3 py-1 border border-black/20">
              {beforeLabel}
            </span>
            <p className="text-xs text-neutral-800 font-body">
              Original Site / Pre-Execution Condition
            </p>
          </div>
        </div>

        {/* Vertical divider handle indicator */}
        <div
          className="absolute top-0 bottom-0 pointer-events-none flex items-center justify-center -ml-3"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="w-6 h-6 rounded-full bg-white text-black shadow-md flex items-center justify-center text-[10px] font-mono border border-black/20">
            &#x2194;
          </div>
        </div>

        {/* Hidden Range Slider overlay for touch & keyboard interaction */}
        <input
          type="range"
          min="0"
          max="100"
          value={sliderPosition}
          onChange={handleSliderChange}
          aria-label="Before and after transformation slider"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      {/* Helper label */}
      <div className="flex items-center justify-between text-xs font-mono text-muted">
        <span>&larr; Drag slider to compare</span>
        <span>{sliderPosition}% / {100 - sliderPosition}%</span>
      </div>
    </div>
  );
}
