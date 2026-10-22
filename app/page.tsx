import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { PrinciplesSection } from '@/components/sections/PrinciplesSection';
import { ResumeSection } from '@/components/sections/ResumeSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { FooterSection } from '@/components/sections/FooterSection';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full flex flex-col">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ServicesSection />
      <PrinciplesSection />
      <ResumeSection />
      <FaqSection />
      <FooterSection />
    </main>
  );
}
