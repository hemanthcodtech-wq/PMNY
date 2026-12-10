import React from 'react';
import { OPPORTUNITIES } from '../../data/opportunitiesData';

export default function SectorMarquee() {
  const items = [...OPPORTUNITIES, ...OPPORTUNITIES];

  return (
    <div className="bg-[#081C3D] border-y border-[#D4AF37]/30 py-3.5 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-8">
        {items.map((opp, idx) => (
          <div key={`${opp.slug}-${idx}`} className="inline-flex items-center gap-3 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            <span className="font-sora text-xs sm:text-sm font-semibold text-white tracking-wide">
              {opp.name}
            </span>
            <span className="text-[11px] font-inter text-[#F1D58A]/80 uppercase tracking-wider">
              {opp.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
