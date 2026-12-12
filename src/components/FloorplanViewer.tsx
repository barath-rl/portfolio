import React from 'react';
import type { FloorplanSample, FloorplanDetection, FloorplanElementClass } from '../types';

interface FloorplanViewerProps {
  sample: FloorplanSample;
  visibleClasses: Set<FloorplanElementClass>;
  selectedDetection: FloorplanDetection | null;
  hoveredDetection: FloorplanDetection | null;
  onSelectDetection: (detection: FloorplanDetection | null) => void;
  onHoverDetection: (detection: FloorplanDetection | null) => void;
  showAllOverlays: boolean;
}

const CLASS_COLORS: Record<FloorplanElementClass, { stroke: string; fill: string; text: string; bg: string }> = {
  wall: { stroke: '#06b6d4', fill: 'rgba(6, 182, 212, 0.20)', text: '#22d3ee', bg: 'rgba(6, 182, 212, 0.15)' },
  door: { stroke: '#10b981', fill: 'rgba(16, 185, 129, 0.22)', text: '#34d399', bg: 'rgba(16, 185, 129, 0.15)' },
  window: { stroke: '#f59e0b', fill: 'rgba(245, 158, 11, 0.25)', text: '#fbbf24', bg: 'rgba(245, 158, 11, 0.15)' },
  room: { stroke: '#a855f7', fill: 'rgba(168, 85, 247, 0.14)', text: '#c084fc', bg: 'rgba(168, 85, 247, 0.12)' },
  dimension: { stroke: '#f43f5e', fill: 'rgba(244, 63, 94, 0.18)', text: '#fb7185', bg: 'rgba(244, 63, 94, 0.15)' },
};

