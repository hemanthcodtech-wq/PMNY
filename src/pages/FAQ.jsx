import React from 'react';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/common/PageHero';
import FaqSection from '../components/home/FaqSection';
import JoinHandsBanner from '../components/home/JoinHandsBanner';

export default function FAQ() {
  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | PMNY</title>
        <meta
          name="description"
          content="Find answers to common questions about PMNY business opportunities, eligibility, and partnership support."
        />
      </Helmet>

      <PageHero
        eyebrow="FAQS"
        title="Frequently Asked Questions"
        description="Clear answers about PMNY business opportunities, eligibility, and partnership support."
        image="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80"
      />

      <FaqSection />
      <JoinHandsBanner />
    </>
  );
}
