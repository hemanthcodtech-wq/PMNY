import React from 'react';
import { Link } from 'react-router-dom';
import { Users, ArrowRight } from 'lucide-react';

const AUDIENCES = [
  'Aspiring entrepreneurs',
  'Individuals interested in starting a business',
  'Small business owners exploring partnerships',
  'People interested in developing entrepreneurial skills',
];

export default function WhoCanExploreSection() {
  return (
    <section className="py-20 bg-[#EDF3FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E2E8F0] shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0] mb-3">
              <Users className="w-4 h-4 text-[#D4AF37]" />
              WHO CAN EXPLORE OPPORTUNITIES?
            </div>
            <h2 className="font-sora text-2xl sm:text-3xl font-extrabold text-[#081C3D]">
              Open to Motivated Individuals &amp; Business-Minded Partners
            </h2>
            <p className="font-jakarta text-xs sm:text-sm text-[#64748B] mt-2">
              These are general audience categories for exploring our platform; all partnership
              applications remain subject to company eligibility and review.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
              {AUDIENCES.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAF8F2] border border-[#E2E8F0]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] shrink-0" />
                  <span className="text-sm font-medium text-[#101828]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#081C3D] text-white font-sora font-bold text-sm hover:bg-[#1256A0] transition-colors"
            >
              Discuss Your Business Interests
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
