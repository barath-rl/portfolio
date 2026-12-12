import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Info, Cpu, RotateCcw, ArrowUpRight, List, Network, CheckCircle2 } from 'lucide-react';
import { constellationNodes, skillCategories, projects } from '../data/portfolioData';
import type { ConstellationNode } from '../types';

export const SkillsConstellation: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ConstellationNode | null>(constellationNodes[0]);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [viewFormat, setViewFormat] = useState<'graph' | 'list'>('graph');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const centerNode = constellationNodes.find((n) => n.id === 'center') || constellationNodes[0];
  const satelliteNodes = constellationNodes.filter((n) => n.id !== 'center');

  // Active highlighted node is either hovered or selected
  const activeNode = hoveredNodeId
    ? constellationNodes.find((n) => n.id === hoveredNodeId) || selectedNode
    : selectedNode;

  // Determine connected nodes
  const connectedNodeIds = new Set<string>();
  if (activeNode) {
    connectedNodeIds.add(activeNode.id);
    activeNode.relatedNodeIds?.forEach((id) => connectedNodeIds.add(id));
  }

  // Linked projects for active node
  const linkedProjects = activeNode?.relatedProjectIds
    ? projects.filter((p) => activeNode.relatedProjectIds?.includes(p.id))
    : [];

  const handleResetSelection = () => {
    setSelectedNode(null);
    setHoveredNodeId(null);
  };

  const handleSelectNode = (node: ConstellationNode) => {
    if (selectedNode?.id === node.id) {
      setSelectedNode(null);
    } else {
      setSelectedNode(node);
    }
  };

  const categories = ['all', ...Array.from(new Set(constellationNodes.map((n) => n.category)))];

  const filteredNodes = filterCategory === 'all'
    ? constellationNodes
    : constellationNodes.filter((n) => n.category.toLowerCase() === filterCategory.toLowerCase());

  return (
    <div className="w-full space-y-10">
      {/* Top Controls: View Switcher (Graph vs List) & Category Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <span className="font-mono text-xs text-cyan-400 tracking-wider flex items-center gap-2 mb-1">
            <Cpu className="w-4 h-4" />
            TOPOLOGICAL SKILL GRAPH // PRODUCTION FRAMEWORKS
          </span>
          <p className="text-slate-400 text-xs sm:text-sm font-sans">
            Interactive network connecting verified competencies directly to real portfolio projects and production deliverables.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          {selectedNode && (
            <button
              onClick={handleResetSelection}
              className="px-2.5 py-1.5 rounded-lg border border-white/10 hover:border-white/20 bg-white/[0.03] text-slate-400 hover:text-white font-mono text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
              title="Reset selected skill"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}

          <div className="flex items-center p-1 rounded-lg border border-white/10 bg-[#06080d] font-mono text-xs">
            <button
              onClick={() => setViewFormat('graph')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded transition-colors cursor-pointer ${
                viewFormat === 'graph' ? 'bg-cyan-400 text-black font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Graph</span>
            </button>
            <button
              onClick={() => setViewFormat('list')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded transition-colors cursor-pointer ${
                viewFormat === 'list' ? 'bg-cyan-400 text-black font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>List View</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main View Area: Graph or Mobile List Alternative */}
      {viewFormat === 'graph' ? (
        <div className="relative w-full rounded-2xl border border-white/[0.08] bg-[#05070c] overflow-hidden p-4 sm:p-8">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full ambient-glow-cyan pointer-events-none opacity-20 blur-3xl" />

          {/* Graph Display Canvas */}
          <div className="relative w-full h-[400px] sm:h-[480px] md:h-[540px] flex items-center justify-center">
            {/* SVG Connecting Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
              {satelliteNodes.map((node) => {
                const isLineActive =
                  activeNode?.id === node.id ||
                  activeNode?.id === centerNode.id ||
                  activeNode?.relatedNodeIds?.includes(node.id);

                return (
                  <g key={`line-${node.id}`}>
                    <line
                      x1={`${centerNode.x}%`}
                      y1={`${centerNode.y}%`}
                      x2={`${node.x}%`}
                      y2={`${node.y}%`}
                      stroke={isLineActive ? '#06b6d4' : 'rgba(255, 255, 255, 0.12)'}
                      strokeWidth={isLineActive ? 2 : 1}
                      strokeDasharray={isLineActive ? 'none' : '4 4'}
                      className="transition-colors duration-300"
                    />

                    {isLineActive && (
                      <circle r="3" fill="#06b6d4">
                        <animate
                          attributeName="cx"
                          from={`${centerNode.x}%`}
                          to={`${node.x}%`}
                          dur="2s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="cy"
                          from={`${centerNode.y}%`}
                          to={`${node.y}%`}
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Central AI Engineering Hub */}
            <motion.div
              style={{ left: `${centerNode.x}%`, top: `${centerNode.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              onMouseEnter={() => setHoveredNodeId('center')}
              onMouseLeave={() => setHoveredNodeId(null)}
              onClick={() => handleSelectNode(centerNode)}
            >
              <div
                tabIndex={0}
                role="button"
                aria-label={`Select ${centerNode.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectNode(centerNode);
                  }
                }}
                className={`relative group cursor-pointer transition-transform ${
                  selectedNode?.id === 'center' ? 'scale-105' : 'hover:scale-105'
                }`}
              >
                <div className="absolute -inset-2.5 rounded-xl bg-cyan-500/20 animate-pulse pointer-events-none" />
                <div className="relative px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl border-2 border-cyan-400 bg-[#07131e] shadow-[0_0_30px_rgba(6,182,212,0.3)] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-300 animate-spin-slow" />
                  <span className="font-mono text-xs sm:text-sm font-bold text-white tracking-wider">
                    {centerNode.label}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Satellite Skill Nodes */}
            {satelliteNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              const isHovered = hoveredNodeId === node.id;
              const isRelated = connectedNodeIds.has(node.id);

              return (
                <motion.button
                  key={node.id}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  onMouseEnter={() => setHoveredNodeId(node.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  onClick={() => handleSelectNode(node)}
                  whileHover={{ scale: 1.08 }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border text-xs font-mono transition-all duration-200 cursor-pointer ${
                    isSelected || isHovered
                      ? 'border-cyan-400 bg-cyan-950/90 text-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.3)] scale-105'
                      : isRelated
                      ? 'border-cyan-500/50 bg-[#0c1624] text-slate-200'
                      : 'border-white/10 bg-[#0b0e14]/90 text-slate-400 hover:border-cyan-500/40 hover:text-white'
                  }`}
                  aria-label={`Inspect skill: ${node.label}`}
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isSelected || isHovered ? 'bg-cyan-400' : isRelated ? 'bg-cyan-500' : 'bg-slate-600'
                      }`}
                    />
                    <span>{node.label}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Inspector Card */}
          <AnimatePresence mode="wait">
            {activeNode && (
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="mt-6 p-4 sm:p-6 rounded-xl border border-cyan-500/30 bg-[#070d17] space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.06] pb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
                      <Info className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-base font-bold text-white uppercase">
                          {activeNode.label}
                        </span>
                        <span className="font-mono text-[11px] text-cyan-300 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30">
                          {activeNode.category}
                        </span>
                      </div>
                      <span className="text-slate-500 font-mono text-[11px]">
                        ID: {activeNode.id} // PRODUCTION CAPABILITY
                      </span>
                    </div>
                  </div>

                  {activeNode.relatedNodeIds && (
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-slate-400">
                      <span className="text-[10px] text-slate-500 uppercase">Related:</span>
                      {activeNode.relatedNodeIds.slice(0, 4).map((rel) => (
                        <span key={rel} className="px-2 py-0.5 rounded bg-white/[0.04] text-slate-300 text-[11px]">
                          {rel}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Practical Description */}
                <p className="text-slate-300 text-sm font-sans leading-relaxed">
                  {activeNode.description}
                </p>

                {/* Practical Evidence in Portfolio */}
                {activeNode.practicalEvidence && (
                  <div className="p-3.5 rounded-lg bg-[#04070d] border border-white/[0.06] font-mono text-xs space-y-1">
                    <span className="text-cyan-400 font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                      <span>PORTFOLIO IMPLEMENTATION &amp; EVIDENCE:</span>
                    </span>
                    <p className="text-slate-300 font-sans leading-relaxed text-xs">
                      {activeNode.practicalEvidence}
                    </p>
                  </div>
                )}

                {/* Linked Projects Badges with Instant Jump */}
                {linkedProjects.length > 0 && (
                  <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono">
                    <span className="text-slate-500 uppercase text-[11px]">Linked Work:</span>
                    {linkedProjects.map((p) => (
                      <a
                        key={p.id}
                        href="#work"
                        className="px-3 py-1.5 rounded-lg bg-cyan-950/30 border border-cyan-500/30 text-cyan-300 hover:text-white hover:border-cyan-400 transition-colors flex items-center gap-1.5"
                      >
                        <span>Project {p.number}: {p.title}</span>
                        <ArrowUpRight className="w-3 h-3 text-cyan-400" />
                      </a>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        /* Readable List / Matrix View Alternative (Mobile Friendly) */
        <div className="space-y-6">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1 rounded-lg font-mono text-xs uppercase transition-colors cursor-pointer ${
                  filterCategory === cat
                    ? 'bg-cyan-400 text-black font-semibold'
                    : 'bg-[#090d16] border border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Detailed Skill Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              const nodeLinkedProjects = node.relatedProjectIds
                ? projects.filter((p) => node.relatedProjectIds?.includes(p.id))
                : [];

              return (
                <div
                  key={node.id}
                  onClick={() => handleSelectNode(node)}
                  className={`p-5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-cyan-400 bg-[#08101a] shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                      : 'border-white/[0.08] bg-[#060910] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-mono text-sm font-bold text-white uppercase">{node.label}</h4>
                    <span className="font-mono text-[10px] text-cyan-300 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/20">
                      {node.category}
                    </span>
                  </div>

                  <p className="text-slate-400 text-xs font-sans leading-relaxed mb-3">
                    {node.description}
                  </p>

                  {node.practicalEvidence && (
                    <div className="p-2.5 rounded bg-black/40 border border-white/5 font-mono text-[11px] text-slate-300 mb-3">
                      <span className="text-cyan-400 block mb-0.5">// EVIDENCE:</span>
                      {node.practicalEvidence}
                    </div>
                  )}

                  {nodeLinkedProjects.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1 border-t border-white/[0.04]">
                      {nodeLinkedProjects.map((p) => (
                        <span key={p.id} className="text-[10px] font-mono text-cyan-400/90">
                          • {p.title}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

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
                    <span className="w-1 h-1 rounded-full bg-cyan-500/60" />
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