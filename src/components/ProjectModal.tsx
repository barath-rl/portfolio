import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, FileText, CheckCircle2, Layers, Cpu, Code2 } from 'lucide-react';
import type { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [selectedDocType, setSelectedDocType] = useState<string>('Invoice');

  useEffect(() => {
    setActiveStepIndex(0);
    if (project?.supportedDocuments && project.supportedDocuments.length > 0) {
      setSelectedDocType(project.supportedDocuments[0]);
    }
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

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
