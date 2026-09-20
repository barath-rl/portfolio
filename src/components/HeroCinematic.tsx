import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FastForward, Terminal, ArrowDown } from 'lucide-react';

interface TextParticle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface HeroCinematicProps {
  onIntroComplete?: () => void;
}

export const HeroCinematic: React.FC<HeroCinematicProps> = ({ onIntroComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  // Ensure intro plays on initial visit; users can skip anytime via prominent Skip Intro button
  const [stage, setStage] = useState<'intro' | 'complete'>('intro');
  const [currentTextLabel, setCurrentTextLabel] = useState<string>('');
  const stageRef = useRef<'intro' | 'complete'>(stage);

  // Keep stageRef in sync
  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  const handleSkip = useCallback(() => {
    setStage('complete');
    document.body.style.overflow = '';
    if (onIntroComplete) onIntroComplete();
  }, [onIntroComplete]);

  // Lock scroll during intro so user always views the cinematic sequence
  useEffect(() => {
    if (stage === 'intro') {
      window.scrollTo(0, 0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [stage]);

  // Support Space or Escape to skip intro
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (stage === 'intro' && (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter')) {
        handleSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stage, handleSkip]);

  useEffect(() => {
    if (stage === 'complete') {
      if (onIntroComplete) onIntroComplete();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Generate points for target text
    const sampleTextCoordinates = (text: string, fontSize: number, yOffsetRatio: number = 0.5): { x: number; y: number }[] => {
      const offCanvas = document.createElement('canvas');
      offCanvas.width = width;
      offCanvas.height = height;
      const offCtx = offCanvas.getContext('2d');
      if (!offCtx) return [];

      offCtx.fillStyle = '#ffffff';
      offCtx.font = `700 ${fontSize}px "Space Grotesk", sans-serif`;
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      offCtx.fillText(text, width / 2, height * yOffsetRatio);

      const imgData = offCtx.getImageData(0, 0, width, height).data;
      const points: { x: number; y: number }[] = [];

      // Step density based on screen size
      const step = width < 768 ? 6 : 5;

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const index = (y * width + x) * 4;
          // If pixel alpha is high
          if (imgData[index + 3] > 140) {
            points.push({ x, y });
          }
        }
      }
      return points;
    };

    const isMobile = width < 768;
    const barathFontSize = isMobile ? Math.min(width * 0.16, 70) : Math.min(width * 0.12, 130);
    const aiEngFontSize = isMobile ? Math.min(width * 0.1, 40) : Math.min(width * 0.07, 75);

    const barathPoints = sampleTextCoordinates('BARATH', barathFontSize, 0.48);
    const aiEngPoints = sampleTextCoordinates('AI ENGINEER', aiEngFontSize, 0.48);

    const totalCount = Math.max(barathPoints.length, aiEngPoints.length, 300);
    const particles: TextParticle[] = [];

    // Initialize particles floating randomly in dark screen
    for (let i = 0; i < totalCount; i++) {
      const startX = Math.random() * width;
      const startY = Math.random() * height;
      particles.push({
        x: startX,
        y: startY,
        originX: startX,
        originY: startY,
        targetX: startX,
        targetY: startY,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        size: Math.random() * 1.6 + 1.0,
        alpha: 0,
        color: Math.random() > 0.85 ? '#06b6d4' : '#f8fafc',
      });
    }

    let animationFrameId: number;
    const startTime = performance.now();

    // Timeline phases (in seconds):
    // 0.0 - 0.5s: particles fade in randomly (dark screen slowly appears)
    // 0.5 - 2.4s: particles converge to form "BARATH"
    // 2.4 - 3.4s: "BARATH" held steady with subtle shimmer
    // 3.4 - 4.5s: letters break apart into tiny particles, scattering naturally
    // 4.5 - 6.2s: particles regroup and "AI ENGINEER" appears
    // 6.2 - 7.0s: hold AI ENGINEER, then transition to complete

    const loop = (currentTime: number) => {
      if (stageRef.current === 'complete') {
        return;
      }

      const elapsed = (currentTime - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      if (elapsed < 0.5) {
        // Phase 1: dark screen, small particles slowly appear
        setCurrentTextLabel('');
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.alpha = Math.min(1, elapsed / 0.5) * 0.4;
          p.x += p.vx * 0.5;
          p.y += p.vy * 0.5;
        }
      } else if (elapsed >= 0.5 && elapsed < 2.4) {
        // Phase 2: particles form the word BARATH
        setCurrentTextLabel('BARATH');
        const progress = (elapsed - 0.5) / 1.9;
        const ease = Math.min(1, Math.sin((progress * Math.PI) / 2));

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const target = barathPoints[i % barathPoints.length] || { x: p.originX, y: p.originY };
          p.targetX = target.x;
          p.targetY = target.y;

          // Lerp toward target
          p.x += (p.targetX - p.x) * (0.04 + ease * 0.08);
          p.y += (p.targetY - p.y) * (0.04 + ease * 0.08);
          p.alpha = 0.4 + ease * 0.55;
        }
      } else if (elapsed >= 2.4 && elapsed < 3.4) {
        // Phase 3: BARATH remains visible briefly with subtle breathing shimmer
        setCurrentTextLabel('BARATH');
        const shimmer = Math.sin((elapsed - 2.4) * 4) * 0.15;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const target = barathPoints[i % barathPoints.length] || { x: p.x, y: p.y };
          // micro drift
          p.x += (target.x - p.x) * 0.1 + (Math.random() - 0.5) * 0.3;
          p.y += (target.y - p.y) * 0.1 + (Math.random() - 0.5) * 0.3;
          p.alpha = 0.85 + shimmer;
        }
      } else if (elapsed >= 3.4 && elapsed < 4.5) {
        // Phase 4: Letters break apart into tiny particles, scattering naturally
        setCurrentTextLabel('');
        const scatterProg = (elapsed - 3.4) / 1.1;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          // Scatter outward from center
          const dx = p.x - width / 2;
          const dy = p.y - height / 2;
          const angle = Math.atan2(dy, dx) + (i % 7) * 0.2;
          const force = (1 + Math.sin(i * 13)) * 4.5 * (1 - scatterProg * 0.4);

          p.vx = Math.cos(angle) * force;
          p.vy = Math.sin(angle) * force;
          p.x += p.vx;
          p.y += p.vy;
          p.alpha = Math.max(0.2, 0.9 - scatterProg * 0.4);
        }
      } else if (elapsed >= 4.5 && elapsed < 6.2) {
        // Phase 5: Particles regroup, AI ENGINEER appears
        setCurrentTextLabel('AI ENGINEER');
        const regroupProg = (elapsed - 4.5) / 1.7;
        const ease = Math.min(1, Math.sin((regroupProg * Math.PI) / 2));

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const target = aiEngPoints[i % aiEngPoints.length] || { x: p.originX, y: p.originY };
          p.targetX = target.x;
          p.targetY = target.y;

          p.x += (p.targetX - p.x) * (0.04 + ease * 0.09);
          p.y += (p.targetY - p.y) * (0.04 + ease * 0.09);
          p.alpha = 0.3 + ease * 0.65;
        }
      } else if (elapsed >= 6.2 && elapsed < 7.2) {
        // Phase 6: Hold AI ENGINEER briefly before revealing full interface
        setCurrentTextLabel('AI ENGINEER');
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const target = aiEngPoints[i % aiEngPoints.length] || { x: p.x, y: p.y };
          p.x += (target.x - p.x) * 0.1;
          p.y += (target.y - p.y) * 0.1;
          p.alpha = 0.85;
        }
      } else {
        // Intro complete!
        handleSkip();
        return;
      }

      // Draw active particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1.0;

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [stage, handleSkip, onIntroComplete]);

  return (
    <div ref={containerRef} className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Canvas for cinematic particle morphing */}
      {stage === 'intro' && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-20 pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Intro controls overlay */}
      <AnimatePresence>
        {stage === 'intro' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-30 flex flex-col justify-between p-6 md:p-12 pointer-events-none"
          >
            {/* Top Bar with System Status */}
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-400/80 tracking-widest uppercase">
                <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>SYS_INIT // NEURAL_PARTICLE_STREAM</span>
              </div>

              {/* Skip Intro button */}
              <button
                onClick={handleSkip}
                className="pointer-events-auto flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-md text-xs font-mono text-slate-300 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-950/20 transition-all duration-200 shadow-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500"
                aria-label="Skip cinematic introduction"
              >
                <span>SKIP INTRO</span>
                <FastForward className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>

            {/* Bottom status readout */}
            <div className="flex items-center justify-between text-slate-400 font-mono text-xs tracking-wider">
              <span className="hidden sm:inline">COORDINATE_GRID: [10.7905° N, 78.7047° E]</span>
              <span className="text-cyan-400/80">
                {currentTextLabel ? `FORMING: ${currentTextLabel}` : 'COLLIMATING PARTICLES...'}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Post-Intro Hero Content (Visible after intro completes or skip is triggered) */}
      {stage === 'complete' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-6xl px-6 py-20 flex flex-col items-center text-center my-auto"
        >
          {/* Status badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/20 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
              AI Engineer • Trichy, Tamil Nadu
            </span>
          </div>

          {/* Large Hero Typography */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-tight text-white leading-none mb-4 select-none">
            BARATH
          </h1>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-mono font-medium tracking-tight text-slate-300 mb-8">
            <span className="text-cyan-400">&lt;</span> AI ENGINEER <span className="text-cyan-400">/&gt;</span>
          </h2>

          {/* Subtitle / Professional Summary */}
          <p className="max-w-2xl text-base sm:text-lg md:text-xl text-slate-400 leading-relaxed font-sans mb-12">
            Building intelligent systems, autonomous agent workflows, and production RAG pipelines.
            Transforming complex multi-modal inputs into deterministic intelligence.
          </p>

          {/* Interactive CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-mono text-sm">
            <a
              href="#work"
              className="px-7 py-3.5 rounded-lg bg-white text-black font-semibold hover:bg-cyan-300 transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] cursor-pointer"
            >
              EXPLORE PIPELINES
            </a>
            <a
              href="#contact"
              className="px-7 py-3.5 rounded-lg border border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-slate-200 hover:text-white hover:border-cyan-500/50 transition-all duration-300 backdrop-blur-md cursor-pointer"
            >
              GET IN TOUCH
            </a>
            <button
              onClick={() => setStage('intro')}
              className="px-4 py-3.5 rounded-lg border border-transparent text-slate-400 hover:text-cyan-300 font-mono text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Replay intro particle sequence"
            >
              <Terminal className="w-4 h-4" />
              <span>REPLAY INTRO</span>
            </button>
          </div>

          {/* Scroll Down Indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="mt-16 sm:mt-24 flex flex-col items-center gap-2 text-slate-500 text-xs font-mono"
          >
            <span>SCROLL TO INITIALIZE</span>
            <ArrowDown className="w-4 h-4 text-cyan-400" />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};
