import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Info, Cpu } from 'lucide-react';
import { constellationNodes, skillCategories } from '../data/portfolioData';
import type { ConstellationNode } from '../types';

export const SkillsConstellation: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ConstellationNode>(
    constellationNodes[0] // Defaults to AI ENGINEERING
  );
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const centerNode = constellationNodes.find((n) => n.id === 'center') || constellationNodes[0];
  const satelliteNodes = constellationNodes.filter((n) => n.id !== 'center');

  return (
    <div className="w-full space-y-12">
      {/* Constellation Canvas Interactive Area */}
      <div className="relative w-full rounded-2xl border border-white/[0.08] bg-[#05070c] overflow-hidden p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-5 mb-8">
          <div>
            <span className="font-mono text-xs text-cyan-400 tracking-wider flex items-center gap-2 mb-1">
              <Cpu className="w-4 h-4" />
              INTELLIGENT TOPOLOGY // NODAL GRAPH
            </span>
            <p className="text-slate-400 text-xs sm:text-sm font-sans">
              Interactive constellation of interconnected production frameworks. Hover or tap nodes to examine system capabilities.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400 bg-white/[0.03] px-3 py-1.5 rounded-full border border-white/5 shrink-0 self-start">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>9 ACTIVE EDGES</span>
          </div>
        </div>

        {/* Graph Display Area */}
        <div className="relative w-full h-[380px] sm:h-[460px] md:h-[500px] flex items-center justify-center">
          {/* Constellation SVG Lines connecting center to all satellites */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
            {satelliteNodes.map((node) => {
              const isHovered = hoveredNodeId === node.id || selectedNode.id === node.id;
              return (
                <g key={`line-${node.id}`}>
                  {/* Base line */}
                  <line
                    x1={`${centerNode.x}%`}
                    y1={`${centerNode.y}%`}
                    x2={`${node.x}%`}
                    y2={`${node.y}%`}
                    stroke={isHovered ? '#06b6d4' : 'rgba(255, 255, 255, 0.12)'}
                    strokeWidth={isHovered ? 1.5 : 1}
                    strokeDasharray={isHovered ? 'none' : '4 4'}
                    className="transition-colors duration-300"
                  />
                  {/* Flow pulse on active/hover */}
                  {isHovered && (
                    <circle
                      r="3"
                      fill="#06b6d4"
                      className="animate-pulse"
                    >
                      <animate
                        attributeName="cx"
                        from={`${centerNode.x}%`}
                        to={`${node.x}%`}
                        dur="1.6s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="cy"
                        from={`${centerNode.y}%`}
                        to={`${node.y}%`}
                        dur="1.6s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Central AI Engineering Hub Node */}
          <motion.div
            style={{ left: `${centerNode.x}%`, top: `${centerNode.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            onMouseEnter={() => {
              setHoveredNodeId('center');
              setSelectedNode(centerNode);
            }}
            onClick={() => setSelectedNode(centerNode)}
          >
            <div className="relative group cursor-pointer">
              {/* Outer pulsing ring */}
              <div className="absolute -inset-3 rounded-full bg-cyan-500/10 animate-ping pointer-events-none" />
              <div className="relative px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl border-2 border-cyan-400 bg-[#07131e] shadow-[0_0_30px_rgba(6,182,212,0.3)] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-300 animate-spin-slow" />
                <span className="font-mono text-xs sm:text-sm font-bold text-white tracking-wider">
                  AI ENGINEERING
                </span>
              </div>
            </div>
          </motion.div>

          {/* Satellite Nodes */}
          {satelliteNodes.map((node) => {
            const isSelected = selectedNode.id === node.id;
            const isHovered = hoveredNodeId === node.id;

            return (
              <motion.button
                key={node.id}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                onMouseEnter={() => {
                  setHoveredNodeId(node.id);
                  setSelectedNode(node);
                }}
                onMouseLeave={() => setHoveredNodeId(null)}
                onClick={() => setSelectedNode(node)}
                whileHover={{ scale: 1.08 }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border text-xs font-mono transition-all duration-200 cursor-pointer ${
                  isSelected || isHovered
                    ? 'border-cyan-400 bg-cyan-950/80 text-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                    : 'border-white/10 bg-[#0b0e14]/90 text-slate-300 hover:border-cyan-500/50 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSelected || isHovered ? 'bg-cyan-400' : 'bg-slate-500'
                    }`}
                  />
                  <span>{node.label}</span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Technical Inspector Card for Active Node */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mt-6 p-4 sm:p-5 rounded-xl border border-cyan-500/30 bg-[#080d14] flex items-start gap-3.5"
          >
            <div className="p-2 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 shrink-0">
              <Info className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="font-mono text-sm font-bold text-white uppercase">
                  {selectedNode.label}
                </span>
                <span className="font-mono text-[11px] text-cyan-400/90 px-2 py-0.5 rounded bg-cyan-950/50 border border-cyan-500/20">
                  {selectedNode.category}
                </span>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm font-sans leading-relaxed">
                {selectedNode.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Structured Category Matrix */}
      <div>
        <div className="font-mono text-xs text-slate-400 tracking-wider uppercase mb-6 flex items-center gap-2">
          <span>// VERIFIED TECHNICAL SKILL MATRIX</span>
          <span className="h-px flex-1 bg-white/5" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-5 rounded-xl border border-white/[0.06] bg-[#06080d] hover:border-white/[0.12] transition-colors"
            >
              <div className="font-mono text-xs text-cyan-400 font-semibold uppercase tracking-wider mb-3 pb-2 border-b border-white/[0.04]">
                {category.title}
              </div>
              <ul className="space-y-1.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 font-sans"
                  >
                    <span className="w-1 h-1 rounded-full bg-slate-600" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
