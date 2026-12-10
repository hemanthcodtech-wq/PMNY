import React from 'react';
import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/home/HeroSection';
import TrustStrip from '../components/home/TrustStrip';
import SectorMarquee from '../components/home/SectorMarquee';
import WelcomeSection from '../components/home/WelcomeSection';
import OpportunitiesBento from '../components/home/OpportunitiesBento';
import BusinessEcosystem from '../components/home/BusinessEcosystem';
import OpportunityFinder from '../components/home/OpportunityFinder';
import HowItWorksSection from '../components/home/HowItWorksSection';
import BusinessSupportSection from '../components/home/BusinessSupportSection';
import WhyChooseSection from '../components/home/WhyChooseSection';
import VisionMissionSection from '../components/home/VisionMissionSection';
import WhoCanExploreSection from '../components/home/WhoCanExploreSection';
import FaqSection from '../components/home/FaqSection';
import JoinHandsBanner from '../components/home/JoinHandsBanner';
import ContactLocationSection from '../components/home/ContactLocationSection';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>PMNY | Business Opportunities &amp; Partnership Networking in Visakhapatnam</title>
        <meta
          name="description"
          content="Explore business opportunities and entrepreneurship support with Partnership Management & Networking Company in Visakhapatnam. Discover suitable business sectors and enquire about partnership opportunities."
        />
      </Helmet>

      <HeroSection />
      <TrustStrip />
      <SectorMarquee />
      <WelcomeSection />
      <OpportunitiesBento />
      <BusinessEcosystem />
      <OpportunityFinder />
      <HowItWorksSection />
      <BusinessSupportSection />
      <WhyChooseSection />
      <VisionMissionSection />
      <WhoCanExploreSection />
      <FaqSection limit={6} />
      <JoinHandsBanner />
      <ContactLocationSection />
    </>
  );
}
