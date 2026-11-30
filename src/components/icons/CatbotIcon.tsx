import React from "react";

export function CatbotIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Cat ears */}
      <path d="M4 10V5l5 3h6l5-3v5" />
      {/* Head frame / robotic contour */}
      <rect x="3" y="8" width="18" height="12" rx="2" />
      {/* Robot eyes */}
      <circle cx="8" cy="13" r="1.5" fill="currentColor" />
      <circle cx="16" cy="13" r="1.5" fill="currentColor" />
      {/* Nose */}
      <path d="M12 15l-1-1h2z" fill="currentColor" />
      {/* Whiskers */}
      <line x1="2" y1="13" x2="5" y2="13.5" />
      <line x1="2" y1="15.5" x2="5" y2="15" />
      <line x1="19" y1="13.5" x2="22" y2="13" />
      <line x1="19" y1="15" x2="22" y2="15.5" />
    </svg>
  );
}
