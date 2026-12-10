import React from 'react';

export default function PageHero({ eyebrow, title, description, image }) {
  return (
    <section className="relative pt-36 pb-20 bg-[#030D20] text-white overflow-hidden">
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt=""
            className="w-full h-full object-cover opacity-45"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030D20]/95 via-[#030D20]/75 to-[#081C3D]/55" />
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          {eyebrow && (
            <span className="text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#F1D58A]">
              {eyebrow}
            </span>
          )}
          <h1 className="font-sora text-4xl sm:text-5xl font-extrabold mt-3 leading-tight">
            {title}
          </h1>
          {description && (
            <p className="font-jakarta text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
