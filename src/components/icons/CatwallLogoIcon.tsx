import React from "react";

export function CatwallLogoIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 130"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {/* Crown ears outline */}
      <path
        d="M 28 32 
           C 40 45, 52 56, 70 70 
           L 100 45 
           L 130 70 
           C 148 56, 160 45, 172 32 
           C 165 55, 168 85, 174 96 
           C 152 110, 128 116, 100 116 
           C 72 116, 48 110, 26 96 
           C 32 85, 35 55, 28 32 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sleek almond cat eyes */}
      <path
        d="M 52 64 C 64 68, 76 78, 80 84 C 70 85, 58 78, 52 64 Z"
        fill="currentColor"
      />
      <path
        d="M 148 64 C 136 68, 124 78, 120 84 C 130 85, 142 78, 148 64 Z"
        fill="currentColor"
      />
      {/* Nose and mouth curve */}
      <path
        d="M 96 90 L 104 90 L 100 96 Z"
        fill="currentColor"
      />
      <path
        d="M 100 96 Q 92 108 84 103 M 100 96 Q 108 108 116 103"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Whiskers */}
      <path
        d="M 72 98 Q 45 96 20 106 M 74 104 Q 48 106 24 118"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M 128 98 Q 155 96 180 106 M 126 104 Q 152 106 176 118"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
