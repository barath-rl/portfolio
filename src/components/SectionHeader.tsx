import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  sceneNumber: string; // e.g. "02"
  totalScenes?: string; // defaults to "07"
  sceneTag: string; // e.g. "IDENTITY", "SELECTED WORK"
  title: string;
  subtitle?: string;
  meta?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  sceneNumber,
  totalScenes = '07',
  sceneTag,
  title,
  subtitle,
  meta,
  className = '',
}) => {
  return (
    <div className={`mb-16 sm:mb-24 ${className}`}>
      {/* Top Metadata Row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4 mb-8"
      >
        <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-cyan-400">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span>
            SCENE {sceneNumber} // {sceneTag}
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-400">
            {sceneNumber} / {totalScenes}
          </span>
        </div>

        {meta && (
          <div className="font-mono text-[11px] text-slate-500 tracking-wider uppercase hidden sm:block">
            {meta}
          </div>
        )}
      </motion.div>

      {/* Main Title */}
      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-white uppercase leading-[0.95] max-w-5xl"
      >
        {title}
      </motion.h2>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-8 max-w-2xl text-slate-400 font-sans text-base sm:text-lg lg:text-xl font-light leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
