'use client';

import React, { useState } from 'react';
import { PinnedBadge } from '@/components/ui/PinnedBadge';
import { Pushpin, Paperclip, DoodleLimeBowls, DoodleCloud, DoodlePenNib, DoodleScribble } from '@/components/ui/Doodles';
import { portfolioData } from '@/data/portfolio';
import {
  FileText,
  Download,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Trophy,
  CheckCircle2,
  Code,
  Layers,
  Server,
  Cloud,
  Cpu,
  Database,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';

export function ResumeSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'experience' | 'education' | 'skills'>('all');
  const personal = portfolioData.personal;

  return (
    <section id="resume" className="relative w-full py-24 md:py-32 bg-grid-paper overflow-hidden select-none">
      {/* Decorative Doodles */}
      <div className="absolute top-10 left-6 md:left-14 opacity-70 pointer-events-none">
        <DoodleLimeBowls className="w-20 h-20 md:w-28 md:h-28" />
      </div>
      <div className="absolute top-20 right-8 md:right-24 opacity-60 pointer-events-none">
        <DoodlePenNib className="w-8 h-12 md:w-10 md:h-14" />
      </div>
      <div className="absolute bottom-12 left-10 md:left-24 opacity-75 pointer-events-none">
        <DoodleScribble className="w-24 h-8" />
      </div>
      <div className="absolute bottom-20 right-12 md:right-32 opacity-70 pointer-events-none">
        <DoodleCloud className="w-16 h-10 md:w-20 md:h-14" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Section Pinned Badge */}
        <div className="flex justify-center mb-6">
          <PinnedBadge
            label="Resume & Experience"
            icon={<Briefcase className="w-3 h-3 text-white" />}
            rotation={2}
            clipColor="#f59e0b"
          />
        </div>

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-slate-900 tracking-tight uppercase leading-[1.05]">
            EXPERIENCE &
            <br />
            TECHNICAL BACKGROUND
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-700 font-medium max-w-2xl mx-auto leading-relaxed">
            Verified industry experience, undergraduate computer science education, and production-tested technical proficiencies directly from my official résumé.
          </p>

          {/* Quick Contact & Download Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/resume.pdf"
              download="Shubham_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 text-white text-xs sm:text-sm font-bold tracking-wider uppercase shadow-xl hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all"
            >
              <Download className="w-4 h-4 text-[#84cc16]" />
              DOWNLOAD OFFICIAL RÉSUMÉ (PDF)
              <span className="ml-1 text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-mono text-white/90">
                167 KB
              </span>
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-slate-900 text-xs sm:text-sm font-bold tracking-wider uppercase shadow-md border border-slate-200/80 hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all"
            >
              <FileText className="w-4 h-4 text-blue-600" />
              VIEW IN BROWSER
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>

          {/* Meta details badge bar */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600">
            <span className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-full border border-slate-200 shadow-2xs">
              <Mail className="w-3.5 h-3.5 text-rose-500" />
              {personal.email}
            </span>
            <span className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-full border border-slate-200 shadow-2xs">
              <Phone className="w-3.5 h-3.5 text-emerald-500" />
              {personal.phone}
            </span>
            <span className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-full border border-slate-200 shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              {personal.location}
            </span>
          </div>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {(
            [
              { key: 'all', label: 'All Highlights' },
              { key: 'experience', label: 'Work Experience' },
              { key: 'education', label: 'Education & Leadership' },
              { key: 'skills', label: 'Technical Skills' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveCategory(tab.key)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                activeCategory === tab.key
                  ? 'bg-slate-900 text-white shadow-md scale-105'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Corkboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column Left (Experience & Education) */}
          {(activeCategory === 'all' || activeCategory === 'experience' || activeCategory === 'education') && (
            <div className={`${activeCategory === 'all' ? 'lg:col-span-7' : 'lg:col-span-12'} flex flex-col gap-8`}>
              {/* Work Experience Card */}
              {(activeCategory === 'all' || activeCategory === 'experience') && (
                <div className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 folded-corner-lime transform -rotate-0.5 hover:rotate-0 transition-transform">
                  <div className="absolute -top-4 left-10 pointer-events-none z-20">
                    <Pushpin className="w-6 h-6" color="#ef4444" />
                  </div>
                  <div className="absolute -top-3 right-10 pointer-events-none z-20">
                    <Paperclip className="w-7 h-10" color="#3b82f6" />
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-xl text-slate-900 tracking-tight">
                        Work Experience
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">Production platforms and industry software engineering</p>
                    </div>
                  </div>

                  {personal.experience.map((job) => (
                    <div key={job.company} className="mt-4 pt-4 border-t border-slate-100">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                        <div>
                          <span className="font-display font-extrabold text-lg text-slate-900">
                            {job.company}
                          </span>
                          <span className="mx-2 text-slate-300">•</span>
                          <span className="font-bold text-sm text-lime-700 bg-lime-100/70 px-2.5 py-0.5 rounded-md">
                            {job.role}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                          {job.period} | {job.location}
                        </div>
                      </div>

                      <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-slate-700">
                        {job.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Education & Extracurricular Card */}
              {(activeCategory === 'all' || activeCategory === 'education') && (
                <div className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 folded-corner-orange transform rotate-0.5 hover:rotate-0 transition-transform">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 pointer-events-none z-20">
                    <Pushpin className="w-6 h-6" color="#f59e0b" />
                  </div>

                  {/* Education */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-xl text-slate-900 tracking-tight">
                        Education
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">Undergraduate academic foundation</p>
                    </div>
                  </div>

                  <div className="mt-3 p-4 rounded-2xl bg-amber-50/50 border border-amber-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="font-display font-extrabold text-base text-slate-900">
                        {personal.education.institution}
                      </h4>
                      <p className="text-xs font-bold text-amber-800 mt-0.5">
                        {personal.education.degree}
                      </p>
                    </div>
                    <div className="text-xs font-bold text-slate-500 text-left sm:text-right">
                      <span>{personal.education.period}</span>
                      <br />
                      <span className="text-[11px] text-slate-400">{personal.education.location}</span>
                    </div>
                  </div>

                  {/* Leadership / Extracurricular */}
                  <div className="mt-8 pt-6 border-t border-slate-100">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center font-bold">
                        <Trophy className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-display font-extrabold text-lg text-slate-900 tracking-tight">
                          Leadership & Extracurricular
                        </h4>
                        <p className="text-xs text-slate-500 font-medium">Tournament administration & event direction</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {personal.leadership.map((item) => (
                        <div key={item.title} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/60">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                            <span className="font-display font-bold text-sm text-slate-900">
                              {item.title}
                              <span className="mx-2 text-slate-300">•</span>
                              <span className="text-purple-700 font-bold">{item.role}</span>
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500">
                              {item.period} | {item.location}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed mt-1">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Column Right (Categorized Skills Matrix) */}
          {(activeCategory === 'all' || activeCategory === 'skills') && (
            <div className={`${activeCategory === 'all' ? 'lg:col-span-5' : 'lg:col-span-12'} flex flex-col gap-6`}>
              <div className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 folded-corner-lime transform -rotate-0.5 hover:rotate-0 transition-transform">
                <div className="absolute -top-4 right-10 pointer-events-none z-20">
                  <Pushpin className="w-6 h-6" color="#10b981" />
                </div>
                <div className="absolute -top-3 left-10 pointer-events-none z-20">
                  <Paperclip className="w-7 h-10" color="#ec4899" />
                </div>

                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
                    <Code className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-xl text-slate-900 tracking-tight">
                      Technical Skills Matrix
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">Categorized proficiencies from résumé</p>
                  </div>
                </div>

                {/* Skill Groups */}
                <div className="space-y-4">
                  {/* Languages */}
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                      <Code className="w-3.5 h-3.5 text-blue-500" />
                      Languages
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {personal.skillsMatrix.languages.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 font-medium text-xs border border-blue-200/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Frontend & UI */}
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                      <Layers className="w-3.5 h-3.5 text-lime-600" />
                      Frontend & UI
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {personal.skillsMatrix.frontend.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg bg-lime-50 text-lime-800 font-medium text-xs border border-lime-200/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Backend & APIs */}
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                      <Server className="w-3.5 h-3.5 text-purple-600" />
                      Backend & APIs
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {personal.skillsMatrix.backend.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-800 font-medium text-xs border border-purple-200/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* AI & Data Systems */}
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                      <Cpu className="w-3.5 h-3.5 text-pink-600" />
                      AI & Data Systems
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {personal.skillsMatrix.aiData.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg bg-pink-50 text-pink-800 font-medium text-xs border border-pink-200/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Cloud, DevOps & Databases */}
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                      <Cloud className="w-3.5 h-3.5 text-cyan-600" />
                      Cloud & DevOps
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[...personal.skillsMatrix.cloud, ...personal.skillsMatrix.devops].map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg bg-cyan-50 text-cyan-800 font-medium text-xs border border-cyan-200/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Databases & Auth */}
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                      <Database className="w-3.5 h-3.5 text-amber-600" />
                      Databases & Auth
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {personal.skillsMatrix.databases.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 font-medium text-xs border border-amber-200/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Direct Action Box */}
                <div className="mt-6 p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#84cc16]">
                      Ready for hire
                    </div>
                    <div className="text-xs text-white/80 mt-0.5">
                      Full-time, contract, or projects
                    </div>
                  </div>
                  <a
                    href="/resume.pdf"
                    download="Shubham_Resume.pdf"
                    className="px-3.5 py-2 rounded-xl bg-[#84cc16] text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-1 hover:bg-[#a3e635] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    PDF
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
