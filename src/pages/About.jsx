import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import VisionMissionSection from '../components/home/VisionMissionSection';
import WhyChooseSection from '../components/home/WhyChooseSection';
import JoinHandsBanner from '../components/home/JoinHandsBanner';

const VALUES = [
  'Trust',
  'Collaboration',
  'Transparency',
  'Entrepreneurship',
  'Sustainable Growth',
  'Empowerment',
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | PMNY – Partnership Management &amp; Networking Company</title>
        <meta
          name="description"
          content="Learn about Partnership Management & Networking Company (PMNY), our vision, mission, and commitment to connecting aspiring entrepreneurs with business opportunities."
        />
      </Helmet>

      <PageHero
        eyebrow="ABOUT PMNY"
        title="Building a Network of Future Entrepreneurs"
        description="Partnership Management & Networking Company (PMNY) is committed to creating business opportunities for individuals and aspiring entrepreneurs through company-funded business support, subject to eligibility and company approval."
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Purpose & Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-sora text-3xl font-extrabold text-[#081C3D]">
              Our Purpose &amp; Entrepreneurial Focus
            </h2>
            <p className="font-jakarta text-[#64748B] leading-relaxed">
              Our goal is to empower people, encourage entrepreneurship, generate employment
              opportunities and build a strong network of successful business partnerships. We aim
              to connect interested individuals with suitable business opportunities across
              different sectors and support their entrepreneurial journey.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {VALUES.map((val) => (
                <div
                  key={val}
                  className="flex items-center gap-2 p-3 rounded-xl bg-[#FAF8F2] border border-[#E2E8F0]"
                >
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="text-xs font-sora font-bold text-[#081C3D]">{val}</span>
                </div>
              ))}
            </div>
            <div className="pt-3">
              <Link
                to="/opportunities"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#081C3D] text-white font-sora font-bold text-sm hover:bg-[#1256A0] transition-colors"
              >
                Explore Business Sectors <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
              alt="Collaborative business networking"
              className="w-full h-[380px] object-cover rounded-3xl shadow-xl border border-[#E2E8F0]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <VisionMissionSection />
      <WhyChooseSection />
      <JoinHandsBanner />
    </>
  );
}
