import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { HeroScene3D } from '../components/HeroScene3D';
import { useMousePosition } from '../hooks/useMousePosition';

export const Scene01Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouse = useMousePosition();

  // Scroll parallax effects for hero elements
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const springConfig = { damping: 25, stiffness: 120 };
  const heroImageY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 140]), springConfig);
  const heroImageScale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 0.92]), springConfig);
  const heroTextY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 80]), springConfig);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  // Subtle interactive parallax based on mouse position
  const mouseParallaxX = mouse.normalizedX * 12;
  const mouseParallaxY = -mouse.normalizedY * 12;

  const scrollToExplore = () => {
    const nextSection = document.getElementById('scene-02');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-12 px-6 sm:px-12 md:px-16 overflow-hidden select-none"
    >
      {/* Scene Identifier */}
      <div id="scene-01" className="sr-only">
        Scene 01 Intro
      </div>

      {/* Atmospheric Backlight / Soft Lighting */}
      <div
        className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full ambient-glow-cyan pointer-events-none opacity-60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-indigo-950/20 pointer-events-none opacity-40 blur-3xl"
        aria-hidden="true"
      />

      {/* Hero Content Wrapper */}
      <motion.div
        style={{ opacity: heroOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto flex-1 flex flex-col justify-center my-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Title Sequence & Editorial Statement */}
          <motion.div style={{ y: heroTextY }} className="lg:col-span-7 flex flex-col">
            {/* Step 3: Technical metadata label */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 font-mono text-xs text-cyan-400/90 tracking-widest uppercase mb-6"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
              </span>
              <span>AI ENGINEER // AUTONOMOUS SYSTEMS</span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="text-slate-400 hidden sm:inline">[10.7905° N, 78.7047° E]</span>
            </motion.div>

            {/* Step 4: Main Name Reveal */}
            <div className="overflow-hidden mb-4">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-6xl sm:text-8xl md:text-9xl font-display font-extrabold tracking-[-0.04em] text-white leading-none uppercase"
              >
                BARATH.
              </motion.h1>
            </div>

            {/* Step 5: Large Statement */}
            <div className="overflow-hidden mb-8">
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.0, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl sm:text-4xl md:text-5xl font-display font-medium text-slate-200 tracking-tight leading-[1.15]"
              >
                BUILDING INTELLIGENT
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-slate-100 to-slate-400">
                  DIGITAL SYSTEMS.
                </span>
              </motion.div>
            </div>

            {/* Step 6: Subtitle / Summary */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-slate-400 font-sans text-base sm:text-lg font-light leading-relaxed mb-10"
            >
              {personalInfo.summary}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 font-mono text-xs"
            >
              <a
                href="#work"
                className="group px-6 py-3.5 rounded-lg bg-white text-black font-semibold hover:bg-cyan-300 transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.15)] flex items-center gap-2 cursor-pointer"
              >
                <span>EXPLORE WORK</span>
                <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3.5 rounded-lg border border-white/10 hover:border-cyan-400/50 bg-[#090b10] hover:bg-[#0c1017] text-slate-300 hover:text-white transition-all duration-300 cursor-pointer"
              >
                <span>INITIATE CONTACT</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Large Architectural Composition with Existing Hero Asset */}
          <motion.div
            style={{
              y: heroImageY,
              scale: heroImageScale,
              rotateX: mouseParallaxY * 0.4,
              rotateY: mouseParallaxX * 0.4,
            }}
            className="lg:col-span-5 relative flex items-center justify-center mt-6 lg:mt-0"
          >
            {/* Ambient circular aperture frame */}
            <div className="relative w-[280px] sm:w-[380px] md:w-[440px] aspect-square flex items-center justify-center">
              {/* Outer thin orbital rings */}
              <div className="absolute inset-0 rounded-full border border-white/[0.05] pointer-events-none" />
              <div className="absolute inset-6 rounded-full border border-cyan-500/[0.08] pointer-events-none" />
              <div className="absolute inset-16 rounded-full border border-white/[0.03] pointer-events-none" />

              {/* Architectural Technical Crosshairs */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-6 bg-cyan-400/40 pointer-events-none" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-6 bg-cyan-400/40 pointer-events-none" />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-px w-6 bg-cyan-400/40 pointer-events-none" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 h-px w-6 bg-cyan-400/40 pointer-events-none" />

              {/* The Hero Asset: Interactive 3D Holographic AI Crystal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-full h-full flex items-center justify-center"
              >
                <HeroScene3D mouseParallaxX={mouseParallaxX} mouseParallaxY={mouseParallaxY} />
              </motion.div>

              {/* Floating micro telemetry label */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="absolute -bottom-4 right-4 px-3 py-1.5 rounded border border-white/10 bg-[#080b12]/90 backdrop-blur-md font-mono text-[10px] text-slate-400 flex items-center gap-2 shadow-xl z-20 pointer-events-none"
              >
                <Sparkles className="w-3 h-3 text-cyan-400" />
                <span>FIG 01.1 // 3D NEURAL WAFER (DRAG TO ROTATE)</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Scene Status & Scroll Prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.7 }}
        className="relative z-10 w-full max-w-7xl mx-auto flex items-center justify-between pt-8 border-t border-white/[0.06] text-slate-500 font-mono text-xs"
      >
        <div className="flex items-center gap-3">
          <span className="text-cyan-400 font-bold">01 — INTRO</span>
          <span className="text-slate-700">/</span>
          <span className="hidden sm:inline">FRAME 001 OF 007</span>
        </div>

        <button
          onClick={scrollToExplore}
          className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors cursor-pointer focus:outline-none"
        >
          <span className="tracking-widest uppercase text-[11px]">SCROLL TO EXPLORE</span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-3.5 h-3.5 text-cyan-400" />
          </motion.div>
        </button>

        <div className="hidden sm:flex items-center gap-2 text-slate-600 text-[11px]">
          <span>LOC: TRICHY, IN</span>
        </div>
      </motion.div>
    </section>
  );
};
