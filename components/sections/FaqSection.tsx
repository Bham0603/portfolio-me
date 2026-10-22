'use client';

import React, { useState } from 'react';
import { PinnedBadge } from '@/components/ui/PinnedBadge';
import { portfolioData } from '@/data/portfolio';
import { HelpCircle, Plus } from 'lucide-react';
import { DoodleScribble, DoodlePastelSprinkles } from '@/components/ui/Doodles';

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <section id="faqs" className="relative w-full py-24 md:py-32 bg-grid-paper overflow-hidden select-none">
      {/* Decorative Doodles */}
      <div className="absolute top-12 left-10 opacity-70 pointer-events-none">
        <DoodleScribble className="w-20 h-6" />
      </div>

      <div className="absolute bottom-12 right-12 opacity-80 pointer-events-none">
        <DoodlePastelSprinkles className="w-12 h-12" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">
          <div className="flex justify-center mb-5">
            <PinnedBadge
              label="FAQs"
              icon={<HelpCircle className="w-3 h-3 text-white" />}
              rotation={-2}
              clipColor="#3b82f6"
            />
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-slate-900 tracking-tight uppercase leading-[1.05]">
            ANSWER BEFORE
            <br />
            YOU ASK
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 font-medium max-w-md mx-auto">
            Common questions about technical stack, open-source code repositories, and work
            collaboration.
          </p>
        </div>

        {/* Scattered / Interactive FAQ Pills */}
        <div className="flex flex-col gap-4">
          {portfolioData.faqs.map((faq) => {
            const isOpen = openFaq === faq.id;

            return (
              <div
                key={faq.id}
                onClick={() => toggleFaq(faq.id)}
                className="group rounded-2xl md:rounded-3xl p-4 sm:p-5 md:p-6 shadow-xs border border-black/5 transition-all duration-300 hover:shadow-md cursor-pointer"
                style={{ backgroundColor: faq.color }}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display font-bold text-base sm:text-lg md:text-xl text-slate-900 tracking-tight">
                    {faq.question}
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-white/80 shadow-xs flex items-center justify-center shrink-0 transition-transform duration-200">
                    <Plus
                      className={`w-4 h-4 text-slate-900 transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                    />
                  </div>
                </div>

                {isOpen && (
                  <div className="mt-3.5 pt-3.5 border-t border-black/10 text-slate-800 text-xs sm:text-sm leading-relaxed animate-in fade-in duration-200">
                    <p className="font-normal">{faq.answer}</p>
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
