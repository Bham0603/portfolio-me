'use client';

import React, { useState, useRef, useEffect } from 'react';
import { CartoonEyes } from '@/components/interactions/CartoonEyes';

interface AvailabilityCardProps {
  className?: string;
}

export function AvailabilityCard({ className = '' }: AvailabilityCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isTouchDeviceRef = useRef(false);

  useEffect(() => {
    const onTouch = () => {
      isTouchDeviceRef.current = true;
    };
    window.addEventListener('touchstart', onTouch, { once: true, passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouch);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (isTouchDeviceRef.current) return;
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsExpanded(true);
  };

  const handleMouseLeave = () => {
    if (isTouchDeviceRef.current) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    // Debounced closing delay (250ms) to prevent flickering when moving pointer
    closeTimerRef.current = setTimeout(() => {
      setIsExpanded(false);
    }, 250);
  };

  const handleClick = (e: React.MouseEvent) => {
    // On touch devices or keyboard activation, toggle expanded state
    if (isTouchDeviceRef.current) {
      e.stopPropagation();
      setIsExpanded((prev) => !prev);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsExpanded((prev) => !prev);
    } else if (e.key === 'Escape' && isExpanded) {
      e.preventDefault();
      setIsExpanded(false);
    }
  };

  // Close when clicking outside on mobile
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsExpanded(false);
      }
    };

    if (isExpanded) {
      document.addEventListener('click', handleDocumentClick);
    }
    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, [isExpanded]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-block select-none ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      aria-haspopup="dialog"
      aria-label="Available for work - Shubham Singh AI Engineer profile card"
    >
      {/* Invisible spacer so navbar layout remains stable */}
      <div className="h-[52px] sm:h-[56px] w-[260px] sm:w-[285px] pointer-events-none opacity-0" />

      {/* Floating Eyes in Sky (visible in compact state, positioned to the right of the card as in Reference 1) */}
      <div
        className={`absolute top-1 pointer-events-auto transition-all duration-300 ease-out ${
          isExpanded
            ? 'opacity-0 scale-90 pointer-events-none translate-x-4 -translate-y-2'
            : 'opacity-100 scale-100 left-[272px] sm:left-[300px]'
        }`}
        aria-hidden={isExpanded}
      >
        <CartoonEyes />
      </div>

      {/* The Single Continuous Transforming Glass Card */}
      <div
        className={`absolute top-0 left-0 z-50 overflow-hidden rounded-[22px] border border-white/25 bg-white/[0.08] backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.18)] transition-all duration-300 ease-out cursor-pointer hover:border-white/35 ${
          isExpanded
            ? 'w-[315px] sm:w-[345px] p-4 sm:p-4.5 bg-white/[0.12] backdrop-blur-lg shadow-[0_16px_48px_0_rgba(0,0,0,0.25)]'
            : 'w-[260px] sm:w-[285px] p-2 sm:p-2.5'
        }`}
      >
        {/* COMPACT STATE LAYOUT */}
        <div
          className={`transition-opacity duration-200 ease-out ${
            isExpanded ? 'hidden opacity-0' : 'flex items-center gap-2.5 opacity-100'
          }`}
        >
          {/* Avatar (clean "SS" initials monogram in frosted slate) */}
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-white/40 bg-gradient-to-br from-slate-700/90 via-slate-800/95 to-slate-900 shadow-inner flex items-center justify-center shrink-0">
            <span className="font-display font-extrabold text-white text-[12px] sm:text-[13px] tracking-wider select-none">
              SS
            </span>
          </div>

          {/* Compact Info Lines */}
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] shrink-0" />
              <span className="text-[10.5px] sm:text-[11px] font-medium text-white/90 tracking-tight whitespace-nowrap">
                Available for work
              </span>
            </div>
            <span className="font-display font-extrabold text-[11px] sm:text-[12px] text-white tracking-wider uppercase truncate mt-0.5">
              SHUBHAM SINGH · AI ENGINEER
            </span>
          </div>
        </div>

        {/* EXPANDED STATE LAYOUT (Matches Reference Screenshot 2) */}
        <div
          className={`flex flex-col transition-all duration-300 ease-out ${
            isExpanded
              ? 'opacity-100 pointer-events-auto block'
              : 'opacity-0 pointer-events-none hidden'
          }`}
        >
          {/* Top Row: Avatar at upper-left, Cartoon Eyes at upper-right */}
          <div className="flex items-start justify-between w-full">
            {/* Avatar */}
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-white/40 bg-gradient-to-br from-slate-700/90 via-slate-800/95 to-slate-900 shadow-md flex items-center justify-center shrink-0">
              <span className="font-display font-extrabold text-white text-xs sm:text-sm tracking-wider select-none">
                SS
              </span>
            </div>

            {/* Cartoon Eyes at upper-right inside card */}
            <div className="pt-0.5 pr-0.5">
              <CartoonEyes />
            </div>
          </div>

          {/* Status line: green indicator and text */}
          <div className="flex items-center gap-1.5 mt-3.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] shrink-0" />
            <span className="text-[11.5px] font-medium text-white/90 tracking-tight">
              Available for work
            </span>
          </div>

          {/* Name & Role */}
          <h3 className="font-display font-extrabold text-[13px] sm:text-[14px] text-white tracking-wider uppercase mt-1">
            SHUBHAM SINGH · AI ENGINEER
          </h3>

          {/* Short Bio Description */}
          <p className="text-[11.5px] text-white/85 leading-snug font-normal mt-2">
            I build AI agents and software systems that solve practical problems.
          </p>

          {/* Technology / Expertise Labels */}
          <div className="mt-3 pt-2.5 border-t border-white/10 text-[10.5px] font-medium text-white/60 tracking-normal">
            AI Agents · Software Engineering · Applied AI
          </div>
        </div>
      </div>
    </div>
  );
}
