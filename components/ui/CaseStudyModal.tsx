'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/data/projects';
import { GithubIcon } from '@/components/ui/Doodles';
import {
  X,
  Search,
  RotateCw,
  ExternalLink,
  CheckCircle2,
  Cpu,
  Layers,
  ArrowRight,
  Globe,
} from 'lucide-react';

interface CaseStudyModalProps {
  project: Project;
  onClose: () => void;
  onSelectProject?: (project: Project) => void;
}

/**
 * Floating macOS/browser-styled Case Study preview window.
 * Matches the reference modal shown in the video:
 * - Traffic light header (red close, amber, green)
 * - Address search pill 'Portfolio / Case Study'
 * - Hero preview image, metadata matrix, problem/solution, and features
 * - Smooth desktop left-docked placement allowing simultaneous interaction with the project stack
 */
export function CaseStudyModal({
  project,
  onClose,
}: CaseStudyModalProps) {
  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Lock body scroll while modal is active
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <>
      {/* Dimmed backdrop - clicking closes the modal */}
      <div
        className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Floating Browser Window Modal */}
      <div
        className="fixed left-3 sm:left-6 md:left-10 lg:left-14 top-4 bottom-4 sm:top-8 sm:bottom-8 w-[calc(100vw-24px)] sm:w-[560px] md:w-[620px] max-w-[92vw] z-50 flex flex-col rounded-[24px] sm:rounded-[28px] bg-white shadow-2xl border border-slate-200/90 overflow-hidden animate-in fade-in zoom-in-95 duration-250"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} Case Study`}
      >
        {/* macOS Browser Header Bar */}
        <div className="flex h-12 shrink-0 items-center justify-between border-b border-slate-200/80 bg-slate-100/90 px-4 select-none">
          {/* Traffic light window controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="group relative flex h-3 w-3 items-center justify-center rounded-full bg-[#ff5f56] transition-transform hover:scale-110 active:scale-95"
              aria-label="Close window"
              title="Close"
            >
              <X className="h-2 w-2 text-[#4a0000] opacity-0 transition-opacity group-hover:opacity-100" />
            </button>
            <div className="h-3 w-3 rounded-xs bg-[#ffbd2e]" title="Minimize" />
            <div
              className="h-0 w-0 border-l-[6px] border-r-[6px] border-b-[9px] border-l-transparent border-r-transparent border-b-[#27c93f]"
              title="Expand"
            />
          </div>

          {/* Search / Address Pill */}
          <div className="flex max-w-[260px] sm:max-w-[300px] flex-1 items-center justify-between rounded-lg border border-slate-200/80 bg-white/95 px-2.5 py-1 font-mono text-[11px] text-slate-500 shadow-2xs">
            <div className="flex items-center gap-1.5 truncate">
              <Search className="h-3 w-3 shrink-0 text-slate-400" />
              <span className="truncate">Portfolio / Case Study</span>
            </div>
            <RotateCw className="h-3 w-3 shrink-0 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer" />
          </div>

          {/* App / Standalone Link Icon */}
          <Link
            href={`/projects/${project.slug}`}
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white transition-colors hover:bg-blue-600 shadow-2xs"
            title="Open Full Page View"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Scrollable Modal Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
          {/* Hero Visual Card */}
          <div className="relative aspect-16/9 w-full overflow-hidden rounded-[20px] border border-slate-200 bg-slate-950 shadow-sm">
            {project.videoUrl ? (
              <video
                key={project.slug}
                src={project.videoUrl}
                poster={project.coverImage}
                autoPlay
                muted
                loop
                playsInline

                className="w-full h-full object-cover"
              />
            ) : (
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 640px) 100vw, 620px"
                className="object-cover"
              />
            )}
          </div>

          {/* Title Row & Live Preview Link */}
          <div>
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-slate-900 leading-none">
                {project.title}
              </h2>

              <a
                href={project.demoUrl || project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline pt-1"
              >
                <span>Preview Link</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
              {project.overview || project.tagline}
            </p>
          </div>

          {/* 2x2 Metadata Grid (matching reference video) */}
          <div className="grid grid-cols-2 gap-y-4 gap-x-6 border-t border-slate-100 pt-5 text-sm">
            <div>
              <div className="text-xs font-medium text-slate-400">Client :</div>
              <div className="mt-0.5 font-semibold text-slate-800">{project.category}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-400">Years :</div>
              <div className="mt-0.5 font-semibold text-slate-800">{project.year}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-400">Project Type :</div>
              <div className="mt-0.5 font-semibold text-slate-800">{project.category}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-400">Tool Used :</div>
              <div className="mt-0.5 font-semibold text-slate-800 truncate">
                {project.techStack?.[0]?.items?.slice(0, 3).join(', ') || 'Next.js, Python'}
              </div>
            </div>
          </div>

          {/* Problem & Solution Bento Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl p-4 bg-rose-50/70 border border-rose-100/80">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-rose-600 mb-1.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                The Problem
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="rounded-2xl p-4 bg-emerald-50/70 border border-emerald-100/80">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 mb-1.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                The Architecture
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {project.approach}
              </p>
            </div>
          </div>

          {/* Implemented Features */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="h-4 w-4 text-blue-600" />
              <h3 className="font-display text-sm font-bold text-slate-900 uppercase tracking-tight">
                Key Capabilities
              </h3>
            </div>
            <div className="space-y-2">
              {project.features.slice(0, 4).map((feature, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <Cpu className="h-4 w-4 text-slate-600" />
              <h3 className="font-display text-xs font-bold text-slate-900 uppercase tracking-wider">
                Technologies
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 border border-slate-200/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-blue-700 transition-colors"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Visit Website</span>
                <ExternalLink className="h-3 w-3 opacity-80" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2 text-xs font-bold text-white shadow-xs hover:bg-blue-600 transition-colors"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>View on GitHub</span>
              <ExternalLink className="h-3 w-3 opacity-70 ml-0.5" />
            </a>

            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50 transition-colors"
            >
              <span>Full Case Study Page</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

