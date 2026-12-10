import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function WelcomeSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Asymmetric Editorial Photography */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#E2E8F0]">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80"
                alt="Aspiring entrepreneurs discussing business partnership opportunities"
                className="w-full h-[380px] sm:h-[440px] object-cover"
                loading="lazy"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#081C3D] text-white p-6 rounded-2xl shadow-xl border border-[#D4AF37]/40 max-w-xs">
              <p className="font-playfair italic text-lg text-[#F1D58A]">
                &ldquo;Grow Together – Succeed Together!&rdquo;
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Partnership Management &amp; Networking Company
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0]">
              <span className="w-6 h-[2px] bg-[#D4AF37]" />
              WHO WE ARE
            </div>

            <h2 className="font-sora text-3xl sm:text-4xl font-extrabold text-[#081C3D] leading-tight">
              Turning Entrepreneurial Aspirations into Business Opportunities
            </h2>

            <div className="space-y-4 font-jakarta text-[#64748B] text-base leading-relaxed">
              <p>
                Partnership Management &amp; Networking Company is committed to creating business
                opportunities for individuals and aspiring entrepreneurs through company-funded
                business support.
              </p>
              <p>
                Our goal is to empower people, encourage entrepreneurship, generate employment
                opportunities and build a strong network of successful business partnerships.
              </p>
              <p>
                We aim to connect interested individuals with suitable business opportunities across
                different sectors and support their entrepreneurial journey.
              </p>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                data-cursor="DISCOVER"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#081C3D] text-white font-sora font-semibold text-sm hover:bg-[#1256A0] transition-colors"
              >
                Discover Our Company
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
