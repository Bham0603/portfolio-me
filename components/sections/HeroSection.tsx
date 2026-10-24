'use client';

import React from 'react';
import Image from 'next/image';
import { DraggableSticker } from '@/components/interactions/DraggableSticker';
import { CartoonEyes } from '@/components/interactions/CartoonEyes';
import { AvailabilityCard } from '@/components/ui/AvailabilityCard';
import { Bot, Code2, ShieldCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-slate-900"
    >
      {/* Background Landscape Image */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/hero-landscape.png"
          alt="Rolling green hills landscape"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Subtle gradient vignette at top & bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35 pointer-events-none" />
      </div>

      {/* Interactive Cursor-Following Cartoon Eyes */}
      <CartoonEyes mode="cursor" className="hero-cursor-eyes" />

      {/* Floating availability card on the left of the hero */}
      <div className="absolute top-20 left-4 z-30 md:top-24 md:left-8">
        <AvailabilityCard />
      </div>

      {/* Spacer for Navbar */}
      <div className="h-24 md:h-32" />

      {/* Center: Massive Headline & Floating Draggable Stickers */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full my-auto py-12 md:py-16 text-center select-none">
        <div className="relative inline-block max-w-5xl">
          {/* Main Headline */}
          <h1 className="font-display font-extrabold text-[42px] sm:text-[68px] md:text-[96px] lg:text-[112px] leading-[0.92] tracking-tighter text-white uppercase drop-shadow-sm">
            <span className="block">BUILDING</span>
            <span className="block">INTELLIGENT</span>
            <span className="block">SYSTEMS THAT</span>
            <span className="block">SOLVE REAL</span>
            <span className="block">PROBLEMS</span>
          </h1>

          {/* Floating Draggable Sticker 1: Top Right */}
          <div className="absolute -top-10 sm:-top-6 right-0 sm:right-10 md:right-16 z-20 scale-90 sm:scale-100">
            <DraggableSticker
              label="AI Agents"
              icon={<Bot className="w-3 h-3 text-white" />}
              initialRotation={8}
              bgColor="#d9f99d"
              badgeBg="#65a30d"
              clipColor="#65a30d"
            />
          </div>

          {/* Floating Draggable Sticker 2: Center Right */}
          <div className="absolute top-[40%] -right-4 sm:right-4 md:right-8 z-20 scale-90 sm:scale-100">
            <DraggableSticker
              label="Software Engineering"
              icon={<Code2 className="w-3 h-3 text-white" />}
              initialRotation={-5}
              bgColor="#fbcfe8"
              badgeBg="#db2777"
              clipColor="#db2777"
            />
          </div>

          {/* Floating Draggable Sticker 3: Mid Left */}
          <div className="absolute bottom-[20%] -left-4 sm:left-4 md:left-8 z-20 scale-90 sm:scale-100">
            <DraggableSticker
              label="Agent Security"
              icon={<ShieldCheck className="w-3 h-3 text-white" />}
              initialRotation={-9}
              bgColor="#ede9fe"
              badgeBg="#7c3aed"
              clipColor="#7c3aed"
            />
          </div>
        </div>
      </div>

      {/* Bottom Area: Bottom-left quote & Bottom-right preview card */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full pb-28 sm:pb-24 md:pb-16 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        {/* Bottom Left Quote */}
        <div className="max-w-xs text-white/95 select-none drop-shadow-sm">
          <p className="font-display font-bold text-base md:text-lg leading-snug">
            — Not just algorithms.
            <br />
            <span className="font-medium text-white/90">
              i build intelligent systems
              <br />
              that solve real problems
            </span>
          </p>
        </div>

        {/* Bottom Right Project Preview Card (Frosted Glass Stacked Card) */}
        <Link
          href="/projects/aegis"
          className="group glass-panel p-2.5 sm:p-3 rounded-2xl flex items-center gap-3.5 max-w-xs shadow-xl hover:scale-105 active:scale-95 transition-all text-left border border-white/40"
        >
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl overflow-hidden relative shrink-0 border border-white/30">
            <Image
              src="/images/projects/aegis.jpg"
              alt="Aegis preview"
              fill
              sizes="64px"
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div className="flex-1 min-w-0 pr-1">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              <span>FASTAPI • MCP</span>
              <span>2026</span>
            </div>
            <h4 className="font-display font-extrabold text-slate-900 text-sm md:text-base leading-tight truncate">
              AEGIS SECURITY
            </h4>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-blue-600 mt-0.5">
              <span>VIEW CASE STUDY</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
