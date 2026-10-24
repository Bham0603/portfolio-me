'use client';

import React from 'react';
import Image from 'next/image';
import { Marquee } from '@/components/interactions/Marquee';
import { DraggableSticker } from '@/components/interactions/DraggableSticker';
import { portfolioData } from '@/data/portfolio';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Doodles';
import { Mail, FileText, ArrowUpRight, Bot, Shield } from 'lucide-react';

export function FooterSection() {
  const email = portfolioData.personal.email;

  // Desktop browsers frequently have no default mail handler registered, so a
  // plain `mailto:` silently does nothing on PC. The Gmail compose URL opens a
  // prefilled compose in the browser instead. On Android/iOS we still hand off
  // to the installed mail app via mailto.
  const gmailComposeHref = (subject?: string) =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}${
      subject ? `&su=${encodeURIComponent(subject)}` : ''
    }`;

  const handleEmailClick = (subject?: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return;
    event.preventDefault();
    window.location.href = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className="relative w-full overflow-hidden bg-[#eef7b5] pt-12 md:pt-16 pb-20 md:pb-24 select-none">
      {/* Infinite Marquee Ticker behind the main card */}
      <div className="absolute top-0 left-0 right-0 py-3 opacity-25 pointer-events-none select-none">
        <Marquee speed="fast">
          <div className="flex items-center gap-8 font-display font-extrabold text-5xl md:text-7xl text-slate-800 tracking-tighter uppercase whitespace-nowrap">
            <span>LET&apos;S WORK</span>
            <span>•</span>
            <span>LET&apos;S BUILD</span>
            <span>•</span>
            <span>LET&apos;S INNOVATE</span>
            <span>•</span>
            <span>INTELLIGENT SYSTEMS</span>
            <span>•</span>
          </div>
        </Marquee>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10 pt-4">
        {/* Giant Rounded Landscape Footer Card */}
        <div className="relative min-h-[460px] md:min-h-[520px] rounded-3xl md:rounded-[36px] overflow-hidden shadow-2xl p-6 sm:p-8 md:p-12 flex flex-col justify-between border border-white/60 bg-slate-900">
          {/* Card Background Image */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <Image
              src="/images/footer-landscape.png"
              alt="Yellow wildflowers hill"
              fill
              sizes="100vw"
              className="object-cover object-center scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/35" />
          </div>

          {/* Top Row: Social Icons on Left & Supporting Note on Right */}
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            {/* Social Circle Links */}
            <div className="flex items-center gap-2.5">
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-900 shadow-md hover:scale-110 active:scale-95 transition-all"
                title="GitHub Profile"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-900 shadow-md hover:scale-110 active:scale-95 transition-all"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href={gmailComposeHref()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleEmailClick()}
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-900 shadow-md hover:scale-110 active:scale-95 transition-all"
                title="Send Email"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={portfolioData.personal.resumeUrl}
                download
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-900 shadow-md hover:scale-110 active:scale-95 transition-all"
                title="Download Résumé"
                aria-label="Download Résumé"
              >
                <FileText className="w-4 h-4" />
              </a>
            </div>

            {/* Note on Right */}
            <div className="text-white/95 max-w-xs sm:text-right drop-shadow-xs">
              <p className="font-display font-medium text-xs sm:text-sm md:text-base leading-snug">
                — Have an idea or complex system to build?
                <br />
                <span className="font-bold text-white">Let&apos;s turn it into an intelligent solution.</span>
              </p>
            </div>
          </div>

          {/* Bottom Row: Big Bold Title on Left & Connect CTA Button on Right */}
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pt-16">
            <div className="relative">
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-7xl text-white tracking-tight uppercase leading-[0.92] drop-shadow-md">
                LET&apos;S BUILD
                <br />
                SOMETHING
                <br />
                IMPACTFUL
              </h2>

              {/* Tilted Draggable Stickers Over Title */}
              <div className="hidden sm:block absolute -top-8 left-48 z-20">
                <DraggableSticker
                  label="Applied AI"
                  icon={<Bot className="w-3 h-3 text-white" />}
                  initialRotation={6}
                  bgColor="#d9f99d"
                  badgeBg="#65a30d"
                  clipColor="#65a30d"
                />
              </div>

              <div className="hidden sm:block absolute -bottom-5 left-56 z-20">
                <DraggableSticker
                  label="Secure Systems"
                  icon={<Shield className="w-3 h-3 text-white" />}
                  initialRotation={-4}
                  bgColor="#fbcfe8"
                  badgeBg="#db2777"
                  clipColor="#db2777"
                />
              </div>
            </div>

            {/* CTA Button */}
            <a
              href={gmailComposeHref('Collaboration Inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleEmailClick('Collaboration Inquiry')}
              className="px-8 py-3.5 rounded-full bg-white text-slate-900 font-display font-bold text-sm md:text-base tracking-tight shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <span>Let&apos;s connect</span>
              <ArrowUpRight className="w-4 h-4 text-slate-900" />
            </a>
          </div>
        </div>

        {/* Bottommost Footer Bar */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-700">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-slate-900 text-sm tracking-tight">
              Shubham Singh Portfolio
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-5 uppercase tracking-wider text-[11px] font-bold">
            {portfolioData.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="hover:text-slate-950 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={portfolioData.personal.resumeUrl}
              download
              className="hover:text-slate-950 transition-colors text-blue-700"
            >
              RÉSUMÉ
            </a>
          </nav>

          <div className="text-[11px] text-slate-500">
            © 2026 Shubham Singh. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
