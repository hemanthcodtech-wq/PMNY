import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, MessageCircle, Info } from 'lucide-react';
import { OPPORTUNITIES } from '../../data/opportunitiesData';
import { CATALOGUE_CATEGORIES } from '../../data/categoriesData';
import { BUSINESS_INFO } from '../../data/businessData';

export default function OpportunityFinder() {
  const [industry, setIndustry] = useState('all');
  const [experience, setExperience] = useState('first-time');
  const [location, setLocation] = useState('');
  const [commitment, setCommitment] = useState('full-time');
  const [businessType, setBusinessType] = useState('new');

  const matches = useMemo(() => {
    if (industry === 'all') return OPPORTUNITIES.slice(0, 3);
    return OPPORTUNITIES.filter((o) => o.category === industry).slice(0, 3);
  }, [industry]);

  return (
    <section className="py-20 lg:py-28 bg-[#EDF3FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0] mb-3">
            <Compass className="w-4 h-4 text-[#D4AF37]" />
            BUSINESS OPPORTUNITY FINDER
          </div>
          <h2 className="font-sora text-3xl sm:text-4xl font-extrabold text-[#081C3D]">
            Find Opportunities Aligned With Your Interests
          </h2>
          <p className="font-jakarta text-[#64748B] mt-3 text-base">
            Select your preferences below to explore relevant opportunities from our approved
            business catalogue.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-[#E2E8F0] p-6 sm:p-8 lg:p-10">
          {/* Filter Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pb-8 border-b border-[#E2E8F0]">
            <div>
              <label className="block text-xs font-inter font-semibold text-[#081C3D] mb-1.5">
                Preferred Industry
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-sm text-[#101828] bg-[#FAF8F2] focus:outline-none focus:border-[#D4AF37]"
              >
                {CATALOGUE_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-inter font-semibold text-[#081C3D] mb-1.5">
                Business Experience
              </label>
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-sm text-[#101828] bg-[#FAF8F2] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="first-time">Aspiring / First-time</option>
                <option value="some">1–3 Years Experience</option>
                <option value="experienced">Experienced Owner</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-inter font-semibold text-[#081C3D] mb-1.5">
                Preferred Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Visakhapatnam"
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-sm text-[#101828] bg-[#FAF8F2] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="block text-xs font-inter font-semibold text-[#081C3D] mb-1.5">
                Time Commitment
              </label>
              <select
                value={commitment}
                onChange={(e) => setCommitment(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-sm text-[#101828] bg-[#FAF8F2] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="full-time">Full-Time</option>
                <option value="part-time">Part-Time / Family-Run</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-inter font-semibold text-[#081C3D] mb-1.5">
                Business Stage
              </label>
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-sm text-[#101828] bg-[#FAF8F2] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="new">New Business</option>
                <option value="expansion">Existing Business Expansion</option>
              </select>
            </div>
          </div>

          {/* Matching Results */}
          <div className="pt-8">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-sora text-lg font-bold text-[#081C3D]">
                Suggested Opportunities ({matches.length})
              </h3>
              <span className="text-xs text-[#64748B]">
                {location ? `Location preference: ${location}` : 'All locations'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {matches.map((opp) => (
                <div
                  key={opp.slug}
                  className="rounded-2xl border border-[#E2E8F0] p-5 bg-[#FAF8F2] flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-inter font-semibold text-[#1256A0] uppercase tracking-wider">
                      {opp.category}
                    </span>
                    <h4 className="font-sora text-lg font-bold text-[#081C3D] mt-1">{opp.name}</h4>
                    <p className="font-jakarta text-xs text-[#64748B] mt-2 leading-relaxed">
                      {opp.shortDescription}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-5 pt-4 border-t border-[#E2E8F0]">
                    <Link
                      to={`/opportunities/${opp.slug}`}
                      className="text-center py-2 rounded-lg bg-white border border-[#E2E8F0] text-xs font-semibold text-[#081C3D] hover:border-[#D4AF37]"
                    >
                      View Opportunity
                    </Link>
                    <Link
                      to={`/apply?opportunity=${encodeURIComponent(opp.name)}`}
                      className="text-center py-2 rounded-lg bg-[#081C3D] text-xs font-semibold text-[#F1D58A] hover:bg-[#1256A0]"
                    >
                      Apply for Partnership
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Action & Informational Notice */}
            <div className="mt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-4 rounded-2xl bg-[#EDF3FA] border border-[#1256A0]/20">
              <div className="flex items-start gap-2.5 text-xs text-[#101828]">
                <Info className="w-4 h-4 text-[#1256A0] shrink-0 mt-0.5" />
                <span>
                  Recommendations shown here are purely informational based on your selected
                  preferences and do not constitute a funding eligibility decision.
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-sora font-bold text-[#081C3D] hover:text-[#1256A0]"
                >
                  Discuss Requirements <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
                    `Hello PMNY, I used the Opportunity Finder (Industry: ${industry}, Stage: ${businessType}${
                      location ? `, Location: ${location}` : ''
                    }). Please share more details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] text-white text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
