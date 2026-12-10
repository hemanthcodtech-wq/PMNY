import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function PolicyLayout({ sections, topNotice, currentPath }) {
  const otherLinks = [
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms & Conditions', path: '/terms-and-conditions' },
    { label: 'Funding Disclaimer', path: '/funding-disclaimer' },
  ].filter((l) => l.path !== currentPath);

  return (
    <section className="py-16 bg-[#FAF8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sticky Table of Contents */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
          <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-xs">
            <h2 className="font-sora text-xs font-bold uppercase tracking-[0.18em] text-[#1256A0] mb-4">
              On This Page
            </h2>
            <ul className="space-y-2.5">
              {sections.map((sec, idx) => (
                <li key={sec.title}>
                  <a
                    href={`#section-${idx + 1}`}
                    className="text-xs font-jakarta font-medium text-[#64748B] hover:text-[#081C3D] transition-colors block py-0.5"
                  >
                    {sec.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#081C3D] text-white rounded-2xl p-6 border border-[#D4AF37]/30 space-y-3">
            <h3 className="font-sora text-xs font-bold uppercase tracking-[0.18em] text-[#F1D58A]">
              Related Legal Pages
            </h3>
            <div className="space-y-2">
              {otherLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="flex items-center justify-between text-xs font-semibold text-slate-200 hover:text-[#F1D58A] py-1.5 border-b border-white/10 last:border-0"
                >
                  {link.label}
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </Link>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Policy Content */}
        <div className="lg:col-span-8 space-y-6">
          {topNotice}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2E8F0] shadow-xs divide-y divide-[#E2E8F0]">
            {sections.map((sec, idx) => (
              <div
                key={sec.title}
                id={`section-${idx + 1}`}
                className="py-6 first:pt-0 last:pb-0 scroll-mt-28"
              >
                <div className="border-l-2 border-[#D4AF37] pl-4">
                  <h2 className="font-sora text-lg sm:text-xl font-bold text-[#081C3D]">
                    {sec.title}
                  </h2>
                  <p className="font-jakarta text-sm text-[#64748B] leading-relaxed mt-2">
                    {sec.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
