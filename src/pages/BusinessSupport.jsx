import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import BusinessSupportSection from '../components/home/BusinessSupportSection';
import { BUSINESS_INFO } from '../data/businessData';

export default function BusinessSupport() {
  return (
    <>
      <Helmet>
        <title>Funding &amp; Business Support | PMNY</title>
        <meta
          name="description"
          content="Explore company-funded business support at PMNY, subject to eligibility, company approval and applicable terms and conditions."
        />
      </Helmet>

      <PageHero
        eyebrow="FUNDING & BUSINESS SUPPORT"
        title="Explore Support for Your Business Journey"
        description={BUSINESS_INFO.fundingDisclaimer}
        image="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1600&q=80"
      />

      <BusinessSupportSection />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="p-8 rounded-3xl bg-[#FAF8F2] border border-[#E2E8F0] space-y-4">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-6 h-6 text-[#D4AF37]" />
              <h2 className="font-sora text-xl font-bold text-[#081C3D]">
                Important Regulatory &amp; Eligibility Clarification
              </h2>
            </div>
            <p className="font-jakarta text-sm text-[#64748B] leading-relaxed">
              {BUSINESS_INFO.extendedDisclaimer}
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-sora font-bold text-[#1256A0] hover:underline"
              >
                Contact Our Team for Clarification <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
