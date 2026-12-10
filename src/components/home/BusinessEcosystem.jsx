import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Network } from 'lucide-react';
import { ECOSYSTEM_CATEGORIES } from '../../data/categoriesData';
import { OPPORTUNITIES } from '../../data/opportunitiesData';

export default function BusinessEcosystem() {
  const [selectedId, setSelectedId] = useState(ECOSYSTEM_CATEGORIES[0].id);

  const selectedCategory =
    ECOSYSTEM_CATEGORIES.find((c) => c.id === selectedId) || ECOSYSTEM_CATEGORIES[0];
  const relatedOpportunities = OPPORTUNITIES.filter((o) => o.ecosystemId === selectedId);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0] mb-3">
            <Network className="w-4 h-4 text-[#D4AF37]" />
            INTERACTIVE BUSINESS ECOSYSTEM
          </div>
          <h2 className="font-sora text-3xl sm:text-4xl font-extrabold text-[#081C3D]">
            Connected Sectors. One Partnership Network.
          </h2>
          <p className="font-jakarta text-[#64748B] mt-3 text-base">
            Select a business sector around PMNY to explore connected opportunities and see how
            our network supports diverse entrepreneurial paths.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Desktop Interactive SVG Network / Mobile Accessible List */}
          <div className="lg:col-span-6">
            {/* Accessible List-Based Selector (always visible on mobile, also great for keyboard) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-3 mb-6">
              {ECOSYSTEM_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedId(cat.id)}
                  className={`p-3.5 rounded-xl text-left text-sm font-sora font-semibold border transition-all ${
                    selectedId === cat.id
                      ? 'bg-[#081C3D] text-[#F1D58A] border-[#D4AF37]'
                      : 'bg-[#FAF8F2] text-[#081C3D] border-[#E2E8F0] hover:border-[#D4AF37]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Desktop Circular Network */}
            <div className="hidden lg:flex items-center justify-center relative w-full h-[460px] bg-[#FAF8F2] rounded-3xl border border-[#E2E8F0] p-6">
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 460 460"
                aria-hidden="true"
              >
                <circle
                  cx="230"
                  cy="230"
                  r="155"
                  stroke="#D4AF37"
                  strokeWidth="1.2"
                  strokeDasharray="5 5"
                  fill="none"
                  opacity="0.6"
                />
                {ECOSYSTEM_CATEGORIES.map((cat, idx) => {
                  const angle = (idx / ECOSYSTEM_CATEGORIES.length) * Math.PI * 2 - Math.PI / 2;
                  const x = 230 + Math.cos(angle) * 155;
                  const y = 230 + Math.sin(angle) * 155;
                  const isActive = cat.id === selectedId;
                  return (
                    <line
                      key={cat.id}
                      x1="230"
                      y1="230"
                      x2={x}
                      y2={y}
                      stroke={isActive ? '#D4AF37' : '#CBD5E1'}
                      strokeWidth={isActive ? '2.5' : '1.2'}
                    />
                  );
                })}
              </svg>

              {/* Centre PMNY Hub */}
              <div className="relative z-10 w-24 h-24 rounded-full bg-[#081C3D] border-2 border-[#D4AF37] shadow-xl flex flex-col items-center justify-center text-white">
                <span className="font-sora font-extrabold text-lg tracking-wider">PMNY</span>
                <span className="text-[9px] uppercase tracking-widest text-[#F1D58A]">Hub</span>
              </div>

              {/* Category Nodes */}
              {ECOSYSTEM_CATEGORIES.map((cat, idx) => {
                const angle = (idx / ECOSYSTEM_CATEGORIES.length) * Math.PI * 2 - Math.PI / 2;
                const x = Math.cos(angle) * 155;
                const y = Math.sin(angle) * 155;
                const isActive = cat.id === selectedId;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedId(cat.id)}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                    }}
                    className={`absolute z-10 px-3.5 py-2 rounded-full text-xs font-sora font-bold transition-all shadow-md border ${
                      isActive
                        ? 'bg-[#081C3D] text-[#F1D58A] border-[#D4AF37] scale-110'
                        : 'bg-white text-[#081C3D] border-[#E2E8F0] hover:border-[#D4AF37]'
                    }`}
                  >
                    {cat.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Category Details */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-[#081C3D] text-white overflow-hidden shadow-2xl border border-[#D4AF37]/30">
              <div className="h-52 relative overflow-hidden">
                <img
                  src={selectedCategory.image}
                  alt={selectedCategory.name}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081C3D] via-[#081C3D]/40 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[11px] font-inter uppercase tracking-widest text-[#F1D58A]">
                    Selected Sector
                  </span>
                  <h3 className="font-sora text-2xl font-bold text-white mt-0.5">
                    {selectedCategory.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <p className="font-jakarta text-sm text-slate-300 leading-relaxed">
                  {selectedCategory.description}
                </p>

                <div>
                  <h4 className="text-xs font-inter uppercase tracking-wider text-[#F1D58A] font-semibold mb-3">
                    Related Business Opportunities
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {relatedOpportunities.map((opp) => (
                      <Link
                        key={opp.slug}
                        to={`/opportunities/${opp.slug}`}
                        className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-[#081C3D] text-xs font-semibold transition-colors"
                      >
                        {opp.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/opportunities"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D4AF37] text-[#081C3D] font-sora font-bold text-xs hover:bg-[#F1D58A] transition-colors"
                  >
                    Explore Opportunities <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
