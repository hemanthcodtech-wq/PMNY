import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import FaqSection from '../components/home/FaqSection';
import { BUSINESS_INFO } from '../data/businessData';

const SECTIONS = [
  {
    title: 'Partnership Overview',
    text: 'PMNY connects aspiring entrepreneurs and small business owners with structured business opportunities across diverse sectors, supported by a collaborative business network.',
  },
  {
    title: 'Business Opportunity Selection',
    text: 'Applicants can choose from 20+ business opportunities spanning agriculture, retail, personal care, electronics, and manufacturing, based on their interests and local market.',
  },
  {
    title: 'Company Support & Eligibility',
    text: 'Company-funded business support is subject to eligibility assessment, company review, and formal company approval under applicable terms and conditions.',
  },
  {
    title: 'Entrepreneur Responsibilities',
    text: 'Partners are expected to bring dedication, ethical business conduct, and active involvement in day-to-day business operations.',
  },
];

export default function Partnership() {
  return (
    <>
      <Helmet>
        <title>Partnership Programme | PMNY</title>
        <meta
          name="description"
          content="Explore the PMNY Partnership Programme. Stronger Partnerships. Greater Possibilities."
        />
      </Helmet>

      <PageHero
        eyebrow="PARTNERSHIP PROGRAMME"
        title="Stronger Partnerships. Greater Possibilities."
        description={BUSINESS_INFO.fundingDisclaimer}
        image="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-20 bg-[#FAF8F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {SECTIONS.map((sec) => (
            <div
              key={sec.title}
              className="bg-white rounded-3xl p-8 border border-[#E2E8F0] shadow-xs"
            >
              <CheckCircle2 className="w-6 h-6 text-[#D4AF37] mb-4" />
              <h2 className="font-sora text-xl font-bold text-[#081C3D]">{sec.title}</h2>
              <p className="font-jakarta text-sm text-[#64748B] mt-3 leading-relaxed">
                {sec.text}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/apply"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#D4AF37] text-[#081C3D] font-sora font-bold text-sm hover:bg-[#F1D58A] transition-colors"
          >
            Apply for Partnership <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <FaqSection limit={5} />
    </>
  );
}
