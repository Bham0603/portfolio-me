import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import { PinnedBadge } from '@/components/ui/PinnedBadge';
import { Pushpin, GithubIcon } from '@/components/ui/Doodles';
import { ArrowLeft, ExternalLink, Layers, CheckCircle2, Cpu, Globe } from 'lucide-react';
import type { Metadata } from 'next';

export const instant = false;

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return {};

  return {
    title: `${project.title} — Case Study | Shubham Singh`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-grid-paper py-12 md:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/#project"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-xs border border-slate-200/80 text-xs md:text-sm font-bold text-slate-800 hover:bg-slate-900 hover:text-white transition-all group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        {/* Project Header Container */}
        <div className="relative bg-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-xl border border-slate-100 folded-corner-lime mb-12">
          {/* Pushpin at top */}
          <div className="absolute -top-3.5 left-12 pointer-events-none z-20">
            <Pushpin className="w-6 h-6" color={project.pinColor} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <PinnedBadge
              label={project.category}
              icon={<Cpu className="w-3 h-3 text-white" />}
              rotation={-1}
              clipColor={project.pinColor}
            />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
              Year {project.year}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-slate-900 tracking-tight leading-[1.05] uppercase">
            {project.title}
          </h1>

          <p className="mt-3 text-lg sm:text-xl text-slate-700 font-medium max-w-3xl leading-relaxed">
            {project.tagline}
          </p>

          {/* GitHub CTA Links */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs md:text-sm font-bold tracking-tight shadow-md hover:bg-blue-600 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>View Repository on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5 ml-0.5 opacity-70" />
            </a>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 text-white text-xs md:text-sm font-bold tracking-tight shadow-md hover:bg-blue-700 transition-all hover:shadow-lg group"
              >
                <Globe className="w-4 h-4" />
                <span>Visit Website</span>
                <ExternalLink className="w-3.5 h-3.5 ml-0.5 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            )}
          </div>
        </div>

        {/* Hero Visual Card / Interface Screenshot */}
        <div className="relative bg-white rounded-3xl p-4 sm:p-6 shadow-xl border border-slate-100 mb-12">
          {/* Whimsical browser dots */}
          <div className="flex items-center gap-1.5 pb-4 px-2">
            <div className="w-3 h-3 rounded-full bg-rose-400" />
            <div className="w-3 h-3 rounded-xs bg-amber-400" />
            <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[9px] border-b-emerald-400" />
            <span className="text-xs font-mono text-slate-400 ml-3">
              {project.slug} / architecture-overview
            </span>
          </div>

          <div className="relative w-full aspect-16/9 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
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
                sizes="(max-width: 1200px) 100vw, 1024px"
                className="object-cover"
              />
            )}
          </div>
        </div>

        {/* Problem & Approach (Two-Column Bento) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Problem Card */}
          <div className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-100">
            <div className="font-display font-extrabold text-xs uppercase tracking-wider text-rose-600 mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              The Problem &amp; Security Risk
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 tracking-tight mb-3">
              Why this system needed to exist
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {project.problem}
            </p>
          </div>

          {/* Approach Card */}
          <div className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-100">
            <div className="font-display font-extrabold text-xs uppercase tracking-wider text-emerald-600 mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              The Architectural Solution
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 tracking-tight mb-3">
              How the solution was designed
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {project.approach}
            </p>
          </div>
        </div>

        {/* Key Implemented Features */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-md border border-slate-100 mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Layers className="w-5 h-5 text-blue-600" />
            <h2 className="font-display font-bold text-2xl text-slate-900 tracking-tight">
              Implemented Features &amp; Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.features.map((feature, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* System Architecture Breakdown */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-md border border-slate-100 mb-12">
          <h2 className="font-display font-bold text-2xl text-slate-900 tracking-tight mb-6">
            Component Architecture
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.architecture.map((arch, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200/80 shadow-xs"
              >
                <div className="flex items-center gap-2 font-display font-bold text-base text-slate-900 mb-1.5">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-mono">
                    0{i + 1}
                  </span>
                  <span>{arch.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {arch.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Matrix */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-md border border-slate-100 mb-16">
          <h2 className="font-display font-bold text-2xl text-slate-900 tracking-tight mb-6">
            Technologies &amp; Protocols
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {project.techStack.map((stack) => (
              <div key={stack.category} className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  {stack.category}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {stack.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 text-xs font-semibold"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Other Projects Navigation */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/#project"
            className="text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-800 transition-colors"
          >
            ← View All Projects
          </Link>

          <div className="flex items-center gap-3">
            {projects
              .filter((p) => p.slug !== project.slug)
              .map((other) => (
                <Link
                  key={other.slug}
                  href={`/projects/${other.slug}`}
                  className="px-3.5 py-1.5 rounded-full bg-white shadow-xs border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-900 hover:text-white transition-all"
                >
                  {other.title} →
                </Link>
              ))}
          </div>
        </div>
      </div>
    </main>
  );
}
