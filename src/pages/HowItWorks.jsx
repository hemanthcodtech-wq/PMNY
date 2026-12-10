import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import HowItWorksSection from '../components/home/HowItWorksSection';
import { BUSINESS_INFO } from '../data/businessData';

export default function HowItWorks() {
  return (
    <>
      <Helmet>
        <title>How It Works | PMNY Partnership Process</title>
        <meta
          name="description"
          content="Understand the step-by-step process to explore business opportunities and apply for partnership with PMNY."
        />
      </Helmet>

      <PageHero
        eyebrow="THE PROCESS"
        title="How the PMNY Partnership Journey Works"
        description="Every stage of our partnership process is guided by transparency, eligibility assessment, and formal company approval."
        image="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80"
      />

      <HowItWorksSection />

      <section className="pb-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF8F2] border border-[#D4AF37]/40 space-y-4">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-6 h-6 text-[#D4AF37]" />
              <h2 className="font-sora text-xl font-bold text-[#081C3D]">
                Important Process Note
              </h2>
            </div>
            <p className="font-jakarta text-sm text-[#64748B] leading-relaxed">
              {BUSINESS_INFO.fundingDisclaimer} Submitting an application or discussing your
              requirements does not guarantee automatic approval or funding.
            </p>
            <div className="pt-2">
              <Link
                to="/apply"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#081C3D] text-white font-sora font-bold text-sm hover:bg-[#1256A0]"
              >
                Start Your Application <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
