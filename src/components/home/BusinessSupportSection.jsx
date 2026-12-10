import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessData';

const SUPPORT_PILLARS = [
  'Business opportunity discovery',
  'Entrepreneurship support',
  'Business networking',
  'Partnership support',
  'Sustainable business development',
];

export default function BusinessSupportSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#030D20] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12)_0%,transparent_55%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#F1D58A]">
              <span className="w-6 h-[2px] bg-[#D4AF37]" />
              COMPANY-FUNDED BUSINESS SUPPORT
            </div>

            <h2 className="font-sora text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Supporting Your Entrepreneurial Journey
            </h2>

            <p className="font-jakarta text-slate-300 text-base leading-relaxed">
              PMNY aims to support aspiring entrepreneurs by connecting them with suitable business
              opportunities and providing company-funded business support under applicable
              eligibility requirements and company-approved arrangements.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {SUPPORT_PILLARS.map((pillar) => (
                <div
                  key={pillar}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="text-sm font-medium text-slate-100">{pillar}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                to="/business-support"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4AF37] text-[#081C3D] font-sora font-bold text-sm hover:bg-[#F1D58A] transition-colors"
              >
                Learn About Business Support
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#081C3D] border border-[#D4AF37]/40 shadow-2xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 text-[#F1D58A] flex items-center justify-center">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="font-sora text-xl font-bold text-white">
                Important Funding &amp; Eligibility Notice
              </h3>
              <p className="font-jakarta text-sm text-slate-300 leading-relaxed">
                {BUSINESS_INFO.fundingDisclaimer}
              </p>
              <p className="font-jakarta text-xs text-slate-400 leading-relaxed">
                {BUSINESS_INFO.extendedDisclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
