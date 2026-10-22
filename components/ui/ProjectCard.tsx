'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/data/projects';
import { Paperclip, GithubIcon } from '@/components/ui/Doodles';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div
      className="group relative bg-white rounded-2xl p-3 sm:p-4 shadow-xl border border-white/60 transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:rotate-0 flex flex-col justify-between"
      style={{
        transform: `rotate(${project.rotation}deg)`,
      }}
    >
      {/* Paperclip clipping the top of the card */}
      <div className="absolute -top-3.5 left-10 pointer-events-none z-20 drop-shadow-sm">
        <Paperclip className="w-5 h-8" color={project.pinColor} />
      </div>

      {/* Browser Window Header with whimsical dots */}
      <div className="flex items-center justify-between pb-2.5 px-1 pt-1">
        <div className="flex items-center gap-1.5">
          {/* Whimsical window shapes: circle, square, triangle */}
          <div className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
          <div className="w-2.5 h-2.5 rounded-xs bg-amber-400/90" />
          <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[8px] border-b-emerald-400/90" />
        </div>

        {/* Category Pill */}
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
          {project.category}
        </span>
      </div>

      {/* Main Image Frame */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative block w-full aspect-16/10 rounded-xl overflow-hidden bg-slate-100 border border-slate-200/60 focus:outline-hidden"
      >
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        {/* Hover overlay hint */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="px-3 py-1.5 rounded-full bg-white text-slate-900 text-xs font-bold tracking-tight shadow-md flex items-center gap-1">
            Explore Case Study <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </Link>

      {/* Card Metadata Footer */}
      <div className="pt-4 pb-1 px-1 flex items-end justify-between gap-3">
        <div>
          <Link
            href={`/projects/${project.slug}`}
            className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight hover:text-blue-600 transition-colors block"
          >
            {project.title}
          </Link>
          <p className="text-xs text-slate-500 font-medium line-clamp-1 mt-0.5">
            {project.tagline}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-900 hover:text-white transition-colors"
            title="View GitHub Repository"
            aria-label={`${project.title} GitHub repository`}
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <Link
            href={`/projects/${project.slug}`}
            className="p-1.5 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
            title="Read Project Case Study"
            aria-label={`${project.title} case study`}
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
