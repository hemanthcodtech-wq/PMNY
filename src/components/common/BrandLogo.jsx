import React from 'react';

export default function BrandLogo({ variant = 'dark', showSubtext = false, className = '' }) {
  const isLightText = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Unified Geometric Emblem: Interconnected Nodes + Upward Growth Arrow + PMNY Monogram */}
      <svg
        width="42"
        height="42"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Outer architectural diamond/shield */}
        <path
          d="M24 3L43 14V34L24 45L5 34V14L24 3Z"
          stroke="#D4AF37"
          strokeWidth="1.75"
          fill={isLightText ? '#081C3D' : '#081C3D'}
        />
        {/* Interconnected networking lines */}
        <path
          d="M14 28L24 14L34 28"
          stroke="#F1D58A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 28H34"
          stroke="#D4AF37"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Upward growth arrow */}
        <path
          d="M24 34V14M24 14L19 19M24 14L29 19"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Three geometric networking nodes */}
        <circle cx="24" cy="14" r="2.5" fill="#D4AF37" />
        <circle cx="14" cy="28" r="2.5" fill="#F1D58A" />
        <circle cx="34" cy="28" r="2.5" fill="#F1D58A" />
      </svg>

      <div className="flex flex-col">
        <span
          className={`font-sora text-xl font-extrabold tracking-wider leading-none ${
            isLightText ? 'text-white' : 'text-[#081C3D]'
          }`}
        >
          PMNY
        </span>
        {showSubtext && (
          <span
            className={`font-inter text-[9px] font-semibold tracking-[0.18em] uppercase mt-1 leading-tight ${
              isLightText ? 'text-[#F1D58A]' : 'text-[#64748B]'
            }`}
          >
            Partnership Management &amp; Networking
          </span>
        )}
      </div>
    </div>
  );
}
