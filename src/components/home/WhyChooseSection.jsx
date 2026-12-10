import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award } from 'lucide-react';
import TiltCard from '../animations/TiltCard';
import { WHY_CHOOSE_PMNY } from '../../data/businessData';

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.why-card',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-[#FAF8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0] mb-3">
            <span className="w-6 h-[2px] bg-[#D4AF37]" />
            WHY CHOOSE PMNY
          </div>
          <h2 className="font-sora text-3xl sm:text-4xl font-extrabold text-[#081C3D]">
            Growing Together Through Meaningful Partnerships
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_PMNY.map((item, idx) => (
            <TiltCard
              key={item.title}
              className="why-card bg-white rounded-2xl p-6 border border-[#E2E8F0] hover:border-[#D4AF37] hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#EDF3FA] text-[#081C3D] flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <span className="font-space text-xs font-bold text-[#64748B]">0{idx + 1}</span>
              </div>
              <h3 className="font-sora text-lg font-bold text-[#081C3D]">{item.title}</h3>
              <p className="font-jakarta text-sm text-[#64748B] mt-2 leading-relaxed">
                {item.description}
              </p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
