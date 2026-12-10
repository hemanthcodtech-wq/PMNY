import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ShieldAlert } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import PolicyLayout from '../components/common/PolicyLayout';
import { BUSINESS_INFO } from '../data/businessData';

const SECTIONS = [
  {
    title: '1. Subject to Eligibility & Company Approval',
    body: BUSINESS_INFO.fundingDisclaimer,
  },
  {
    title: '2. Not a Bank, Lender, or Government Scheme',
    body: 'Partnership Management & Networking Company (PMNY) is not a bank, NBFC, financial institution, moneylender, government subsidy/funding scheme, or regulated investment advisor.',
  },
  {
    title: '3. No Guaranteed Funding or Returns',
    body: 'PMNY does not advertise or promise guaranteed funding, zero-condition capital, guaranteed income, fixed returns, or assured business profitability. Business outcomes depend on operational effort, market conditions, and compliance with applicable terms.',
  },
  {
    title: '4. Informational Tools & Opportunity Listings',
    body: 'Tools such as the Business Opportunity Finder and opportunity descriptions on this website are purely informational. They do not constitute a funding eligibility decision, financial advice, or a binding offer.',
  },
  {
    title: '5. Official Clarification',
    body: `All specific partnership terms, eligibility criteria, and business support arrangements are communicated directly by authorised PMNY personnel following formal review. For official clarification, contact us at ${BUSINESS_INFO.phone} or ${BUSINESS_INFO.email}.`,
  },
];

export default function FundingDisclaimer() {
  return (
    <>
      <Helmet>
        <title>Funding Disclaimer | PMNY</title>
        <meta
          name="description"
          content="Important Funding Disclaimer for Partnership Management & Networking Company (PMNY)."
        />
      </Helmet>

      <PageHero
        eyebrow="IMPORTANT NOTICE"
        title="Funding Disclaimer"
        description={BUSINESS_INFO.fundingDisclaimer}
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80"
      />

      <PolicyLayout
        sections={SECTIONS}
        currentPath="/funding-disclaimer"
        topNotice={
          <div className="p-6 rounded-2xl bg-[#081C3D] text-white flex items-start gap-3 border border-[#D4AF37]/40">
            <ShieldAlert className="w-6 h-6 text-[#D4AF37] shrink-0 mt-0.5" />
            <p className="font-jakarta text-sm leading-relaxed text-slate-200">
              {BUSINESS_INFO.extendedDisclaimer}
            </p>
          </div>
        }
      />
    </>
  );
}
