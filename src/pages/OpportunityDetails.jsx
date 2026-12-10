import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShieldAlert,
  ChevronDown,
  Briefcase,
} from 'lucide-react';
import { OPPORTUNITIES } from '../data/opportunitiesData';
import { BUSINESS_INFO } from '../data/businessData';

export default function OpportunityDetails() {
  const { slug } = useParams();
  const opp = OPPORTUNITIES.find((o) => o.slug === slug);
  const [openFaq, setOpenFaq] = useState(0);

  if (!opp) {
    return (
      <div className="pt-40 pb-24 text-center px-4">
        <h1 className="font-sora text-3xl font-bold text-[#081C3D]">Opportunity Not Found</h1>
        <Link
          to="/opportunities"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-[#081C3D] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Opportunities
        </Link>
      </div>
    );
  }

  const related = OPPORTUNITIES.filter(
    (o) => o.category === opp.category && o.slug !== opp.slug
  ).slice(0, 3);

  const faqs = opp.faqs || [
    {
      question: `How can I apply for the ${opp.name} opportunity?`,
      answer: `You can submit your interest online through our Apply Now page by selecting "${opp.name}", or contact our team via phone or WhatsApp at ${BUSINESS_INFO.phone}.`,
    },
    {
      question: `Is company-funded business support available for ${opp.name}?`,
      answer:
        'Company-funded business support may be available subject to eligibility assessment, company review, and formal company approval under applicable terms and conditions.',
    },
    {
      question: 'What happens after I submit my enquiry?',
      answer:
        'Our team will review your details, discuss your preferred location and requirements, and explain the applicable eligibility and partnership process.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>{opp.name} | Business Opportunity – PMNY</title>
        <meta name="description" content={opp.shortDescription} />
      </Helmet>

      {/* Hero */}
      <section className="pt-36 pb-16 bg-[#030D20] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Link
            to="/opportunities"
            className="inline-flex items-center gap-1.5 text-xs font-inter text-[#F1D58A] hover:underline mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to All Opportunities
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="px-3 py-1 rounded-full bg-[#D4AF37]/20 text-[#F1D58A] text-xs font-inter font-semibold">
                {opp.category}
              </span>
              <h1 className="font-sora text-4xl sm:text-5xl font-extrabold mt-4">{opp.name}</h1>
              <p className="font-jakarta text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
                {opp.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-8">
                <Link
                  to={`/apply?opportunity=${encodeURIComponent(opp.name)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4AF37] text-[#081C3D] font-sora font-bold text-sm hover:bg-[#F1D58A]"
                >
                  Apply Now <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
                    `Hello PMNY, I am interested in the ${opp.name} business opportunity. Please share more details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-sora font-bold text-sm"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <img
                src={opp.image}
                alt={opp.name}
                className="w-full h-72 sm:h-80 object-cover rounded-3xl border border-[#D4AF37]/40 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Business Support */}
      <section className="py-14 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0]">
              <Briefcase className="w-4 h-4 text-[#D4AF37]" />
              OPPORTUNITY OVERVIEW
            </div>
            <h2 className="font-sora text-2xl sm:text-3xl font-extrabold text-[#081C3D]">
              About {opp.name}
            </h2>
            <p className="font-jakarta text-sm sm:text-base text-[#64748B] leading-relaxed">
              {opp.overview || opp.shortDescription}
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#FAF8F2] p-6 rounded-2xl border border-[#E2E8F0] space-y-3">
            <h3 className="font-sora text-lg font-bold text-[#081C3D]">
              Business Support &amp; Partnership
            </h3>
            <p className="font-jakarta text-xs sm:text-sm text-[#64748B] leading-relaxed">
              PMNY connects aspiring entrepreneurs with {opp.name} opportunities and provides
              company-funded business support under applicable eligibility requirements and
              company-approved arrangements.
            </p>
            <Link
              to="/business-support"
              className="inline-flex items-center gap-1.5 text-xs font-sora font-bold text-[#1256A0] hover:underline"
            >
              Learn About Business Support <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="py-16 bg-[#FAF8F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0]">
            <h2 className="font-sora text-lg font-bold text-[#081C3D] mb-4">
              General Business Activities
            </h2>
            <ul className="space-y-3">
              {opp.activities.map((act) => (
                <li key={act} className="flex items-start gap-2.5 text-sm text-[#64748B]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0]">
            <h2 className="font-sora text-lg font-bold text-[#081C3D] mb-4">
              Typical Customer Segments
            </h2>
            <ul className="space-y-3">
              {opp.customerSegments.map((seg) => (
                <li key={seg} className="flex items-start gap-2.5 text-sm text-[#64748B]">
                  <CheckCircle2 className="w-4 h-4 text-[#1256A0] shrink-0 mt-0.5" />
                  <span>{seg}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0]">
            <h2 className="font-sora text-lg font-bold text-[#081C3D] mb-4">
              Potential Operating Requirements
            </h2>
            <ul className="space-y-3">
              {opp.operatingRequirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5 text-sm text-[#64748B]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Opportunity FAQs */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-16">
          <div className="text-center mb-8">
            <span className="text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0]">
              OPPORTUNITY FAQS
            </span>
            <h2 className="font-sora text-2xl sm:text-3xl font-extrabold text-[#081C3D] mt-2">
              Frequently Asked Questions About {opp.name}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-colors ${
                    isOpen ? 'border-[#D4AF37] bg-white' : 'border-[#E2E8F0] bg-white/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                    aria-expanded={isOpen}
                  >
                    <span className="font-sora text-sm sm:text-base font-bold text-[#081C3D]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 font-jakarta text-sm text-[#64748B] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Eligibility Disclaimer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
          <div className="p-5 rounded-2xl bg-[#081C3D] text-slate-200 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm leading-relaxed">
              <strong className="text-[#F1D58A]">Eligibility Disclaimer:</strong>{' '}
              {BUSINESS_INFO.fundingDisclaimer} Specific partnership terms and support arrangements
              are communicated only after company review and approval.
            </p>
          </div>
        </div>

        {/* Related Opportunities */}
        {related.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-14">
            <h2 className="font-sora text-2xl font-bold text-[#081C3D] mb-6">
              Related Opportunities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/opportunities/${rel.slug}`}
                  className="bg-white rounded-2xl p-5 border border-[#E2E8F0] hover:border-[#D4AF37] transition-all"
                >
                  <span className="text-[11px] font-inter font-semibold text-[#1256A0]">
                    {rel.category}
                  </span>
                  <h3 className="font-sora text-base font-bold text-[#081C3D] mt-1">{rel.name}</h3>
                  <p className="text-xs text-[#64748B] mt-2 line-clamp-2">{rel.shortDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
