import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function JoinHandsBanner() {
  return (
    <section className="py-20 bg-[#081C3D] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.16)_0%,transparent_65%)] pointer-events-none" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <span className="font-playfair italic text-xl text-[#F1D58A]">
          Grow Together – Succeed Together!
        </span>
        <h2 className="font-sora text-3xl sm:text-5xl font-extrabold mt-2">
          Join Hands With Us!
        </h2>
        <p className="font-jakarta text-slate-300 text-base sm:text-lg mt-4 max-w-2xl mx-auto">
          Let&apos;s build a better future through business opportunities, partnerships and
          entrepreneurship.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Link
            to="/apply"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4AF37] text-[#081C3D] font-sora font-bold text-sm hover:bg-[#F1D58A] transition-colors"
          >
            Apply for Partnership <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/opportunities"
            className="px-6 py-3.5 rounded-xl border border-white/25 text-white font-sora font-semibold text-sm hover:bg-white/10 transition-colors"
          >
            Explore Opportunities
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3.5 rounded-xl text-[#F1D58A] font-sora font-semibold text-sm hover:text-white transition-colors"
          >
            Contact Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
