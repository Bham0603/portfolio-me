import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/data/projects';
import { ArrowRight } from 'lucide-react';

const CARD_HEIGHT = 84;
const CARD_GAP = 8;
const OPEN_STEP = CARD_HEIGHT + CARD_GAP;
const PEEK_Y_STEP = 12;

interface ProjectDeckProps {
  projects: Project[];
  expandDirection?: 'up' | 'down';
  className?: string;
}

/**
 * Featured-projects deck: three glass cards stacked on top of each other.
 * Symmetrical centered stack matching reference design.
 * The first project is the visible front card; the others peek symmetrically above it.
 * Hovering/focusing fans the stack upward into a vertical list and leaving
 * collapses it back into the stack.
 */
export function ProjectDeck({
  projects,
  expandDirection = 'up',
  className = '',
}: ProjectDeckProps) {
  const cards = projects.slice(0, 3);
  const isUp = expandDirection === 'up';

  return (
    <div
      className={`project-deck ${isUp ? 'project-deck-up' : 'project-deck-down'} relative w-full max-w-[312px] sm:w-[312px] shrink-0 ${className}`}
      style={
        {
          height: CARD_HEIGHT,
          '--deck-open-height': `${OPEN_STEP * 2 + CARD_HEIGHT}px`,
          '--deck-open-span': `${OPEN_STEP * 2}px`,
        } as React.CSSProperties
      }
      role="group"
      aria-label="Featured projects"
    >
      {cards.map((project, index) => {
        const openY = isUp ? -(index * OPEN_STEP) : index * OPEN_STEP;
        const peekY = -(index * PEEK_Y_STEP);
        // Symmetrical scale: index 0 = 1, index 1 = 0.95, index 2 = 0.90
        const peekScale = 1 - index * 0.05;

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
              className="group/card relative flex h-[84px] items-center overflow-hidden rounded-[22px] border border-white/30 bg-white/[0.14] p-2.5 backdrop-blur-[26px] transition-colors hover:border-white/45 hover:bg-white/[0.18] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#84cc16]"
              style={{
                boxShadow:
                  'inset 0 1px 1px 0 rgba(255, 255, 255, 0.45), 0 16px 36px -4px rgba(0, 0, 0, 0.24)',
              }}
            >
              <div className="project-deck-content flex h-full w-full items-center gap-3">
                <div className="relative h-[62px] w-[62px] shrink-0 overflow-hidden rounded-[14px] border border-white/30 bg-slate-800">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    sizes="62px"
                    className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[9.5px] font-bold tracking-[0.14em] text-white/60 uppercase">
                      {project.category}
                    </span>
                    <span className="shrink-0 text-[10px] font-medium tracking-tight text-white/55">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-1 truncate font-display text-[15px] sm:text-[16px] font-extrabold leading-none tracking-tight text-white uppercase">
                    {project.title}
                  </h3>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.14em] text-white/70 uppercase">
                      View Case Study
                    </span>
                    <ArrowRight className="h-3 w-3 text-white/70 transition-transform group-hover/card:translate-x-0.5" />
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
