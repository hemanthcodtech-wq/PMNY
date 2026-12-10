import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../../data/businessData';

export default function HowItWorksSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0] mb-3">
            <span className="w-6 h-[2px] bg-[#D4AF37]" />
            HOW IT WORKS
          </div>
          <h2 className="font-sora text-3xl sm:text-4xl font-extrabold text-[#081C3D]">
            Your Entrepreneurial Journey Starts Here
          </h2>
          <p className="font-jakarta text-[#64748B] mt-3 text-base">
            A structured five-step partnership process, subject to eligibility criteria and formal
            company approval.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Gold Line on Desktop */}
          <div
            className="hidden lg:block absolute top-10 left-10 right-10 h-[2px] bg-gradient-to-r from-[#D4AF37]/30 via-[#D4AF37] to-[#D4AF37]/30"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative bg-[#FAF8F2] rounded-2xl p-6 border border-[#E2E8F0] hover:border-[#D4AF37] transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-[#081C3D] text-[#F1D58A] font-space font-bold text-sm flex items-center justify-center border-2 border-[#D4AF37] mb-5 relative z-10">
                  {item.step}
                </div>
                <h3 className="font-sora text-base font-bold text-[#081C3D]">{item.title}</h3>
                <p className="font-jakarta text-xs text-[#64748B] mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
