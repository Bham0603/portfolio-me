'use client';

import React from 'react';
import { PinnedBadge } from '@/components/ui/PinnedBadge';
import { Pushpin, DoodleLimeBowls, DoodleCloud } from '@/components/ui/Doodles';
import { portfolioData } from '@/data/portfolio';
import { Compass, Star, Quote } from 'lucide-react';

export function PrinciplesSection() {
  return (
    <section id="principles" className="relative w-full py-24 md:py-32 bg-grid-paper overflow-hidden select-none">
      {/* Background doodles */}
      <div className="absolute top-10 left-6 md:left-16 opacity-60 pointer-events-none">
        <DoodleLimeBowls className="w-20 h-20" />
      </div>

      <div className="absolute top-20 right-8 md:right-24 opacity-60 pointer-events-none">
        <DoodleCloud className="w-14 h-10" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="flex justify-center mb-5">
            <PinnedBadge
              label="Engineering Approach"
              icon={<Compass className="w-3 h-3 text-white" />}
              rotation={-3}
              clipColor="#3b82f6"
            />
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-slate-900 tracking-tight uppercase leading-[1.05]">
            HOW I APPROACH
            <br />
            SOFTWARE &amp; AI
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 font-medium max-w-lg mx-auto">
            Core technical philosophies distilled from building autonomous agent security,
            client-side WebAssembly engines, and urban simulation systems.
          </p>
        </div>

        {/* 3 Floating Principle Cards (Review-Style Corkboard Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-stretch">
          {portfolioData.principles.map((p) => (
            <div
              key={p.id}
              className="relative bg-white rounded-3xl p-6 sm:p-7 shadow-lg border border-slate-100 folded-corner-orange flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:rotate-0"
              style={{
                transform: `rotate(${p.rotation}deg)`,
              }}
            >
              {/* Red Pushpin at Top */}
              <div className="absolute -top-3.5 left-8 pointer-events-none z-20">
                <Pushpin className="w-6 h-6" color="#ef4444" />
              </div>

              <div>
                {/* 5 Golden Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(p.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Main Quote */}
                <blockquote className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug tracking-tight mb-4">
                  {p.quote}
                </blockquote>

                {/* Explanatory Takeaway */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-6">
                  {p.takeaway}
                </p>
              </div>

              {/* Author / Source Meta */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="font-display font-bold text-xs uppercase tracking-wider text-slate-900">
                    {p.author}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500">
                    {p.role}
                  </div>
                </div>
                <Quote className="w-5 h-5 text-slate-300 shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