export const FloorplanViewer: React.FC<FloorplanViewerProps> = ({
  sample,
  visibleClasses,
  selectedDetection,
  hoveredDetection,
  onSelectDetection,
  onHoverDetection,
  showAllOverlays,
}) => {
  const filteredDetections = sample.detections.filter(
    (d) => showAllOverlays && visibleClasses.has(d.classType)
  );

  return (
    <div className="relative w-full aspect-[4/3] max-h-[580px] bg-[#05080f] rounded-xl border border-white/10 overflow-hidden select-none flex items-center justify-center">
      {/* Precision CAD grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(to right, rgba(6, 182, 212, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(6, 182, 212, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px, 20px 20px, 100px 100px, 100px 100px',
        }}
      />

      {/* SVG Blueprint Engine */}
      <svg
        viewBox={`0 0 ${sample.viewBox.width} ${sample.viewBox.height}`}
        className="w-full h-full relative z-10 transition-transform duration-200"
        aria-label={`Architectural blueprint of ${sample.name}`}
      >
        <defs>
          {/* Blueprint wall hatch pattern */}
          <pattern id="wallHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#1e293b" strokeWidth="1.5" />
          </pattern>

          {/* Glowing filter for selected detection */}
          <filter id="selectionGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ================= BASE ARCHITECTURAL DRAWING (CAD LAYER) ================= */}
        <g id="base-drawing" className="opacity-90">
          {/* Outer Building Concrete Footprint */}
          <rect
            x="60"
            y="60"
            width="680"
            height="500"
            fill="url(#wallHatch)"
            stroke="#334155"
            strokeWidth="2"
          />

          {/* Internal Living Space Cutouts */}
          <rect x="80" y="80" width="340" height="260" fill="#070c17" stroke="#1e293b" strokeWidth="1" />
          <rect x="440" y="80" width="280" height="260" fill="#070c17" stroke="#1e293b" strokeWidth="1" />
          <rect x="80" y="360" width="220" height="180" fill="#070c17" stroke="#1e293b" strokeWidth="1" />
          <rect x="320" y="360" width="240" height="180" fill="#070c17" stroke="#1e293b" strokeWidth="1" />
          <rect x="580" y="360" width="140" height="180" fill="#070c17" stroke="#1e293b" strokeWidth="1" />

          {/* Architectural Interior Walls (Double Line CAD Representation) */}
          {/* Vertical Living / Master Divider */}
          <path d="M 420 80 L 420 340 M 436 80 L 436 340" stroke="#475569" strokeWidth="1.5" />
          {/* Horizontal Corridor Divider */}
          <path d="M 80 340 L 720 340 M 80 356 L 720 356" stroke="#475569" strokeWidth="1.5" />
          {/* Kitchen / Bed 2 Divider */}
          <path d="M 300 356 L 300 540 M 316 356 L 316 540" stroke="#475569" strokeWidth="1.5" />
          {/* Bed 2 / Bath Divider */}
          <path d="M 560 356 L 560 540 M 576 356 L 576 540" stroke="#475569" strokeWidth="1.5" />

          {/* Architectural CAD Door Swings */}
          {/* Door 1: Entrance */}
          <g transform="translate(60, 180)">
            <line x1="0" y1="0" x2="48" y2="0" stroke="#64748b" strokeWidth="1.5" />
            <path d="M 48 0 A 48 48 0 0 1 0 48" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
          </g>
          {/* Door 2: Master Bed */}
          <g transform="translate(436, 280)">
            <line x1="0" y1="0" x2="0" y2="44" stroke="#64748b" strokeWidth="1.5" />
            <path d="M 0 44 A 44 44 0 0 1 44 0" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
          </g>
          {/* Door 3: Bed 2 */}
          <g transform="translate(330, 356)">
            <line x1="0" y1="0" x2="40" y2="0" stroke="#64748b" strokeWidth="1.5" />
            <path d="M 40 0 A 40 40 0 0 1 0 40" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
          </g>
          {/* Door 4: Bath */}
          <g transform="translate(580, 356)">
            <line x1="0" y1="0" x2="40" y2="0" stroke="#64748b" strokeWidth="1.5" />
            <path d="M 40 0 A 40 40 0 0 1 0 40" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
          </g>
          {/* Door 5: Sliding Balcony */}
          <g transform="translate(220, 60)">
            <line x1="0" y1="5" x2="40" y2="5" stroke="#94a3b8" strokeWidth="2" />
            <line x1="32" y1="15" x2="72" y2="15" stroke="#94a3b8" strokeWidth="2" />
          </g>

          {/* Architectural Window Openings (Triple Glass Lines) */}
          <g transform="translate(540, 60)">
            <line x1="0" y1="2" x2="100" y2="2" stroke="#64748b" strokeWidth="1" />
            <line x1="0" y1="10" x2="100" y2="10" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="0" y1="18" x2="100" y2="18" stroke="#64748b" strokeWidth="1" />
          </g>
          <g transform="translate(720, 160)">
            <line x1="2" y1="0" x2="2" y2="110" stroke="#64748b" strokeWidth="1" />
            <line x1="10" y1="0" x2="10" y2="110" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="18" y1="0" x2="18" y2="110" stroke="#64748b" strokeWidth="1" />
          </g>
          <g transform="translate(400, 540)">
            <line x1="0" y1="2" x2="80" y2="2" stroke="#64748b" strokeWidth="1" />
            <line x1="0" y1="10" x2="80" y2="10" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="0" y1="18" x2="80" y2="18" stroke="#64748b" strokeWidth="1" />
          </g>

          {/* CAD Architectural Room Text Labels */}
          <g className="font-mono font-medium text-[11px] fill-slate-400 select-none">
            <text x="250" y="200" textAnchor="middle" fill="#94a3b8">LIVING &amp; DINING</text>
            <text x="250" y="216" textAnchor="middle" fill="#475569" fontSize="9">350 SQ FT</text>

            <text x="580" y="200" textAnchor="middle" fill="#94a3b8">MASTER BEDROOM</text>
            <text x="580" y="216" textAnchor="middle" fill="#475569" fontSize="9">220 SQ FT</text>

            <text x="190" y="450" textAnchor="middle" fill="#94a3b8">KITCHEN</text>
            <text x="190" y="466" textAnchor="middle" fill="#475569" fontSize="9">140 SQ FT</text>

            <text x="440" y="450" textAnchor="middle" fill="#94a3b8">BEDROOM 02</text>
            <text x="440" y="466" textAnchor="middle" fill="#475569" fontSize="9">170 SQ FT</text>

            <text x="650" y="450" textAnchor="middle" fill="#94a3b8">BATH</text>
            <text x="650" y="466" textAnchor="middle" fill="#475569" fontSize="9">85 SQ FT</text>
          </g>

          {/* Architectural Dimension Ticks */}
          <g stroke="#64748b" strokeWidth="1" className="text-[10px] font-mono fill-slate-400">
            {/* Top frontage dimension */}
            <line x1="60" y1="40" x2="740" y2="40" stroke="#475569" />
            <line x1="60" y1="32" x2="60" y2="48" stroke="#475569" />
            <line x1="740" y1="32" x2="740" y2="48" stroke="#475569" />
            <text x="400" y="34" textAnchor="middle" fill="#94a3b8">34'-0" [10.36m]</text>

            {/* Left side depth dimension */}
            <line x1="38" y1="60" x2="38" y2="560" stroke="#475569" />
            <line x1="30" y1="60" x2="46" y2="60" stroke="#475569" />
            <line x1="30" y1="560" x2="46" y2="560" stroke="#475569" />
            <text x="32" y="315" textAnchor="middle" transform="rotate(-90 32 315)" fill="#94a3b8">26'-0" [7.92m]</text>
          </g>
        </g>

        {/* ================= AI DETECTION OVERLAYS LAYER ================= */}
        {showAllOverlays && (
          <g id="ai-detections-layer">
            {filteredDetections.map((det) => {
              const isSelected = selectedDetection?.id === det.id;
              const isHovered = hoveredDetection?.id === det.id;
              const color = CLASS_COLORS[det.classType];
              const bbox = det.bbox;

              return (
                <g
                  key={det.id}
                  onClick={() => onSelectDetection(isSelected ? null : det)}
                  onMouseEnter={() => onHoverDetection(det)}
                  onMouseLeave={() => onHoverDetection(null)}
                  className="cursor-pointer transition-all duration-150"
                  tabIndex={0}
                  role="button"
                  aria-label={`${det.label} (${det.classType})`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectDetection(isSelected ? null : det);
                    }
                  }}
                >
                  {/* Bounding Box / Spatial Region */}
                  <rect
                    x={bbox.x}
                    y={bbox.y}
                    width={bbox.width}
                    height={bbox.height}
                    fill={isSelected ? color.fill : isHovered ? color.bg : 'transparent'}
                    stroke={color.stroke}
                    strokeWidth={isSelected ? 2.5 : isHovered ? 2 : 1.25}
                    strokeDasharray={det.classType === 'room' ? '4 2' : 'none'}
                    filter={isSelected ? 'url(#selectionGlow)' : undefined}
                    className="transition-colors"
                  />

                  {/* Corner Accent Handles for Active Selection */}
                  {(isSelected || isHovered) && (
                    <>
                      <rect x={bbox.x - 3} y={bbox.y - 3} width="6" height="6" fill={color.stroke} />
                      <rect x={bbox.x + bbox.width - 3} y={bbox.y - 3} width="6" height="6" fill={color.stroke} />
                      <rect x={bbox.x - 3} y={bbox.y + bbox.height - 3} width="6" height="6" fill={color.stroke} />
                      <rect x={bbox.x + bbox.width - 3} y={bbox.y + bbox.height - 3} width="6" height="6" fill={color.stroke} />

                      {/* Small Overlay Label Tag */}
                      <g transform={`translate(${bbox.x}, ${Math.max(16, bbox.y - 8)})`}>
                        <rect
                          x="0"
                          y="-14"
                          width={Math.min(180, Math.max(90, det.label.length * 6.5 + 45))}
                          height="18"
                          rx="3"
                          fill="#090d16"
                          stroke={color.stroke}
                          strokeWidth="1"
                        />
                        <text
                          x="6"
                          y="-2"
                          fontFamily="monospace"
                          fontSize="9"
                          fontWeight="bold"
                          fill={color.text}
                        >
                          {det.classType.toUpperCase()} {det.confidence ? `${Math.round(det.confidence * 100)}%` : ''}
                        </text>
                      </g>
                    </>
                  )}
                </g>
              );
            })}
          </g>
        )}
      </svg>

      {/* Floating Viewport Status Overlay */}
      <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-[#080d17]/85 border border-white/10 backdrop-blur-md font-mono text-[11px] text-slate-300 flex items-center gap-2 pointer-events-none z-20">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        <span>{sample.code}</span>
        <span className="text-slate-600">•</span>
        <span className="text-slate-400">{sample.scale}</span>
      </div>

      <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-[#080d17]/85 border border-white/10 backdrop-blur-md font-mono text-[10px] text-slate-400 flex items-center gap-2 pointer-events-none z-20">
        <span>OVERLAYS: {showAllOverlays ? `${filteredDetections.length} ACTIVE` : 'MUTED'}</span>
      </div>
    </div>
  );
};