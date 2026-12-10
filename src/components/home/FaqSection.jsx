import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/faqData';

export default function FaqSection({ limit }) {
  const [openIndex, setOpenIndex] = useState(0);
  const items = limit ? FAQ_ITEMS.slice(0, limit) : FAQ_ITEMS;

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0] mb-3">
            <span className="w-6 h-[2px] bg-[#D4AF37]" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="font-sora text-3xl sm:text-4xl font-extrabold text-[#081C3D]">
            Clear Answers About PMNY
          </h2>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen ? 'border-[#D4AF37] bg-[#FAF8F2]' : 'border-[#E2E8F0] bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="font-sora text-sm sm:text-base font-bold text-[#081C3D]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 font-jakarta text-sm text-[#64748B] leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
