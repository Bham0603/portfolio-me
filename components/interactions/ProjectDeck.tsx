'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/data/projects';
import { ArrowRight } from 'lucide-react';

const CARD_HEIGHT = 86;
const CARD_GAP = 10;
const OPEN_STEP = CARD_HEIGHT + CARD_GAP; // 96px
const PEEK_Y_STEP = 12;

interface ProjectDeckProps {
  projects: Project[];
  expandDirection?: 'up' | 'down';
  className?: string;
  onSelectProject?: (project: Project) => void;
  activeSlug?: string;
}

/**
 * Featured-projects deck: three glass cards stacked on top of each other.
 * Symmetrical centered stack matching reference video design.
 * The front card (index 0) is fully visible at rest; the others peek symmetrically above it.
 * Hovering/focusing fans the stack upward into a vertical column;
 * leaving smoothly collapses it back into the layered stack.
 * Clicking a card opens the interactive case study modal.
 */
export function ProjectDeck({
  projects,
  expandDirection = 'up',
  className = '',
  onSelectProject,
  activeSlug,
}: ProjectDeckProps) {
  const cards = projects.slice(0, 3);
  const isUp = expandDirection === 'up';

  const [isHovered, setIsHovered] = useState(false);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    // 160ms debounce prevents flickering when moving across card borders
    hoverTimerRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 160);
  };

  return (
    <div
      className={`project-deck ${isUp ? 'project-deck-up' : 'project-deck-down'} ${
        isHovered ? 'is-expanded' : ''
      } relative w-full max-w-[320px] sm:w-[320px] shrink-0 select-none ${className}`}
      style={
        {
          height: CARD_HEIGHT,
          '--deck-open-height': `${OPEN_STEP * 2 + CARD_HEIGHT}px`,
          '--deck-open-span': `${OPEN_STEP * 2 + 10}px`,
        } as React.CSSProperties
      }
      role="group"
      aria-label="Featured projects stack"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {cards.map((project, index) => {
        // When expanded upward:
        // index 0 (front, bottom card): openY = 0px
        // index 1 (middle card): openY = -96px
        // index 2 (top card): openY = -192px
        const openY = isUp ? -(index * OPEN_STEP) : index * OPEN_STEP;
        const peekY = -(index * PEEK_Y_STEP);
        // Symmetrical scale: index 0 = 1.0, index 1 = 0.94, index 2 = 0.88
        const peekScale = 1 - index * 0.06;
        const isActive = activeSlug === project.slug;

        return (
          <div
            key={project.slug}
            className="project-deck-card absolute inset-x-0 top-0"
            style={
              {
                zIndex: 30 - index * 10,
                '--deck-open-y': `${openY}px`,
                '--deck-peek-x': '0px',
                '--deck-peek-y': `${peekY}px`,
                '--deck-peek-scale': `${peekScale}`,
              } as React.CSSProperties
            }
          >
            <Link
              href={`/projects/${project.slug}`}
              onClick={(e) => {
                if (onSelectProject) {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              className={`group/card relative flex h-[86px] items-center overflow-hidden rounded-[22px] border p-2.5 backdrop-blur-[26px] transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-lime-400 ${
                isActive
                  ? 'border-white/70 bg-white/[0.24] ring-1 ring-white/50'
                  : 'border-white/35 bg-white/[0.14] hover:border-white/55 hover:bg-white/[0.22]'
              }`}
              style={{
                boxShadow:
                  'inset 0 1px 1px 0 rgba(255, 255, 255, 0.45), 0 16px 36px -4px rgba(0, 0, 0, 0.28)',
              }}
            >
              <div className="project-deck-content flex h-full w-full items-center gap-3">
                {/* Thumbnail Preview */}
                <div
                  className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[16px] border border-white/30 bg-slate-800"
                  style={{ width: 64, height: 64 }}
                >
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                  />
                </div>

                {/* Card Text & Metadata */}
                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[10px] font-bold tracking-[0.14em] text-white/60 uppercase">
                      {project.category}
                    </span>
                    <span className="shrink-0 text-[10.5px] font-medium tracking-tight text-white/55">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-1 truncate font-display text-[16px] sm:text-[17px] font-extrabold leading-none tracking-tight text-white uppercase">
                    {project.title}
                  </h3>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.14em] text-white/70 uppercase">
                      View Case Study
                    </span>
                    <div className="flex h-5 w-5 items-center justify-center rounded-full border border-white/25 bg-black/40 transition-all duration-300 group-hover/card:scale-105 group-hover/card:bg-black/60 group-hover/card:border-white/50">
                      <ArrowRight className="h-2.5 w-2.5 text-white/90 transition-transform duration-300 group-hover/card:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
