import React from 'react';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/common/PageHero';
import PolicyLayout from '../components/common/PolicyLayout';
import { BUSINESS_INFO } from '../data/businessData';

const SECTIONS = [
  {
    title: '1. Introduction & Scope',
    body: `This Privacy Policy describes how ${BUSINESS_INFO.companyName} ("${BUSINESS_INFO.brandName}", "we", "our", or "us") collects, uses, stores, and protects personal information submitted through our website in accordance with applicable Indian laws, including the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023.`,
  },
  {
    title: '2. Information We Collect',
    body: 'When you submit an enquiry or partnership application on our website, we may collect basic contact and business-interest details such as your full name, mobile number, email address, city/district, state, preferred business opportunity, entrepreneurial background, and message.',
  },
  {
    title: '3. No Sensitive Financial Documents Collected Online',
    body: 'We do NOT collect Aadhaar numbers, PAN details, bank account numbers, credit/debit card details, or sensitive financial documents during initial online enquiries or through our website forms.',
  },
  {
    title: '4. Purpose of Processing',
    body: 'Your information is used strictly to: (a) respond to your enquiries and partnership applications; (b) discuss your business interests, location, and requirements; (c) assess preliminary suitability under company policies; and (d) communicate updates regarding your application.',
  },
  {
    title: '5. Cookies & Local Storage',
    body: 'Our website uses browser session storage (for displaying the introductory animation once per session) and local storage (to remember your saved/bookmarked business opportunities). We do not use intrusive third-party advertising trackers.',
  },
  {
    title: '6. Third-Party Services',
    body: 'Our website provides links to external services such as WhatsApp (for direct enquiry) and Google Maps (for office directions). Interactions with those platforms are governed by their respective privacy policies.',
  },
  {
    title: '7. Data Security & Retention',
    body: 'We implement reasonable administrative and technical safeguards to protect your information against unauthorized access, disclosure, or misuse. Information is retained only for as long as necessary to fulfil the purposes outlined in this policy or as required by applicable law.',
  },
  {
    title: '8. Your Rights & Contact',
    body: `You may request access to, correction of, or deletion of your personal information submitted through this website by contacting us at ${BUSINESS_INFO.email} or calling ${BUSINESS_INFO.phone}.`,
  },
  {
    title: '9. Policy Updates',
    body: 'PMNY may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective notice.',
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | PMNY</title>
        <meta
          name="description"
          content="Privacy Policy for Partnership Management & Networking Company (PMNY) in accordance with applicable Indian data protection laws."
        />
      </Helmet>

      <PageHero
        eyebrow="LEGAL & COMPLIANCE"
        title="Privacy Policy"
        description={`${BUSINESS_INFO.companyName} (${BUSINESS_INFO.brandName}) — Draft for company approval.`}
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80"
      />

      <PolicyLayout sections={SECTIONS} currentPath="/privacy-policy" />
    </>
  );
}
