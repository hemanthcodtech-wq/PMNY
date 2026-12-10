import React from 'react';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/common/PageHero';
import ContactLocationSection from '../components/home/ContactLocationSection';
import FaqSection from '../components/home/FaqSection';
import { BUSINESS_INFO } from '../data/businessData';

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Us | PMNY – Visakhapatnam</title>
        <meta
          name="description"
          content="Contact Partnership Management & Networking Company (PMNY) in Visakhapatnam via phone, WhatsApp, email, or visit our office."
        />
      </Helmet>

      <PageHero
        eyebrow="CONTACT US"
        title="Let's Start Your Entrepreneurial Journey"
        description={`Reach out to ${BUSINESS_INFO.companyName} (${BUSINESS_INFO.brandName}) in Visakhapatnam for business opportunity enquiries, partnership discussions, and support information.`}
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
      />

      <ContactLocationSection />
      <FaqSection limit={6} />
    </>
  );
}
