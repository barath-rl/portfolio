import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUpRight, Copy, Check, MapPin, Send } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { ContactForm } from '../components/ContactForm';
import { personalInfo } from '../data/portfolioData';

// Sharp clean icons for GitHub & LinkedIn
const GithubIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" role="presentation" />
  </svg>
);

export const Scene07Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('barathrl.ai@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full py-28 sm:py-36 px-6 sm:px-12 md:px-16 flex flex-col justify-between border-t border-white/[0.06] select-none"
    >
      <div id="scene-07" className="sr-only">
        Scene 07 Final Frame
      </div>

      <div className="max-w-7xl mx-auto w-full my-auto space-y-16">
        {/* Scene Identification */}
        <div className="flex items-center gap-3 font-mono text-xs text-cyan-400 tracking-widest uppercase">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span>SCENE 07 // FINAL FRAME & DIRECT COMM</span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-500">07 / 07</span>
        </div>

        {/* Huge Film Title Final Typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-1"
        >
          <div className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-[-0.03em] text-white leading-[0.95] uppercase">
            LET'S BUILD
          </div>
          <div className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-[-0.03em] text-slate-500 leading-[0.95] uppercase">
            SOMETHING
          </div>
          <div className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-[-0.03em] text-cyan-400 leading-[0.95] uppercase">
            INTELLIGENT.
          </div>
        </motion.div>

        {/* Narrative & Direct Communication Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-slate-300 font-sans text-lg sm:text-xl font-light leading-relaxed">
              Available for AI engineering initiatives, autonomous agent systems design, and production LLM integrations.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <MagneticButton href={personalInfo.links.email}>
                <div className="px-7 py-4 rounded-xl bg-white text-black font-display font-bold text-sm sm:text-base hover:bg-cyan-300 transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.2)] flex items-center gap-2 cursor-pointer">
                  <Send className="w-4 h-4 text-black" />
                  <span>START CONVERSATION</span>
                </div>
              </MagneticButton>

              <button
                onClick={copyEmail}
                className="px-4 py-4 rounded-xl border border-white/10 hover:border-cyan-400/50 bg-[#07090e] text-slate-300 hover:text-white transition-all font-mono text-xs flex items-center gap-2 cursor-pointer"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-400" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Direct Channels Directory */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Email Channel */}
            <a
              href={personalInfo.links.email}
              className="p-5 rounded-xl border border-white/[0.08] bg-[#06080d] hover:border-cyan-500/40 hover:bg-[#0a0f18] transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-4">
                <Mail className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
              </div>
              <div>
                <span className="font-mono text-[10px] text-slate-500 uppercase block mb-1">
                  EMAIL
                </span>
                <span className="font-mono text-xs text-slate-300 group-hover:text-white truncate block">
                  barathrl.ai
                </span>
              </div>
            </a>

            {/* LinkedIn Channel */}
            <a
              href={personalInfo.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-xl border border-white/[0.08] bg-[#06080d] hover:border-cyan-500/40 hover:bg-[#0a0f18] transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-4">
                <LinkedinIcon className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
              </div>
              <div>
                <span className="font-mono text-[10px] text-slate-500 uppercase block mb-1">
                  LINKEDIN
                </span>
                <span className="font-mono text-xs text-slate-300 group-hover:text-white truncate block">
                  barath-rl
                </span>
              </div>
            </a>

            {/* GitHub Channel */}
            <a
              href={personalInfo.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-xl border border-white/[0.08] bg-[#06080d] hover:border-cyan-500/40 hover:bg-[#0a0f18] transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-4">
                <GithubIcon className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
              </div>
              <div>
                <span className="font-mono text-[10px] text-slate-500 uppercase block mb-1">
                  GITHUB
                </span>
                <span className="font-mono text-xs text-slate-300 group-hover:text-white truncate block">
                  barath-rl
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* Interactive Validated Contact Form */}
        <div className="pt-8 border-t border-white/[0.08]">
          <ContactForm />
        </div>
      </div>

      {/* Atmospheric End Frame Metadata */}
      <div className="max-w-7xl mx-auto w-full pt-16 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-cyan-400" />
          <span>LOCATION: {personalInfo.location.toUpperCase()}</span>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          <span>STATUS: ONLINE</span>
          <span>•</span>
          <span>ALL REPOSITORIES VERIFIED</span>
        </div>
      </div>
    </section>
  );
};
