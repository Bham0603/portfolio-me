'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { portfolioData } from '@/data/portfolio';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-40 px-4 md:px-8 py-5 md:py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left: Frosted glass status pill */}
        <div className="glass-hero-badge flex items-center gap-2 px-2.5 py-1.5 md:px-3.5 md:py-2 rounded-full text-white text-xs md:text-sm font-medium tracking-tight shadow-lg shrink-0">
          <div className="relative w-6 h-6 md:w-7 md:h-7 rounded-full overflow-hidden border border-white/40 shrink-0">
            <Image
              src="/images/avatar.png"
              alt="Shubham Singh"
              width={28}
              height={28}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#84cc16] animate-pulse shrink-0" />
            <span className="hidden sm:inline-block text-[11px] md:text-xs text-white/90 uppercase tracking-wider font-semibold whitespace-nowrap">
              {portfolioData.personal.status}
            </span>
          </div>
          <span className="hidden md:inline-block text-white/40 font-light">|</span>
          <span className="hidden md:inline-block text-xs uppercase tracking-wider text-white font-bold whitespace-nowrap">
            SHUBHAM
          </span>
        </div>

        {/* Center: Brand Mark */}
        <a
          href="#hero"
          onClick={(e) => handleScrollTo(e, '#hero')}
          className="absolute left-1/2 -translate-x-1/2 font-display font-extrabold text-xl md:text-2xl tracking-tighter text-white hover:opacity-90 transition-opacity"
        >
          CREATIE<sup className="text-xs font-bold ml-0.5">®</sup>
        </a>

        {/* Right: Desktop Navigation & Contact CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <nav className="flex items-center gap-4 text-white/85 text-xs font-bold tracking-wider uppercase">
            {portfolioData.navLinks.slice(0, 5).map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="/resume.pdf"
            download="Shubham_Resume.pdf"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel text-white text-xs font-bold tracking-wider uppercase border border-white/40 shadow-sm hover:scale-105 active:scale-95 transition-all"
            title="Download Official PDF Resume"
          >
            <FileText className="w-3.5 h-3.5 text-[#84cc16]" />
            PDF
          </a>

          <a
            href="#footer"
            onClick={(e) => handleScrollTo(e, '#footer')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-slate-900 text-xs font-bold tracking-wider uppercase shadow-md hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all"
          >
            LET&apos;S TALK
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-full glass-hero-badge text-white focus:outline-hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 mx-2 p-5 rounded-2xl glass-panel shadow-2xl border border-white/60 animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-3 text-center">
            {portfolioData.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="py-2 text-sm font-bold tracking-wider uppercase text-slate-800 hover:text-blue-600 transition-colors border-b border-slate-100 last:border-none"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download="Shubham_Resume.pdf"
              className="mt-2 py-2.5 rounded-xl bg-[#84cc16] text-slate-950 text-xs font-bold tracking-wider uppercase shadow-md flex items-center justify-center gap-1.5"
            >
              <FileText className="w-4 h-4" />
              DOWNLOAD RÉSUMÉ (PDF)
            </a>
            <a
              href="#footer"
              onClick={(e) => handleScrollTo(e, '#footer')}
              className="py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold tracking-wider uppercase shadow-md text-center"
            >
              LET&apos;S TALK
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
