import React from 'react';
import { FilmGrain } from './components/FilmGrain';
import { Vignette } from './components/Vignette';
import { CustomCursor } from './components/CustomCursor';
import { SceneTracker } from './components/SceneTracker';
import { ParticleBackground } from './components/ParticleBackground';
import { Navbar } from './components/Navbar';
import { Scene01Hero } from './sections/Scene01Hero';
import { Scene02About } from './sections/Scene02About';
import { Scene03WhatIBuild } from './sections/Scene03WhatIBuild';
import { Scene04Projects } from './sections/Scene04Projects';
import { Scene05Experience } from './sections/Scene05Experience';
import { Scene06Technology } from './sections/Scene06Technology';
import { Scene07Contact } from './sections/Scene07Contact';
import { Footer } from './sections/Footer';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#040507] text-slate-100 selection:bg-cyan-500/25 selection:text-cyan-200">
      {/* 1. Desktop Custom Magnetic Cursor */}
      <CustomCursor />

      {/* 2. Cinematic Film Grain Layer */}
      <FilmGrain />

      {/* 3. Viewport Vignette Mask */}
      <Vignette />

      {/* 4. Ambient Atmospheric Particles */}
      <ParticleBackground />

      {/* 5. Subtle Architectural Blueprint Grid */}
      <div className="fixed inset-0 tech-grid pointer-events-none z-[2] opacity-40 select-none" />

      {/* 6. Fixed Cinematic Scene Tracker (01 - 07) */}
      <SceneTracker />

      {/* 7. Main UI Shell */}
      <div className="relative z-10 flex flex-col">
        {/* Minimal Navigation */}
        <Navbar />

        {/* Cinematic Film Sequence: 7 Scenes */}
        <main>
          {/* SCENE 01 — INTRO */}
          <Scene01Hero />

          {/* SCENE 02 — WHO I AM */}
          <Scene02About />

          {/* SCENE 03 — WHAT I BUILD */}
          <Scene03WhatIBuild />

          {/* SCENE 04 — SELECTED WORK */}
          <Scene04Projects />

          {/* SCENE 05 — EXPERIENCE / CAPABILITIES */}
          <Scene05Experience />

          {/* SCENE 06 — TECHNOLOGY */}
          <Scene06Technology />

          {/* SCENE 07 — CONTACT / FINAL FRAME */}
          <Scene07Contact />
        </main>

        {/* Production Film Credit Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default App;
