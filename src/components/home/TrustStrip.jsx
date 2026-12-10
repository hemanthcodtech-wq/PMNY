import React from 'react';
import { Briefcase, Layers, Network, ShieldCheck } from 'lucide-react';
import { TRUST_HIGHLIGHTS } from '../../data/businessData';

const ICONS = {
  Briefcase,
  Layers,
  Network,
  ShieldCheck,
};

export default function TrustStrip() {
  return (
    <section className="bg-[#FAF8F2] border-b border-[#E2E8F0] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_HIGHLIGHTS.map((item) => {
            const Icon = ICONS[item.icon] || Briefcase;
            return (
              <div
                key={item.id}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs hover:border-[#D4AF37]/60 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#081C3D] text-[#D4AF37] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-sora text-sm font-bold text-[#081C3D]">{item.title}</h2>
                  <p className="font-jakarta text-xs text-[#64748B] mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
