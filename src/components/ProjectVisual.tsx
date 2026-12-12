import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Cpu, Sparkles, TrendingUp, BarChart3, Layers } from 'lucide-react';

interface ProjectVisualProps {
  projectId: string;
  isHovered: boolean;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ projectId, isHovered }) => {
  if (projectId === 'document-intelligence') {
    return (
      <div className="project-visual-container relative w-full h-full min-h-[320px] sm:min-h-[420px] md:min-h-[480px] bg-[#06080d] flex items-center justify-center p-6 sm:p-10 overflow-hidden select-none">
        {/* Subtle background tech grid */}
        <div className="absolute inset-0 tech-grid-dense opacity-30 pointer-events-none" />

        {/* Ambient atmospheric lighting */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full ambient-glow-cyan pointer-events-none opacity-40 blur-3xl" />

        {/* Cinematic Technical Frame Composition */}
        <motion.div
          animate={{ scale: isHovered ? 1.03 : 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="project-visual-card relative z-10 w-full max-w-2xl border border-white/10 rounded-xl bg-[#080c14]/90 p-5 sm:p-8 backdrop-blur-md shadow-2xl"
        >
          {/* Top Frame Status Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
            <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>SCHEMA_INGESTION // PIPELINE_RUN_ACTIVE</span>
            </div>
            <div className="font-mono text-[10px] text-slate-500 uppercase tracking-widest hidden sm:block">
              MISTRAL_LARGE + GPT-OSS_120B
            </div>
          </div>

          {/* Ingestion to Markdown Visualization Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {/* Input Vector */}
            <div className="p-4 rounded-lg border border-white/[0.06] bg-black/40 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] text-slate-500 uppercase block mb-1">
                  01. INPUT SOURCE
                </span>
                <span className="font-mono text-sm font-semibold text-slate-200 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  PDF Ingestion
                </span>
              </div>
              <div className="mt-4 pt-2 border-t border-white/[0.04] text-[11px] font-mono text-cyan-400/80">
                Invoice • AWB • Packing
              </div>
            </div>

            {/* Inference Layer */}
            <div className="p-4 rounded-lg border border-cyan-500/30 bg-cyan-950/20 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] text-cyan-400 uppercase block mb-1">
                  02. LLM REASONING
                </span>
                <span className="font-mono text-sm font-semibold text-white flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-300" />
                  LangChain Agent
                </span>
              </div>
              <div className="mt-4 pt-2 border-t border-cyan-500/20 text-[11px] font-mono text-cyan-200">
                Deterministic Schema
              </div>
            </div>

            {/* Structured Output */}
            <div className="p-4 rounded-lg border border-white/[0.06] bg-black/40 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] text-slate-500 uppercase block mb-1">
                  03. NORMALIZED
                </span>
                <span className="font-mono text-sm font-semibold text-slate-200 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  Markdown Tables
                </span>
              </div>
              <div className="mt-4 pt-2 border-t border-white/[0.04] text-[11px] font-mono text-emerald-400">
                Zero Layout Loss
              </div>
            </div>
          </div>

          {/* Structured Output Simulated Terminal Preview */}
          <div className="p-4 rounded-lg bg-black/70 border border-white/[0.05] font-mono text-xs text-slate-300 space-y-1">
            <div className="text-slate-500 text-[10px] uppercase tracking-wider mb-2">
              // TELEMETRY EXTRACTED TABLE SAMPLE
            </div>
            <div className="text-cyan-300 font-medium">| Document_Taxonomy | Invoice_ID | Gross_Total | Currency |</div>
            <div className="text-slate-400">|-------------------|------------|-------------|----------|</div>
            <div className="text-slate-300">| Commercial Tax   | INV-2026-X | 14,850.00   | USD      |</div>
          </div>
        </motion.div>

        {/* Edge Vignette & Mask Falloff */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at center, transparent 40%, rgba(6, 8, 13, 0.8) 85%, #06080d 100%)',
          }}
        />
      </div>
    );
  }

  if (projectId === 'construction-floorplan-ai') {
    return (
      <div className="project-visual-container relative w-full h-full min-h-[320px] sm:min-h-[420px] md:min-h-[480px] bg-[#06080d] flex items-center justify-center p-6 sm:p-10 overflow-hidden select-none">
        {/* Subtle background tech grid */}
        <div className="absolute inset-0 tech-grid-dense opacity-30 pointer-events-none" />

        {/* Ambient atmospheric lighting */}
        <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full ambient-glow-cyan pointer-events-none opacity-40 blur-3xl" />

        {/* Cinematic Technical Frame */}
        <motion.div
          animate={{ scale: isHovered ? 1.03 : 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="project-visual-card relative z-10 w-full max-w-2xl border border-white/10 rounded-xl bg-[#080c14]/90 p-5 sm:p-8 backdrop-blur-md shadow-2xl"
        >
          {/* Top Frame Status Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
            <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>VISION_CAD_PARSER // DETR_YOLO_PIPELINE</span>
            </div>
            <div className="font-mono text-[10px] text-slate-500 uppercase tracking-widest hidden sm:block">
              VECTOR_GEOMETRY // 1:1 JSON
            </div>
          </div>

          {/* Metric cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-lg border border-white/[0.06] bg-black/40">
              <span className="font-mono text-[10px] text-slate-500 uppercase block mb-1">
                PARSED ELEMENTS
              </span>
              <span className="font-display text-2xl font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-400" />
                24 Entities
              </span>
              <span className="text-[10px] font-mono text-emerald-400 mt-1 block">Walls, Doors, Windows</span>
            </div>

            <div className="p-4 rounded-lg border border-cyan-500/30 bg-cyan-950/20">
              <span className="font-mono text-[10px] text-cyan-400 uppercase block mb-1">
                TOPOLOGY RESOLUTION
              </span>
              <span className="font-display text-2xl font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-300" />
                Sub-Pixel
              </span>
              <span className="text-[10px] font-mono text-cyan-200 mt-1 block">Closed Polygon Graph</span>
            </div>

            <div className="p-4 rounded-lg border border-white/[0.06] bg-black/40">
              <span className="font-mono text-[10px] text-slate-500 uppercase block mb-1">
                CAD OUTPUT
              </span>
              <span className="font-display text-2xl font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-400" />
                CAD JSON
              </span>
              <span className="text-[10px] font-mono text-slate-400 mt-1 block">BIM & Takeoff Ready</span>
            </div>
          </div>

          {/* Blueprint Telemetry Preview */}
          <div className="p-4 rounded-lg bg-black/70 border border-white/[0.05] font-mono text-xs text-slate-300 space-y-1">
            <div className="text-slate-500 text-[10px] uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>// EXTRACTED SPATIAL TOPOLOGY TELEMETRY</span>
              <span className="text-cyan-400">PLAYGROUND READY</span>
            </div>
            <div className="text-cyan-300 font-medium">WALLS: 8 segments (230mm) • DOORS: 5 swing/sliding • ROOMS: 5 zones (1,120 sq ft)</div>
            <div className="text-slate-400 text-[11px]">Coordinate Transform: Normalizing SVG bounding polygons to OpenBIM IFC entities</div>
          </div>
        </motion.div>

        {/* Edge Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at center, transparent 40%, rgba(6, 8, 13, 0.8) 85%, #06080d 100%)',
          }}
        />
      </div>
    );
  }

  // AI Jewel Sales Advisor Visual Frame
  return (
    <div className="project-visual-container relative w-full h-full min-h-[320px] sm:min-h-[420px] md:min-h-[480px] bg-[#06080d] flex items-center justify-center p-6 sm:p-10 overflow-hidden select-none">
      {/* Background tech grid */}
      <div className="absolute inset-0 tech-grid-dense opacity-30 pointer-events-none" />

      {/* Atmospheric backlight */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full ambient-glow-cyan pointer-events-none opacity-40 blur-3xl" />

      {/* Cinematic Frame */}
      <motion.div
        animate={{ scale: isHovered ? 1.03 : 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="project-visual-card relative z-10 w-full max-w-2xl border border-white/10 rounded-xl bg-[#080c14]/90 p-5 sm:p-8 backdrop-blur-md shadow-2xl"
      >
        {/* Top Status */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
          <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>QWEN_3.5 // ADVISORY_ANALYTICS_ONLINE</span>
          </div>
          <div className="font-mono text-[10px] text-slate-500 uppercase tracking-widest hidden sm:block">
            HF_INFERENCE_API // FASTAPI
          </div>
        </div>

        {/* Metric telemetry cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-lg border border-white/[0.06] bg-black/40">
            <span className="font-mono text-[10px] text-slate-500 uppercase block mb-1">
              PROCESSED TRANSACTIONS
            </span>
            <span className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              18,420+
            </span>
            <span className="text-[10px] font-mono text-emerald-400 mt-1 block">+14.2% MoM Margin</span>
          </div>

          <div className="p-4 rounded-lg border border-cyan-500/30 bg-cyan-950/20">
            <span className="font-mono text-[10px] text-cyan-400 uppercase block mb-1">
              REASONING MODEL
            </span>
            <span className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-300" />
              Qwen 3.5
            </span>
            <span className="text-[10px] font-mono text-cyan-200 mt-1 block">HF Inference Layer</span>
          </div>

          <div className="p-4 rounded-lg border border-white/[0.06] bg-black/40">
            <span className="font-mono text-[10px] text-slate-500 uppercase block mb-1">
              ANOMALY DETECTION
            </span>
            <span className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              99.4%
            </span>
            <span className="text-[10px] font-mono text-slate-400 mt-1 block">Zero Hallucination Grounding</span>
          </div>
        </div>

        {/* Conversational prompt query telemetry */}
        <div className="p-4 rounded-lg bg-black/70 border border-white/[0.05] font-mono text-xs text-slate-300 space-y-1.5">
          <div className="flex items-center justify-between text-slate-500 text-[10px] uppercase">
            <span>// NATURAL LANGUAGE QUERY INTERACTION</span>
            <span className="text-cyan-400">LATENCY: 240ms</span>
          </div>
          <div className="text-slate-400">
            <span className="text-cyan-400">User:</span> "Which jewelry category has highest inventory overhang?"
          </div>
          <div className="text-cyan-200 pl-3 border-l border-cyan-500/40">
            <span className="text-white font-semibold">Qwen 3.5:</span> "Diamond bracelets retain 42% excess inventory exceeding 90 days. Recommend 12% promotional rotation."
          </div>
        </div>
      </motion.div>

      {/* Edge Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, transparent 40%, rgba(6, 8, 13, 0.8) 85%, #06080d 100%)',
        }}
      />
    </div>
  );
};
