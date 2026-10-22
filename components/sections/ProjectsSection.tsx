'use client';

import React from 'react';
import Image from 'next/image';
import { PinnedBadge } from '@/components/ui/PinnedBadge';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { projects } from '@/data/projects';
import { FolderGit2, ArrowUpRight } from 'lucide-react';

export function ProjectsSection() {
  return (
    <section id="project" className="relative w-full py-28 md:py-36 overflow-hidden bg-slate-900">
      {/* Background Landscape Artwork */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <Image
          src="/images/projects-landscape.png"
          alt="Green rolling hills and cloud landscape"
          fill
          sizes="100vw"
          className="object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="flex justify-center mb-5">
            <PinnedBadge
              label="Projects"
              icon={<FolderGit2 className="w-3 h-3 text-white" />}
              rotation={-2}
              clipColor="#3b82f6"
            />
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl text-white tracking-tight uppercase leading-[0.95] drop-shadow-sm">
            PROJECTS THAT
            <br />
            SOLVE PROBLEMS
          </h2>
          <p className="mt-4 text-sm sm:text-base md:text-lg text-white/90 font-medium max-w-xl mx-auto drop-shadow-xs">
            Focused implementations across AI runtime security, high-performance browser tools,
            and agent-based simulation architectures.
          </p>
        </div>

        {/* 3 Featured Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6 lg:gap-8 items-start">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {/* Bottom GitHub CTA Banner */}
        <div className="mt-16 text-center">
          <a
            href="https://github.com/Bham0603"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel text-slate-900 text-xs md:text-sm font-bold tracking-tight shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            <span>Explore all repositories on GitHub</span>
            <ArrowUpRight className="w-4 h-4 text-blue-600" />
          </a>
        </div>
      </div>
    </section>
  );
}
