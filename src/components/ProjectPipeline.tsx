import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { ProjectPipelineStep } from '../types';

interface ProjectPipelineProps {
  steps: ProjectPipelineStep[];
  isHovered: boolean;
  accentColor?: string;
}

export const ProjectPipeline: React.FC<ProjectPipelineProps> = ({
  steps,
  isHovered,
}) => {
  return (
    <div className="project-pipeline-container w-full py-4 overflow-x-auto no-scrollbar">
      <div className="project-pipeline-row flex items-center min-w-max gap-2 sm:gap-3">
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;
          return (
            <React.Fragment key={step.id}>
              {/* Pipeline Node */}
              <motion.div
                animate={{
                  scale: isHovered ? [1, 1.03, 1] : 1,
                  borderColor: isHovered
                    ? 'rgba(6, 182, 212, 0.6)'
                    : 'rgba(255, 255, 255, 0.1)',
                }}
                transition={{
                  duration: 1.5,
                  repeat: isHovered ? Infinity : 0,
                  delay: idx * 0.2,
                  ease: 'easeInOut',
                }}
                className={`relative px-3.5 py-2.5 rounded-lg border bg-[#090b10] flex flex-col items-start transition-colors duration-300 ${
                  isHovered ? 'bg-[#0b1018]' : ''
                }`}
              >
                {/* Micro step number */}
                <span className="font-mono text-[10px] text-cyan-400/80 mb-0.5">
                  0{idx + 1}
                </span>

                {/* Step Label */}
                <span className="text-xs font-mono font-medium text-slate-200 tracking-wide">
                  {step.label}
                </span>

                {/* Optional Sublabel */}
                {step.sublabel && (
                  <span className="text-[10px] text-slate-500 font-sans mt-0.5">
                    {step.sublabel}
                  </span>
                )}

                {/* Packet animation indicator when hovered */}
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      delay: idx * 0.35,
                    }}
                    className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]"
                  />
                )}
              </motion.div>

              {/* Connecting arrow */}
              {!isLast && (
                <div className="relative flex items-center justify-center text-slate-600">
                  <ArrowRight className="w-3.5 h-3.5" />
                  {isHovered && (
                    <motion.div
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 10, opacity: [0, 1, 0] }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        delay: idx * 0.25,
                      }}
                      className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400 pointer-events-none"
                    />
                  )}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
