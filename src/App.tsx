import React from 'react';
import { ParticleBackground } from './components/ParticleBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { SkillsSection } from './sections/SkillsSection';
import { TerminalSection } from './sections/TerminalSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './sections/Footer';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#030407] text-slate-100 selection:bg-cyan-500/20 selection:text-cyan-200">
      {/* Background Interactive Ambient Particle Field */}
      <ParticleBackground />

      {/* Futuristic Blueprint Grid Layer */}
      <div className="fixed inset-0 tech-grid pointer-events-none z-0 opacity-20" />

      {/* Main UI */}
      <div className="relative z-10 flex flex-col">
        {/* Navigation */}
        <Navbar />

        {/* Sections */}
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <TerminalSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default App;
