'use client';

import React from 'react';
import { PinnedBadge } from '@/components/ui/PinnedBadge';
import { Pushpin, DoodleLimeBowls, DoodleCloud, DoodlePenNib, DoodleScribble, DoodlePastelSprinkles, DoodleCursorArrow } from '@/components/ui/Doodles';
import { EyeFollower } from '@/components/interactions/EyeFollower';
import { portfolioData } from '@/data/portfolio';
import { User, Sparkles } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="relative w-full py-24 md:py-32 bg-grid-paper overflow-hidden select-none">
      {/* Decorative Doodles Scattered in Background */}
      <div className="absolute top-12 left-4 md:left-12 opacity-80 pointer-events-none">
        <DoodleLimeBowls className="w-24 h-24 md:w-32 md:h-32" />
      </div>

      <div className="absolute top-28 left-[22%] opacity-70 pointer-events-none">
        <DoodleCloud className="w-14 h-10 md:w-18 md:h-12" />
      </div>

      <div className="absolute top-14 right-12 md:right-32 opacity-70 pointer-events-none">
        <DoodlePenNib className="w-8 h-12 md:w-10 md:h-14" />
      </div>

      <div className="absolute bottom-28 left-8 md:left-20 opacity-80 pointer-events-none">
        <DoodleScribble className="w-24 h-8" />
      </div>

      <div className="absolute bottom-36 left-[30%] opacity-80 pointer-events-none">
        <DoodleCursorArrow className="w-7 h-7" />
      </div>

      <div className="absolute bottom-16 right-10 md:right-28 opacity-80 pointer-events-none">
        <DoodlePastelSprinkles className="w-12 h-12" />
      </div>

      {/* Googly Eyes following mouse in top-right */}
      <div className="absolute top-16 right-4 sm:right-10 md:right-16 z-20">
        <div className="flex flex-col items-center">
          <EyeFollower eyeRadius={28} pupilRadius={11} gap={56} />
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
            always watching
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Section Pinned Badge */}
        <div className="flex justify-center mb-6">
          <PinnedBadge
            label="About"
            icon={<User className="w-3 h-3 text-white" />}
            rotation={-3}
            clipColor="#3b82f6"
          />
        </div>

        {/* Section Heading */}
        <div className="text-center max-w-4xl mx-auto mb-14 md:mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-slate-900 tracking-tight uppercase leading-[1.05]">
            I BUILD SYSTEMS
            <br />
            PEOPLE CAN RELY ON
          </h2>
          <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-700 font-medium max-w-2xl mx-auto leading-relaxed">
            I build practical software across AI agent security, high-performance browser tools,
            and urban simulation systems—turning complex distributed architectures into reliable,
            deterministic software.
          </p>

          {/* Central Pinned Sticker */}
          <div className="mt-6 inline-flex relative">
            <div className="relative px-4 py-2 rounded-lg bg-white shadow-sm border border-slate-200/60 flex items-center gap-2 transform -rotate-1 hover:rotate-0 transition-transform">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 pointer-events-none">
                <Pushpin className="w-5 h-5" color="#ef4444" />
              </div>
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-display font-bold text-xs tracking-tight text-slate-800">
                Practical • Performant • Secure
              </span>
            </div>
          </div>
        </div>

        {/* 4 Pinned Technical Highlight Cards (Scattered Corkboard Layout) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-5 pt-4">
          {portfolioData.technicalHighlights.map((item) => (
            <div
              key={item.title}
              className="group relative bg-white rounded-2xl p-6 shadow-md border border-slate-100 folded-corner-lime transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:rotate-0"
              style={{
                transform: `rotate(${item.rotation}deg)`,
              }}
            >
              {/* Pushpin at Top Center */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 pointer-events-none z-20">
                <Pushpin className="w-6 h-6" color={item.pinColor} />
              </div>

              {/* Card Content */}
              <div className="pt-2">
                <div className="font-display font-extrabold text-2xl md:text-3xl text-slate-900 tracking-tight">
                  {item.title}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-lime-700 mt-1 mb-2.5">
                  {item.category}
                </div>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
