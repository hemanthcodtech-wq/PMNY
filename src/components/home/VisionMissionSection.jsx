import React from 'react';
import { Eye, Target } from 'lucide-react';

export default function VisionMissionSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 sm:p-10 rounded-3xl bg-[#081C3D] text-white border border-[#D4AF37]/30">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 text-[#F1D58A] flex items-center justify-center mb-6">
              <Eye className="w-6 h-6" />
            </div>
            <span className="text-xs font-inter uppercase tracking-[0.2em] text-[#F1D58A]">
              Our Vision
            </span>
            <h2 className="font-sora text-2xl font-bold mt-2 mb-4">
              Sustainable Business Networks
            </h2>
            <p className="font-jakarta text-slate-300 leading-relaxed">
              To create a strong business network and empower individuals through sustainable
              business opportunities, contributing to economic growth and employment generation.
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-[#FAF8F2] text-[#081C3D] border border-[#E2E8F0]">
            <div className="w-12 h-12 rounded-2xl bg-[#081C3D] text-[#D4AF37] flex items-center justify-center mb-6">
              <Target className="w-6 h-6" />
            </div>
            <span className="text-xs font-inter uppercase tracking-[0.2em] text-[#1256A0]">
              Our Mission
            </span>
            <h2 className="font-sora text-2xl font-bold mt-2 mb-4">
              Empowering Aspiring Entrepreneurs
            </h2>
            <p className="font-jakarta text-[#64748B] leading-relaxed">
              To connect talented and interested individuals with suitable business opportunities
              and support their entrepreneurial journey through company-funded business support.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
