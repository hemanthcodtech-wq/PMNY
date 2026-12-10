import React from 'react';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/common/PageHero';
import PolicyLayout from '../components/common/PolicyLayout';
import { BUSINESS_INFO } from '../data/businessData';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing or using this website operated by ${BUSINESS_INFO.companyName} ("${BUSINESS_INFO.brandName}"), you agree to be bound by these Terms & Conditions and all applicable laws of India.`,
  },
  {
    title: '2. Nature of the Platform',
    body: 'PMNY is an entrepreneurship and business partnership networking platform. We are NOT a bank, Non-Banking Financial Company (NBFC), moneylender, government funding scheme, regulated investment provider, or multi-level marketing (MLM) scheme.',
  },
  {
    title: '3. No Automatic Approval or Guaranteed Support',
    body: 'Submitting an enquiry or partnership application does not create a binding partnership contract, nor does it guarantee approval, business setup, or company-funded business support. All applications are subject to eligibility assessment, company review, and formal written approval.',
  },
  {
    title: '4. Accuracy of Information',
    body: 'You agree to provide accurate, truthful, and complete information when submitting enquiries or applications. Providing false or misleading information may result in rejection or termination of review.',
  },
  {
    title: '5. Intellectual Property',
    body: 'All content on this website—including the PMNY name, logo, text, graphics, layout, and design—is the property of Partnership Management & Networking Company and may not be reproduced or redistributed without prior written permission.',
  },
  {
    title: '6. Limitation of Liability',
    body: 'To the fullest extent permitted by law, PMNY shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website or reliance on general informational content.',
  },
  {
    title: '7. Governing Law & Jurisdiction',
    body: 'These Terms & Conditions are governed by the laws of India. Any disputes arising out of or in connection with this website shall be subject to the exclusive jurisdiction of the competent courts in Visakhapatnam, Andhra Pradesh, India.',
  },
];

export default function TermsConditions() {
  return (
    <>
      <Helmet>
        <title>Terms &amp; Conditions | PMNY</title>
        <meta
          name="description"
          content="Terms and Conditions governing the use of the PMNY business opportunities and partnership platform."
        />
      </Helmet>

      <PageHero
        eyebrow="LEGAL & COMPLIANCE"
        title="Terms & Conditions"
        description={`${BUSINESS_INFO.companyName} (${BUSINESS_INFO.brandName}) — Draft for company approval.`}
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80"
      />

      <PolicyLayout sections={SECTIONS} currentPath="/terms-and-conditions" />
    </>
  );
}
