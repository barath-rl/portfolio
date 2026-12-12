import React, { useState, useMemo } from 'react';
import {
  Copy,
  Check,
  RotateCcw,
  Eye,
  EyeOff,
  Code2,
  Scan,
  Maximize2,
  Info,
  CheckCircle2,
  FileSpreadsheet,
} from 'lucide-react';
import { floorplanSamples } from '../data/floorplanFixtures';
import { FloorplanViewer } from './FloorplanViewer';
import type { FloorplanSample, FloorplanDetection, FloorplanElementClass } from '../types';

const ALL_CLASSES: { id: FloorplanElementClass; label: string; color: string; badge: string }[] = [
  { id: 'wall', label: 'Walls', color: 'border-cyan-500/40 text-cyan-300 bg-cyan-950/30', badge: 'bg-cyan-400' },
  { id: 'door', label: 'Doors', color: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/30', badge: 'bg-emerald-400' },
  { id: 'window', label: 'Windows', color: 'border-amber-500/40 text-amber-300 bg-amber-950/30', badge: 'bg-amber-400' },
  { id: 'room', label: 'Room Zones', color: 'border-purple-500/40 text-purple-300 bg-purple-950/30', badge: 'bg-purple-400' },
  { id: 'dimension', label: 'Dimensions', color: 'border-rose-500/40 text-rose-300 bg-rose-950/30', badge: 'bg-rose-400' },
];

export const FloorplanPlayground: React.FC = () => {
  const [selectedSampleId, setSelectedSampleId] = useState<string>(floorplanSamples[0].id);
  const [visibleClasses, setVisibleClasses] = useState<Set<FloorplanElementClass>>(
    new Set(['wall', 'door', 'window', 'room', 'dimension'])
  );
  const [showAllOverlays, setShowAllOverlays] = useState<boolean>(true);
  const [selectedDetection, setSelectedDetection] = useState<FloorplanDetection | null>(null);
  const [hoveredDetection, setHoveredDetection] = useState<FloorplanDetection | null>(null);
  const [activeTab, setActiveTab] = useState<'visual' | 'json' | 'split'>('split');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const currentSample: FloorplanSample = useMemo(() => {
    return floorplanSamples.find((s) => s.id === selectedSampleId) || floorplanSamples[0];
  }, [selectedSampleId]);

  // Synchronized detections matching active filters
  const synchronizedDetections = useMemo(() => {
    if (!showAllOverlays) return [];
    return currentSample.detections.filter((d) => visibleClasses.has(d.classType));
  }, [currentSample, showAllOverlays, visibleClasses]);

  // Structured JSON export payload
  const jsonPayload = useMemo(() => {
    return {
      metadata: {
        documentId: currentSample.code,
        documentType: 'Architectural Blueprint CAD/Raster Vectorization',
        unitScale: currentSample.scale,
        totalAreaSqFt: currentSample.areaSqFt,
        totalDetectionsExtracted: synchronizedDetections.length,
        status: 'ANALYSIS_COMPLETE',
        coordinateSystem: 'SVG_VIEWBOX_NORMALIZED_800x600',
        generatedAt: '2026-10-21T06:40:00Z',
      },
      classDistribution: ALL_CLASSES.reduce((acc, c) => {
        acc[c.id] = synchronizedDetections.filter((d) => d.classType === c.id).length;
        return acc;
      }, {} as Record<string, number>),
      detections: synchronizedDetections,
    };
  }, [currentSample, synchronizedDetections]);

  const toggleClass = (classType: FloorplanElementClass) => {
    setVisibleClasses((prev) => {
      const next = new Set(prev);
      if (next.has(classType)) {
        next.delete(classType);
      } else {
        next.add(classType);
      }
      return next;
    });
  };

  const handleReset = () => {
    setVisibleClasses(new Set(['wall', 'door', 'window', 'room', 'dimension']));
    setShowAllOverlays(true);
    setSelectedDetection(null);
    setHoveredDetection(null);
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(jsonPayload, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const simulateRescan = () => {
    setIsScanning(true);
    setSelectedDetection(null);
    setTimeout(() => {
      setIsScanning(false);
    }, 700);
  };

  const classCounts = useMemo(() => {
    const counts: Record<FloorplanElementClass, number> = {
      wall: 0,
      door: 0,
      window: 0,
      room: 0,
      dimension: 0,
    };
    currentSample.detections.forEach((d) => {
      if (counts[d.classType] !== undefined) {
        counts[d.classType]++;
      }
    });
    return counts;
  }, [currentSample]);

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-[#060911] shadow-2xl overflow-hidden font-sans">
      {/* Top Bar / Header */}
      <div className="p-4 sm:p-6 border-b border-white/[0.08] bg-[#070b14] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-cyan-400 mb-1.5">
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30">
              <Scan className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>LIVE INTERACTIVE PLAYGROUND</span>
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-slate-400 text-[11px] font-mono">
              [CONSTRUCTION DRAWING &amp; FLOORPLAN AI]
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Vectorized Architectural Blueprint &amp; Feature Extractor
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Examine detected structural polygons, door arcs, glazing modules, and room zones parsed deterministically into structured JSON.
          </p>
        </div>

        {/* Fixture Badge */}
        <div className="flex items-center gap-2 self-start md:self-center font-mono text-[10px] text-slate-400 px-3 py-1.5 rounded-lg border border-white/10 bg-black/40">
          <Info className="w-3.5 h-3.5 text-cyan-400" />
          <span>STANDALONE VERIFIED FIXTURE TESTBENCH</span>
        </div>
      </div>

      {/* Control Strip & Sample Picker */}
      <div className="p-4 sm:p-5 border-b border-white/[0.08] bg-[#04060c] flex flex-wrap items-center justify-between gap-4">
        {/* Sample Plan Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-slate-400 uppercase tracking-wider mr-1">
            SAMPLE PLAN:
          </span>
          {floorplanSamples.map((sample) => (
            <button
              key={sample.id}
              onClick={() => {
                setSelectedSampleId(sample.id);
                setSelectedDetection(null);
              }}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer flex items-center gap-2 ${
                selectedSampleId === sample.id
                  ? 'bg-cyan-950/70 border border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                  : 'bg-white/[0.03] border border-white/10 text-slate-400 hover:text-white hover:border-white/20'
              }`}
            >
              <span>{sample.name}</span>
              <span className="text-[10px] text-slate-500">[{sample.areaSqFt} sq ft]</span>
            </button>
          ))}
        </div>

        {/* View Mode Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-lg border border-white/10 bg-[#060810] font-mono text-xs">
          <button
            onClick={() => setActiveTab('visual')}
            className={`px-3 py-1 rounded transition-colors cursor-pointer ${
              activeTab === 'visual' ? 'bg-cyan-400 text-black font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Blueprint View
          </button>
          <button
            onClick={() => setActiveTab('json')}
            className={`px-3 py-1 rounded transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'json' ? 'bg-cyan-400 text-black font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Structured JSON</span>
          </button>
          <button
            onClick={() => setActiveTab('split')}
            className={`hidden lg:flex items-center gap-1.5 px-3 py-1 rounded transition-colors cursor-pointer ${
              activeTab === 'split' ? 'bg-cyan-400 text-black font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Split Inspection</span>
          </button>
        </div>
      </div>

      {/* Detection Class Filter Toggles */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-white/[0.06] bg-[#05070e] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Master Toggle */}
          <button
            onClick={() => setShowAllOverlays(!showAllOverlays)}
            className={`px-3 py-1.5 rounded-lg border font-mono text-xs flex items-center gap-1.5 cursor-pointer transition-colors ${
              showAllOverlays
                ? 'bg-cyan-950/40 border-cyan-400 text-cyan-300'
                : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            {showAllOverlays ? <Eye className="w-3.5 h-3.5 text-cyan-400" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{showAllOverlays ? 'Overlays ON' : 'Overlays MUTED'}</span>
          </button>

          <span className="text-slate-600 hidden sm:inline">|</span>

          {/* Individual Class Filter Buttons */}
          {ALL_CLASSES.map((cls) => {
            const isVisible = showAllOverlays && visibleClasses.has(cls.id);
            const count = classCounts[cls.id] || 0;

            return (
              <button
                key={cls.id}
                onClick={() => toggleClass(cls.id)}
                disabled={!showAllOverlays}
                className={`px-2.5 py-1 rounded-md border font-mono text-xs flex items-center gap-2 cursor-pointer transition-all ${
                  isVisible
                    ? cls.color
                    : 'bg-white/[0.01] border-white/5 text-slate-500 opacity-60 hover:opacity-100'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${cls.badge}`} />
                <span>{cls.label}</span>
                <span className="px-1.5 py-0.2 rounded bg-white/10 text-[10px] text-slate-300">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Action Controls: Simulate Scan, Reset, Copy */}
        <div className="flex items-center gap-2">
          <button
            onClick={simulateRescan}
            disabled={isScanning}
            className="px-3 py-1.5 rounded-lg border border-white/10 hover:border-cyan-400 bg-white/[0.02] hover:bg-cyan-950/30 font-mono text-xs text-slate-300 hover:text-cyan-200 transition-colors cursor-pointer flex items-center gap-1.5"
            title="Simulate analysis pipeline run"
          >
            <Scan className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin text-cyan-400' : 'text-slate-400'}`} />
            <span>{isScanning ? 'Scanning...' : 'Re-Run Model'}</span>
          </button>

          <button
            onClick={handleReset}
            className="px-2.5 py-1.5 rounded-lg border border-white/10 hover:border-white/20 bg-white/[0.02] text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Reset filters and selection"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleCopyJson}
            className="px-3 py-1.5 rounded-lg border border-white/10 hover:border-cyan-400/50 bg-cyan-950/30 text-cyan-300 hover:text-white font-mono text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">COPIED JSON</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>COPY JSON</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Workspace Area (Visual / JSON / Split) */}
      <div className="p-4 sm:p-6 bg-[#04060c]">
        {/* Loading Scan State */}
        {isScanning ? (
          <div className="w-full h-[460px] rounded-xl border border-cyan-500/30 bg-[#050810] flex flex-col items-center justify-center p-8 space-y-4">
            <div className="relative w-20 h-20 rounded-full border border-cyan-500/20 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 animate-spin" />
              <Scan className="w-8 h-8 text-cyan-400 animate-pulse" />
            </div>
            <div className="text-center space-y-1">
              <div className="font-mono text-sm text-cyan-300 font-semibold">
                EXTRACTING VECTOR BLUEPRINT PRIMITIVES...
              </div>
              <div className="font-mono text-xs text-slate-500">
                Parsing CAD topology, polygon boundaries, and semantic annotations
              </div>
            </div>
          </div>
        ) : (
          <div
            className={`grid gap-6 ${
              activeTab === 'split'
                ? 'grid-cols-1 lg:grid-cols-12'
                : 'grid-cols-1'
            }`}
          >
            {/* Visual CAD Canvas Section */}
            {(activeTab === 'visual' || activeTab === 'split') && (
              <div
                className={`flex flex-col space-y-4 ${
                  activeTab === 'split' ? 'lg:col-span-7' : 'w-full'
                }`}
              >
                <div className="relative">
                  <FloorplanViewer
                    sample={currentSample}
                    visibleClasses={visibleClasses}
                    selectedDetection={selectedDetection}
                    hoveredDetection={hoveredDetection}
                    onSelectDetection={setSelectedDetection}
                    onHoverDetection={setHoveredDetection}
                    showAllOverlays={showAllOverlays}
                  />
                </div>

                {/* Selected Detection Property Inspector Card */}
                <div className="p-4 rounded-xl border border-white/10 bg-[#070b14] space-y-3">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                    <span className="font-mono text-xs text-cyan-400 tracking-wider flex items-center gap-1.5 uppercase">
                      <FileSpreadsheet className="w-4 h-4" />
                      PROPERTY INSPECTOR
                    </span>
                    {selectedDetection ? (
                      <button
                        onClick={() => setSelectedDetection(null)}
                        className="text-[11px] font-mono text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
                      >
                        CLEAR SELECTION
                      </button>
                    ) : (
                      <span className="text-[11px] font-mono text-slate-500">
                        Click any element in the blueprint to inspect
                      </span>
                    )}
                  </div>

                  {selectedDetection ? (
                    <div className="space-y-3 text-xs font-mono">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 uppercase font-semibold">
                            {selectedDetection.classType}
                          </span>
                          <span className="text-white font-semibold text-sm">
                            {selectedDetection.label}
                          </span>
                        </div>
                        {selectedDetection.confidence && (
                          <span className="text-emerald-400 font-semibold">
                            {(selectedDetection.confidence * 100).toFixed(1)}% CONFIDENCE
                          </span>
                        )}
                      </div>

                      {/* Coordinates and Properties Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/[0.04]">
                        <div className="p-2 rounded bg-black/40 border border-white/5">
                          <span className="text-slate-500 text-[10px] block">BOUNDS (X, Y)</span>
                          <span className="text-slate-200">
                            {selectedDetection.bbox.x}, {selectedDetection.bbox.y}
                          </span>
                        </div>
                        <div className="p-2 rounded bg-black/40 border border-white/5">
                          <span className="text-slate-500 text-[10px] block">BOUNDS (W x H)</span>
                          <span className="text-slate-200">
                            {selectedDetection.bbox.width} x {selectedDetection.bbox.height}
                          </span>
                        </div>
                        {Object.entries(selectedDetection.properties).map(([key, val]) => (
                          <div key={key} className="p-2 rounded bg-black/40 border border-white/5">
                            <span className="text-slate-500 text-[10px] uppercase block truncate">
                              {key.replace(/([A-Z])/g, ' $1')}
                            </span>
                            <span className="text-cyan-300 truncate block">{String(val)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="py-4 text-center font-mono text-xs text-slate-500">
                      Hover over any wall, door, window, or room zone to preview; click to pin telemetry metadata.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Structured JSON Inspector Section */}
            {(activeTab === 'json' || activeTab === 'split') && (
              <div
                className={`flex flex-col space-y-3 ${
                  activeTab === 'split' ? 'lg:col-span-5' : 'w-full'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs text-slate-400 pb-1">
                  <span className="flex items-center gap-1.5 text-cyan-400">
                    <Code2 className="w-4 h-4" />
                    <span>STRUCTURED_PAYLOAD.JSON</span>
                  </span>
                  <span>{synchronizedDetections.length} objects serialized</span>
                </div>

                <div className="relative w-full h-[540px] rounded-xl border border-white/10 bg-[#030509] overflow-hidden flex flex-col font-mono text-xs">
                  {/* Top JSON Terminal Bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#070b13] border-b border-white/[0.06]">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400/80" />
                      <span className="text-slate-400 text-[11px]">
                        OUTPUT BUFFER // UTF-8 SYNCHRONIZED
                      </span>
                    </div>

                    <button
                      onClick={handleCopyJson}
                      className="px-2 py-1 rounded border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 text-[10px] flex items-center gap-1 cursor-pointer"
                    >
                      {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  {/* JSON Code Viewer with Scrollbar */}
                  <div className="flex-1 overflow-auto p-4 text-slate-300 leading-relaxed font-mono select-text">
                    <pre className="text-[11px]">
                      {JSON.stringify(jsonPayload, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Telemetry Banner */}
      <div className="px-4 sm:px-6 py-3 border-t border-white/[0.06] bg-[#030508] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>VISUAL OVERLAYS &amp; JSON SCHEMA REMAIN 100% SYNCHRONIZED</span>
        </div>
        <div className="flex items-center gap-3">
          <span>PARSED VIA HIGH-PRECISION DETR/YOLO + CAD POLYGON ENGINE</span>
          <span className="text-slate-700">•</span>
          <span className="text-cyan-400">STATUS: VERIFIED</span>
        </div>
      </div>
    </div>
  );
};