import React, { useState, useMemo, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Search, LayoutGrid, List, Bookmark, ArrowRight } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import { OPPORTUNITIES } from '../data/opportunitiesData';
import { CATALOGUE_CATEGORIES } from '../data/categoriesData';

export default function Opportunities() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [view, setView] = useState('grid');
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pmny_saved_opportunities') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('pmny_saved_opportunities', JSON.stringify(saved));
  }, [saved]);

  const toggleSave = (slug) => {
    setSaved((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  };

  const filtered = useMemo(() => {
    return OPPORTUNITIES.filter((opp) => {
      const matchesCat = category === 'all' || opp.category === category;
      const matchesSearch =
        opp.name.toLowerCase().includes(search.toLowerCase()) ||
        opp.shortDescription.toLowerCase().includes(search.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [search, category]);

  return (
    <>
      <Helmet>
        <title>Business Opportunities | PMNY</title>
        <meta
          name="description"
          content="Browse 14+ confirmed business opportunities across agriculture, fashion, personal care, retail, electronics, and manufacturing."
        />
      </Helmet>

      <PageHero
        eyebrow="BUSINESS CATALOGUE"
        title="Explore Business Opportunities"
        description="Discover opportunities across multiple sectors. Save your favourites and apply for partnership."
        image="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-14 bg-[#FAF8F2] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Controls */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] shadow-xs mb-8 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by business name..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATALOGUE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    category === cat.id
                      ? 'bg-[#081C3D] text-[#F1D58A]'
                      : 'bg-[#FAF8F2] text-[#64748B] hover:text-[#081C3D]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-[#FAF8F2] p-1 rounded-xl border border-[#E2E8F0] self-end lg:self-auto">
              <button
                type="button"
                onClick={() => setView('grid')}
                aria-label="Grid view"
                className={`p-2 rounded-lg ${
                  view === 'grid' ? 'bg-white shadow-xs text-[#081C3D]' : 'text-[#64748B]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setView('list')}
                aria-label="List view"
                className={`p-2 rounded-lg ${
                  view === 'list' ? 'bg-white shadow-xs text-[#081C3D]' : 'text-[#64748B]'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Results */}
          <div
            className={
              view === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-4'
            }
          >
            {filtered.map((opp) => {
              const isSaved = saved.includes(opp.slug);
              return (
                <div
                  key={opp.slug}
                  className={`bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden hover:border-[#D4AF37] transition-all ${
                    view === 'list' ? 'flex flex-col sm:flex-row' : 'flex flex-col'
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#081C3D] ${
                      view === 'list' ? 'sm:w-64 h-48 sm:h-auto shrink-0' : 'h-48'
                    }`}
                  >
                    <img
                      src={opp.image}
                      alt={opp.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => toggleSave(opp.slug)}
                      aria-label={isSaved ? 'Remove from saved' : 'Save opportunity'}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[#081C3D] hover:bg-[#D4AF37] transition-colors"
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#081C3D]' : ''}`} />
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-inter font-semibold text-[#1256A0] uppercase tracking-wider">
                        {opp.category}
                      </span>
                      <h2 className="font-sora text-lg font-bold text-[#081C3D] mt-1">
                        {opp.name}
                      </h2>
                      <p className="font-jakarta text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed">
                        {opp.shortDescription}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-4 mt-4 border-t border-[#E2E8F0]">
                      <Link
                        to={`/opportunities/${opp.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-sora font-bold text-[#081C3D] hover:text-[#1256A0]"
                      >
                        Opportunity Details <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                      </Link>
                      <Link
                        to={`/apply?opportunity=${encodeURIComponent(opp.name)}`}
                        className="px-3.5 py-1.5 rounded-lg bg-[#081C3D] text-[#F1D58A] text-xs font-semibold hover:bg-[#1256A0]"
                      >
                        Apply
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* More Opportunities Enquiry */}
          <div className="mt-12 p-8 rounded-3xl bg-[#081C3D] text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-sora text-2xl font-bold">
                Looking for Additional Business Opportunities?
              </h3>
              <p className="font-jakarta text-sm text-slate-300 mt-1">
                We offer 20+ business opportunities. Contact our team to learn about additional
                available sectors.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-xl bg-[#D4AF37] text-[#081C3D] font-sora font-bold text-sm hover:bg-[#F1D58A] shrink-0"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
