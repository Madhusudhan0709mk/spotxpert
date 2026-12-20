'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LEARNING_PLATFORM_FAQS } from '@/src/data/learning-platform-faqs';

export default function FaqAccordionSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 bg-[#080D11] border-b border-[#1E2A33]"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
            Frequently Asked Questions
          </p>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance"
          >
            Technical, Commercial &amp; Ownership Questions Answered.
          </h2>
        </div>

        <div className="space-y-3">
          {LEARNING_PLATFORM_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `learning-faq-panel-${idx}`;
            const buttonId = `learning-faq-button-${idx}`;
            return (
              <div
                key={item.question}
                className="bg-[#10181F] border border-[#223039] rounded-xl overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-4.5 flex items-center justify-between gap-4 text-sm sm:text-base font-semibold text-[#F3F6F5] hover:bg-[#141E27] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#33A685] transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#42CF9F] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-5 pt-2 text-sm text-[#B6C5C0] leading-relaxed border-t border-[#1E2A33]"
                  >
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
