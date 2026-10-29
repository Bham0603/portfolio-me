import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/data/projects';
import { ArrowRight } from 'lucide-react';

const CARD_HEIGHT = 92;
const CARD_GAP = 8;
const OPEN_STEP = CARD_HEIGHT + CARD_GAP;

interface ProjectDeckProps {
  projects: Project[];
}

/**
 * Featured-projects deck: three glass cards stacked on top of each other.
 * The first project is the visible front card; the others peek out above it.
 * Hovering/focusing fans the stack downward into a vertical list and leaving
 * collapses it back into the stack.
 */
export function ProjectDeck({ projects }: ProjectDeckProps) {
  const cards = projects.slice(0, 3);

  return (
    <div
      className="project-deck relative w-[340px] shrink-0"
      style={
        {
          height: CARD_HEIGHT,
          '--deck-open-height': `${OPEN_STEP * 2 + CARD_HEIGHT}px`,
        } as React.CSSProperties
      }
      role="group"
      aria-label="Featured projects"
    >
      {cards.map((project, index) => {
        return (
          <div
            key={project.slug}
            className="project-deck-card absolute inset-x-0 top-0"
            style={
              {
                zIndex: 30 - index * 10,
                '--deck-open-y': `${index * OPEN_STEP}px`,
                '--deck-peek-x': `${index * 6}px`,
                '--deck-peek-y': `${-(index * 7)}px`,
                '--deck-peek-scale': `${1 - index * 0.015}`,
              } as React.CSSProperties
            }
          >
            <Link
              href={`/projects/${project.slug}`}
              className="group/card relative flex h-[92px] items-center overflow-hidden rounded-[20px] border border-white/25 bg-white/[0.14] p-2.5 backdrop-blur-[28px] transition-colors hover:border-white/40 hover:bg-white/[0.17] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#84cc16]"
              style={{
                boxShadow:
                  'inset 0 1px 0.5px 0 rgba(255, 255, 255, 0.5), 0 14px 34px 0 rgba(0, 0, 0, 0.22)',
              }}
            >
              <div className="project-deck-content flex h-full w-full items-center gap-3">
                <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-[14px] border border-white/30 bg-slate-800">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    sizes="68px"
                    className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <span className="truncate text-[9px] font-bold tracking-[0.16em] text-white/60 uppercase">
                      {project.category}
                    </span>
                    <span className="shrink-0 text-[10.5px] font-medium tracking-tight text-white/55">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-1.5 truncate font-display text-[16px] font-extrabold leading-none tracking-tight text-white uppercase">
                    {project.title}
                  </h3>

                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.16em] text-white/70 uppercase">
                      View Case Study
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-white/70 transition-transform group-hover/card:translate-x-0.5" />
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
