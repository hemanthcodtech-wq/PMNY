import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PlusCircle } from 'lucide-react';
import { OPPORTUNITIES } from '../../data/opportunitiesData';

export default function OpportunitiesBento() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0] mb-3">
              <span className="w-6 h-[2px] bg-[#D4AF37]" />
              EXPLORE BUSINESS OPPORTUNITIES
            </div>
            <h2 className="font-sora text-3xl sm:text-4xl font-extrabold text-[#081C3D]">
              Different Industries. Endless Possibilities.
            </h2>
            <p className="font-jakarta text-[#64748B] mt-3 text-base">
              Explore business opportunities across agriculture, retail, personal care,
              manufacturing and other sectors.
            </p>
          </div>
          <Link
            to="/opportunities"
            className="inline-flex items-center gap-2 text-sm font-sora font-bold text-[#081C3D] hover:text-[#1256A0] shrink-0"
          >
            View Full Catalogue <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
          </Link>
        </div>

        {/* Interactive Bento Grid for 14 Confirmed Opportunities + Discover More Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {OPPORTUNITIES.map((opp, idx) => (
            <div
              key={opp.slug}
              className={`group bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col ${
                idx === 0 || idx === 9 ? 'lg:col-span-1' : ''
              }`}
            >
              <div className="relative h-48 overflow-hidden bg-[#081C3D]">
                <img
                  src={opp.image}
                  alt={opp.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#081C3D]/85 backdrop-blur-xs text-[#F1D58A] text-[11px] font-inter font-semibold">
                  {opp.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-sora text-lg font-bold text-[#081C3D] group-hover:text-[#1256A0] transition-colors">
                    {opp.name}
                  </h3>
                  <p className="font-jakarta text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed line-clamp-3">
                    {opp.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-5 mt-5 border-t border-[#E2E8F0]">
                  <Link
                    to={`/opportunities/${opp.slug}`}
                    data-cursor="VIEW"
                    className="inline-flex items-center gap-1.5 text-xs font-sora font-bold text-[#081C3D] hover:text-[#1256A0]"
                  >
                    Explore Opportunity
                    <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to={`/apply?opportunity=${encodeURIComponent(opp.name)}`}
                    data-cursor="APPLY"
                    className="px-3.5 py-1.5 rounded-lg bg-[#EDF3FA] text-[#081C3D] hover:bg-[#D4AF37] text-xs font-semibold transition-colors"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* Discover More Business Opportunities Card */}
          <div className="bg-[#081C3D] text-white rounded-2xl p-6 flex flex-col justify-between border border-[#D4AF37]/40 shadow-lg">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/20 text-[#F1D58A] flex items-center justify-center mb-4">
                <PlusCircle className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-inter uppercase tracking-widest text-[#F1D58A]">
                20+ Total Opportunities
              </span>
              <h3 className="font-sora text-xl font-bold mt-2">
                Discover More Business Opportunities
              </h3>
              <p className="font-jakarta text-sm text-slate-300 mt-3 leading-relaxed">
                Contact our team to learn about additional available opportunities across sectors
                that match your interests and location.
              </p>
            </div>
            <div className="pt-6">
              <Link
                to="/contact"
                data-cursor="CONNECT"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#D4AF37] text-[#081C3D] font-sora font-bold text-sm hover:bg-[#F1D58A] transition-colors"
              >
                Contact Our Team <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
