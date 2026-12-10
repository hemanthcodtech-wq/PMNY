import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Phone, ShieldAlert, ChevronDown } from 'lucide-react';
import MagneticButton from '../animations/MagneticButton';
import { BUSINESS_INFO } from '../../data/businessData';

export default function HeroSection() {
  const heroRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.querySelectorAll('.hero-reveal') || [],
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.15,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center bg-[#030D20] text-white overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24"
    >
      {/* Background Gradient & Architectural Photography */}
      <div className="absolute inset-0">
        <img
          src="/images/home-hero.jpg"
          alt="Entrepreneurs and business partners collaborating"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#030D20]/95 via-[#081C3D]/80 to-[#030D20]/70" />
      </div>

      {/* Decorative Animated Golden Network SVG */}
      <svg
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[620px] h-[620px] opacity-25 pointer-events-none hidden lg:block"
        viewBox="0 0 500 500"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="250" cy="250" r="190" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="6 6" />
        <circle cx="250" cy="250" r="120" stroke="#F1D58A" strokeWidth="0.8" />
        <path d="M250 60 L380 170 L340 350 L160 350 L120 170 Z" stroke="#D4AF37" strokeWidth="1" />
        <path d="M250 60 L250 440 M60 250 L440 250" stroke="#D4AF37" strokeWidth="0.5" opacity="0.5" />
        <circle cx="250" cy="60" r="5" fill="#D4AF37" />
        <circle cx="380" cy="170" r="5" fill="#F1D58A" />
        <circle cx="340" cy="350" r="5" fill="#D4AF37" />
        <circle cx="160" cy="350" r="5" fill="#F1D58A" />
        <circle cx="120" cy="170" r="5" fill="#D4AF37" />
        <circle cx="250" cy="250" r="8" fill="#D4AF37" />
      </svg>

      <div ref={contentRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-3xl">
          <div className="hero-reveal inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#D4AF37]/40 text-[#F1D58A] text-xs font-inter font-semibold tracking-[0.18em] uppercase mb-6">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
            YOUR JOURNEY TOWARDS ENTREPRENEURSHIP
          </div>

          <h1 className="hero-reveal font-sora text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] tracking-tight text-white">
            Building Opportunities.{' '}
            <span className="text-gold-gradient block sm:inline">Empowering Entrepreneurs.</span>{' '}
            <span className="block mt-1">Growing Together.</span>
          </h1>

          <p className="hero-reveal font-jakarta text-base sm:text-lg text-slate-300 mt-6 leading-relaxed max-w-2xl">
            Discover business opportunities across multiple sectors and explore company-funded
            business support designed to help aspiring entrepreneurs begin their entrepreneurial
            journey.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="hero-reveal flex flex-wrap items-center gap-4 mt-8">
            <MagneticButton>
              <Link
                to="/opportunities"
                data-cursor="EXPLORE"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4AF37] text-[#081C3D] font-sora font-bold text-sm hover:bg-[#F1D58A] transition-all shadow-lg"
              >
                Explore Business Opportunities
                <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticButton>

            <Link
              to="/apply"
              data-cursor="APPLY"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 border border-white/25 text-white font-sora font-semibold text-sm hover:bg-white/20 transition-all"
            >
              Become a Business Partner
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#F1D58A] hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              Talk to Our Team
            </Link>
          </div>

          {/* Clearly Visible Funding Disclaimer */}
          <div className="hero-reveal mt-10 p-4 rounded-xl bg-[#081C3D]/80 border border-[#D4AF37]/30 max-w-2xl flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {BUSINESS_INFO.fundingDisclaimer}
            </p>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 text-slate-400">
        <span className="text-[10px] uppercase tracking-[0.2em] font-inter">Scroll</span>
        <ChevronDown className="w-4 h-4 text-[#D4AF37] animate-bounce" />
      </div>
    </section>
  );
}
