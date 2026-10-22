'use client';

import React, { useState } from 'react';
import { PinnedBadge } from '@/components/ui/PinnedBadge';
import { portfolioData } from '@/data/portfolio';
import { Layers, ChevronDown, CheckCircle2 } from 'lucide-react';
import { DoodlePenNib, DoodlePastelSprinkles, DoodleCursorArrow } from '@/components/ui/Doodles';

export function ServicesSection() {
  const [expandedId, setExpandedId] = useState<string | null>('ai-security');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="services" className="relative w-full py-24 md:py-32 bg-grid-paper overflow-hidden select-none">
      {/* Decorative Doodles */}
      <div className="absolute top-16 left-8 md:left-24 opacity-70 pointer-events-none">
        <DoodlePenNib className="w-8 h-12" />
      </div>

      <div className="absolute top-28 right-8 md:right-24 opacity-80 pointer-events-none">
        <DoodlePastelSprinkles className="w-12 h-12" />
      </div>

      <div className="absolute bottom-16 left-12 opacity-80 pointer-events-none">
        <DoodleCursorArrow className="w-6 h-6" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">
          <div className="flex justify-center mb-5">
            <PinnedBadge
              label="Services"
              icon={<Layers className="w-3 h-3 text-white" />}
              rotation={2}
              clipColor="#3b82f6"
            />
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-slate-900 tracking-tight uppercase leading-[1.05]">
            WHERE I
            <br />
            CAN CONTRIBUTE
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 font-medium max-w-lg mx-auto">
            Technical areas where I build practical software, from agent security gateways to
            client-side WebAssembly tools.
          </p>
        </div>

        {/* Pastel Pill Rows */}
        <div className="flex flex-col gap-3.5 sm:gap-4">
          {portfolioData.services.map((service) => {
            const isExpanded = expandedId === service.id;

            return (
              <div
                key={service.id}
                onClick={() => toggleExpand(service.id)}
                className="group relative rounded-2xl md:rounded-3xl p-4 sm:p-5 md:p-6 shadow-xs border border-black/5 transition-all duration-300 hover:shadow-md cursor-pointer"
                style={{ backgroundColor: service.color }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-lg sm:text-xl md:text-2xl text-slate-900 tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium mt-0.5 line-clamp-1">
                      {service.subtitle}
                    </p>
                  </div>

                  {/* Circular expand button */}
                  <div
                    className="w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center shrink-0 shadow-xs transition-transform duration-300"
                    style={{ backgroundColor: service.badgeBg }}
                  >
                    <ChevronDown
                      className={`w-5 h-5 text-white transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </div>
                </div>

                {/* Expanded Content Drawer */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-black/10 text-slate-800 text-xs sm:text-sm leading-relaxed animate-in fade-in duration-200">
                    <p className="font-normal mb-3">{service.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/80 text-slate-800 text-[11px] font-semibold shadow-xs"
                        >
                          <CheckCircle2 className="w-3 h-3 text-slate-600" />
                          {tag}
                        </span>
                      ))}
                    </div>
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
