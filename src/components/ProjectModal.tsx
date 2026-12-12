import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowRight,
  FileText,
  CheckCircle2,
  Layers,
  Cpu,
  Code2,
  TrendingUp,
  AlertTriangle,
  MessageSquare,
  BarChart3,
  Sparkles,
} from 'lucide-react';
import type { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModalDialog: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [selectedDocType, setSelectedDocType] = useState<string>(() => {
    return project.supportedDocuments?.[0] || 'Invoice';
  });
  const [jewelTab, setJewelTab] = useState<'insights' | 'risks' | 'chat'>('insights');

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#07090e] border border-white/10 rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl z-10 text-slate-200"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-white/[0.08] pb-6 mb-8">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs text-cyan-400 mb-2">
                <span>PROJECT // {project.number}</span>
                <span className="text-slate-600">•</span>
                <span>ARCHITECTURE DEEP-DIVE</span>
              </div>
              <h3 id="modal-project-title" className="text-2xl sm:text-3xl font-display font-bold text-white">
                {project.title}
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full border border-white/10 hover:border-cyan-400 text-slate-400 hover:text-white bg-black/40 transition-colors cursor-pointer"
              aria-label="Close project view"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Description & Tech Stack */}
          <div className="space-y-6 mb-8">
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-sans">
              {project.description}
            </p>

            <div>
              <div className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-2.5">
                Engineered With
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-cyan-950/40 border border-cyan-500/30 text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Pipeline Visualization */}
          <div className="border border-white/[0.08] rounded-xl p-5 sm:p-7 bg-[#040508] mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-cyan-400 tracking-wider flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                PIPELINE EXECUTION GRAPH
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                Click any node to inspect layer details
              </span>
            </div>

            {/* Pipeline Nodes Flow */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative py-2">
              {project.detailedPipeline.map((node, index) => {
                const isActive = activeStepIndex === index;
                return (
                  <button
                    key={node.id}
                    onClick={() => setActiveStepIndex(index)}
                    className={`text-left p-3.5 rounded-lg border transition-all duration-200 cursor-pointer flex flex-col justify-between h-full ${
                      isActive
                        ? 'border-cyan-400 bg-cyan-950/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                        : 'border-white/10 bg-[#090c12] hover:border-white/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className={`font-mono text-[11px] font-bold ${
                            isActive ? 'text-cyan-400' : 'text-slate-500'
                          }`}
                        >
                          STEP 0{index + 1}
                        </span>
                        {index < project.detailedPipeline.length - 1 && (
                          <ArrowRight className="w-3 h-3 text-slate-600 hidden md:block" />
                        )}
                      </div>
                      <div className="font-mono text-xs font-semibold text-slate-100 uppercase tracking-tight">
                        {node.label}
                      </div>
                    </div>
                    {node.sublabel && (
                      <span className="text-[10px] text-slate-400 font-sans mt-2 block">
                        {node.sublabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Selected Node Inspector */}
            {project.detailedPipeline[activeStepIndex] && (
              <motion.div
                key={activeStepIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-5 pt-4 border-t border-white/[0.08] flex items-start gap-3 text-xs sm:text-sm text-slate-300 font-mono"
              >
                <div className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                <div>
                  <span className="text-cyan-400 font-semibold uppercase">
                    {project.detailedPipeline[activeStepIndex].label}:
                  </span>{' '}
                  <span className="text-slate-300">
                    {project.detailedPipeline[activeStepIndex].description ||
                      project.detailedPipeline[activeStepIndex].sublabel}
                  </span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Conditional Project-Specific Deep Dives */}
          {/* 1. Document Intelligence Specifics */}
          {project.supportedDocuments && (
            <div className="border border-white/[0.08] rounded-xl p-5 sm:p-7 bg-[#040508] mb-8">
              <div className="font-mono text-xs text-cyan-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                CLASSIFICATION & EXTRACTION TARGETS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.supportedDocuments.map((docType) => {
                  const isSelected = selectedDocType === docType;
                  return (
                    <button
                      key={docType}
                      onClick={() => setSelectedDocType(docType)}
                      className={`p-4 rounded-lg border text-left cursor-pointer transition-all ${
                        isSelected
                          ? 'border-cyan-400 bg-cyan-950/20'
                          : 'border-white/10 bg-[#080b10] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs text-cyan-400">CLASS</span>
                        <CheckCircle2
                          className={`w-4 h-4 ${
                            isSelected ? 'text-cyan-400' : 'text-slate-600'
                          }`}
                        />
                      </div>
                      <div className="font-display font-semibold text-slate-100 text-sm">
                        {docType}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Sample Output Preview based on selection */}
              <div className="mt-5 p-4 rounded-lg bg-[#020305] border border-white/5 font-mono text-xs text-slate-400 overflow-x-auto">
                <div className="text-[11px] text-cyan-400/80 mb-2 font-mono flex items-center gap-2">
                  <Code2 className="w-3.5 h-3.5" />
                  SCHEMA_OUTPUT // {selectedDocType.toUpperCase()}.MD
                </div>
                <pre className="text-slate-300 leading-relaxed">
{selectedDocType === 'Invoice'
  ? `### INVOICE METADATA
- **Document Type:** Commercial Invoice
- **Confidence:** 0.992 (Mistral Large + GPT-OSS 120B verification)
- **Line Items Extracted:** Table formatted with normalized currencies & tax totals`
  : selectedDocType === 'Air Waybill'
  ? `### AIR WAYBILL (AWB) METADATA
- **Document Type:** Air Cargo Waybill
- **Tracking / AWB Number:** Extracted & checksum validated
- **Origin / Destination:** Normalized IATA codes & flight consignment details`
  : `### PACKING LIST METADATA
- **Document Type:** Export Packing List
- **Net / Gross Weight:** Parsed metric entities & container manifests
- **Itemized Contents:** Multi-tier nested box classification`}
                </pre>
              </div>
            </div>
          )}

          {/* 2. AI Jewel Sales Advisor Specifics */}
          {project.id === 'jewel-sales-advisor' && (
            <div className="border border-white/[0.08] rounded-xl p-5 sm:p-7 bg-[#040508] mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-white/[0.06] pb-3">
                <div className="font-mono text-xs text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  SALES ADVISORY ENGINE // QWEN 3.5 + HF API
                </div>

                {/* Sub tabs */}
                <div className="flex items-center gap-1.5 font-mono text-xs">
                  <button
                    onClick={() => setJewelTab('insights')}
                    className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                      jewelTab === 'insights'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Insights
                  </button>
                  <button
                    onClick={() => setJewelTab('risks')}
                    className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                      jewelTab === 'risks'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Risks
                  </button>
                  <button
                    onClick={() => setJewelTab('chat')}
                    className={`px-3 py-1 rounded transition-colors cursor-pointer flex items-center gap-1.5 ${
                      jewelTab === 'chat'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Conversational Q&A</span>
                  </button>
                </div>
              </div>

              {/* Tab 1: Business Insights & Trends */}
              {jewelTab === 'insights' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-lg bg-[#080b12] border border-white/5">
                      <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono mb-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>TOP CATEGORY</span>
                      </div>
                      <div className="text-white font-semibold text-sm">22K Diamond Solitaires</div>
                      <div className="text-slate-400 text-xs mt-1">+34% festive velocity increase</div>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#080b12] border border-white/5">
                      <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono mb-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>GROSS MARGIN PEAK</span>
                      </div>
                      <div className="text-white font-semibold text-sm">Custom Bridal Chokers</div>
                      <div className="text-slate-400 text-xs mt-1">41.8% average realized margin</div>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#080b12] border border-white/5">
                      <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono mb-1">
                        <BarChart3 className="w-3.5 h-3.5" />
                        <span>DATA INGESTION</span>
                      </div>
                      <div className="text-white font-semibold text-sm">Automated Pipeline</div>
                      <div className="text-slate-400 text-xs mt-1">Multi-store CSV/Excel aggregation</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-[#020305] border border-white/5 font-mono text-xs text-slate-300 leading-relaxed">
                    <span className="text-cyan-400 font-semibold block mb-1">
                      // QWEN 3.5 AUTOMATED SYNTHESIS:
                    </span>
                    "Analysis of 12,400 jewelry sales records indicates strong demand in bridal solitaire rings and lightweight gold chains. Customer repeat purchases surged during wedding season clusters. Recommendation: Prioritize inventory replenishment for 18K/22K studded SKUs."
                  </div>
                </div>
              )}

              {/* Tab 2: Risks & Future Recommendations */}
              {jewelTab === 'risks' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-amber-950/20 border border-amber-500/30 flex items-start gap-3 text-xs">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-amber-300 font-semibold uppercase block mb-0.5">
                        Identified Business Risk: Slow-Moving Heavy Bangles
                      </span>
                      <span className="text-slate-300 font-sans">
                        High inventory capital locked in 50g+ traditional bangles with over 180 days of stock holding. Metal price volatility poses potential margin compression.
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-[#020305] border border-white/5 font-mono text-xs text-slate-300 leading-relaxed">
                    <span className="text-cyan-400 font-semibold block mb-1">
                      // STRATEGIC ADVISORY RECOMMENDATIONS:
                    </span>
                    1. Reallocate 25% of working capital from slow-moving 50g bangles to fast-turnover diamond studs.
                    <br />
                    2. Launch targeted promotional bundle campaigns for wedding season pre-bookings.
                    <br />
                    3. Implement dynamic gold rate hedging triggers based on weekly inventory turnover velocity.
                  </div>
                </div>
              )}

              {/* Tab 3: Conversational Interaction */}
              {jewelTab === 'chat' && (
                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3.5 rounded-lg bg-[#080d17] border border-white/10 flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded bg-slate-700 flex items-center justify-center text-slate-200 text-[10px] shrink-0">
                      YOU
                    </div>
                    <div className="text-slate-200">
                      "Which jewelry category had the highest gross margin last month, and what should we reorder for next week?"
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-cyan-950/30 border border-cyan-500/30 flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded bg-cyan-500 flex items-center justify-center text-black text-[10px] font-bold shrink-0">
                      AI
                    </div>
                    <div className="text-slate-200 space-y-1.5 leading-relaxed">
                      <div className="text-cyan-300 font-semibold flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Qwen 3.5 (Hugging Face Inference API):</span>
                      </div>
                      <p className="text-slate-300 font-sans">
                        Based on your uploaded sales ledger, <strong>Diamond Solitaire Rings</strong> achieved the highest gross margin at <strong>38.4%</strong>, outperforming gold bullion coins by 26%.
                      </p>
                      <p className="text-slate-300 font-sans">
                        <strong>Reorder Action:</strong> Reorder 15 units of SKU-SOL-18K-050 to maintain safe stock ahead of the upcoming festival weekend.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. AI Floorplan & Drawing Processing Specifics */}
          {project.id === 'construction-floorplan-ai' && (
            <div className="border border-white/[0.08] rounded-xl p-5 sm:p-7 bg-[#040508] mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-white/[0.06] pb-3">
                <div className="font-mono text-xs text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  FLOORPLAN EXTRACTION // DETR + YOLO + TOPOLOGY GRAPH
                </div>
                <button
                  onClick={() => {
                    onClose();
                    setTimeout(() => {
                      document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' });
                    }, 200);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-cyan-400 text-black font-mono text-xs font-semibold hover:bg-cyan-300 transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>OPEN LIVE PLAYGROUND</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                <div className="p-3.5 rounded-lg bg-[#080b12] border border-white/5">
                  <div className="text-cyan-400 text-xs font-mono mb-1">WALL &amp; BOUNDARY</div>
                  <div className="text-white font-semibold text-sm">Polyline Extraction</div>
                  <div className="text-slate-400 text-xs mt-1">Closed-loop geometric vector graphs</div>
                </div>
                <div className="p-3.5 rounded-lg bg-[#080b12] border border-white/5">
                  <div className="text-emerald-400 text-xs font-mono mb-1">DOOR ARCS &amp; ORIENTATION</div>
                  <div className="text-white font-semibold text-sm">Swing Angle Resolver</div>
                  <div className="text-slate-400 text-xs mt-1">Left/Right/Double/Sliding categorization</div>
                </div>
                <div className="p-3.5 rounded-lg bg-[#080b12] border border-white/5">
                  <div className="text-amber-400 text-xs font-mono mb-1">ROOM ZONING</div>
                  <div className="text-white font-semibold text-sm">Area &amp; Takeoff Engine</div>
                  <div className="text-slate-400 text-xs mt-1">Square footage &amp; schedule mapping</div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#020305] border border-white/5 font-mono text-xs text-slate-300 leading-relaxed">
                <span className="text-cyan-400 font-semibold block mb-1">
                  // CAD TOPOLOGICAL GRAPH PIPELINE:
                </span>
                "Converts rasterized blueprints and high-resolution CAD vector files into clean OpenBIM / IFC-compatible JSON primitives. Structural walls are traced with thickness calculations, doors are mapped to their swing radiuses, and room areas are computed with polygon shoelace formulas."
              </div>
            </div>
          )}

          {/* Key Architecture Notes */}
          {project.architectureNotes && (
            <div>
              <div className="font-mono text-xs text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                SYSTEM DESIGN SPECIFICATIONS
              </div>
              <ul className="space-y-2.5">
                {project.architectureNotes.map((note, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return <ProjectModalDialog key={project.id} project={project} onClose={onClose} />;
};
