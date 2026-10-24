'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { portfolioData } from '@/data/portfolio';

export const CARD_WIDTH = 360;
export const CARD_COMPACT_HEIGHT = 76;
export const CARD_EXPANDED_HEIGHT = 200;
const COLLAPSE_DELAY = 160;

interface AvailabilityCardProps {
  className?: string;
}

/**
 * The floating availability card: a compact glass pill on the left of the hero
 * that expands on hover/focus/tap to reveal the bio and expertise tags.
 *
 * The copy lives in a single headline that slides from beside the avatar
 * (compact) to below it (expanded), so there is no text cross-fade ghosting.
 * Width is fixed and height is explicit, which lets the browser interpolate the
 * growth smoothly; the copy is clipped by overflow-hidden.
 *
 * The animation is kept alive under `prefers-reduced-motion` (see globals.css)
 * because it is small, pointer-initiated and central to this card - the same
 * treatment as the cursor eyes and the floating dock.
 */
export function AvailabilityCard({ className = '' }: AvailabilityCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const expand = () => {
    cancelClose();
    setIsExpanded(true);
  };

  const scheduleCollapse = () => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => setIsExpanded(false), COLLAPSE_DELAY);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Tap outside to close on touch screens.
  useEffect(() => {
    if (!isExpanded) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') return;
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        setIsExpanded(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isExpanded]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsExpanded((value) => !value);
    } else if (event.key === 'Escape' && isExpanded) {
      event.preventDefault();
      setIsExpanded(false);
    }
  };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      aria-label={`${portfolioData.personal.status} - Shubham Singh, AI Engineer. Hover or focus for details.`}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') expand();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'touch') scheduleCollapse();
      }}
      onPointerDown={(event) => {
        // On touch screens a tap opens the card; tapping outside closes it.
        if (event.pointerType === 'touch' && !isExpanded) expand();
      }}
      onFocus={expand}
      onBlur={scheduleCollapse}
      onKeyDown={handleKeyDown}
      className={`availability-card relative cursor-pointer overflow-hidden rounded-[20px] border border-white/20 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#84cc16]/80 ${className}`}
      style={{
        width: CARD_WIDTH,
        height: isExpanded ? CARD_EXPANDED_HEIGHT : CARD_COMPACT_HEIGHT,
        backgroundColor: 'rgba(255, 255, 255, 0.12)',
        backdropFilter: 'blur(50px)',
        WebkitBackdropFilter: 'blur(50px)',
        boxShadow: isExpanded
          ? 'inset 0 1px 0.5px 0 rgba(255, 255, 255, 0.45), 0 20px 55px 0 rgba(0, 0, 0, 0.28)'
          : 'inset 0 1px 0.5px 0 rgba(255, 255, 255, 0.45), 0 8px 32px 0 rgba(0, 0, 0, 0.18)',
      }}
    >
      {/* Avatar - stays pinned top-left in both states */}
      <div className="absolute top-4 left-[18px] z-10 h-11 w-11 overflow-hidden rounded-full border border-white/40 bg-slate-800 shadow-md">
        <Image
          src="/images/avatar-photo.jpg"
          alt="Shubham Singh"
          width={44}
          height={44}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Status + name: beside the avatar when compact, below it when expanded */}
      <div
        className="availability-headline absolute top-[64px] left-[20px] z-0 w-[300px]"
        style={{
          transform: isExpanded ? 'translate3d(0, 0, 0)' : 'translate3d(58px, -40px, 0)',
        }}
      >
        <div className="flex items-center gap-1.5">
          <span className="availability-dot h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
          <span className="text-[12px] leading-[0.85] font-medium tracking-[-0.04em] whitespace-nowrap text-white">
            {portfolioData.personal.status}
          </span>
        </div>
        <div className="mt-1 text-[16px] leading-[0.85] font-medium tracking-[-0.04em] whitespace-nowrap text-white uppercase">
          Shubham Singh · AI Engineer
        </div>
      </div>

      {/* Bio + tags, revealed by the growing card */}
      <div
        aria-hidden={!isExpanded}
        className="availability-content absolute top-[116px] left-[20px] w-[320px]"
        style={{
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'translate3d(0, 0, 0)' : 'translate3d(0, 8px, 0)',
          transitionDelay: isExpanded ? '80ms' : '0ms',
        }}
      >
        <p className="text-[11.5px] leading-snug text-white/80">
          I build AI agents and software systems that solve practical problems.
        </p>
        <div className="mt-3 border-t border-white/10 pt-2 text-[10.5px] font-medium tracking-normal text-white/55">
          AI Agents · Software Engineering · Applied AI
        </div>
      </div>
    </div>
  );
}
