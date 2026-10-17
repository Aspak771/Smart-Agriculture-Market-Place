'use client';

import React, { useState } from 'react';
import { Field, Device } from '@/lib/types';
import { MapPin, Droplets, Layers, Shield, Cpu, Activity, Info } from 'lucide-react';
import Link from 'next/link';

interface FarmMapProps {
  fields: Field[];
  devices: Device[];
  onSelectField?: (field: Field) => void;
}

export default function FarmMap({ fields, devices, onSelectField }: FarmMapProps) {
  const [selectedField, setSelectedField] = useState<Field | null>(fields[0] || null);
  const [hoveredField, setHoveredField] = useState<Field | null>(null);

  // Field spatial coordinates for SVG canvas representation (800x480 grid)
  const fieldPolygons: Record<string, { points: string; center: [number, number]; label: string }> = {
    'field-01': { points: '60,60 340,60 320,220 70,210', center: [190, 135], label: 'A1: Wheat' },
    'field-02': { points: '360,60 740,60 720,240 340,230', center: [530, 145], label: 'B2: Sweet Corn' },
    'field-03': { points: '70,230 250,240 240,420 80,410', center: [160, 325], label: 'C3: Greenhouses' },
    'field-04': { points: '270,250 490,250 480,430 260,420', center: [375, 335], label: 'D4: Soybeans' },
    'field-05': { points: '510,260 730,260 710,430 500,430', center: [610, 345], label: 'E5: Alfalfa' },
  };

  const handleFieldClick = (field: Field) => {
    setSelectedField(field);
    if (onSelectField) onSelectField(field);
  };

  return (
    <div className="p-5 rounded-2xl bg-[#111827]/80 backdrop-blur-md border border-white/8 space-y-4">
      {/* Map Header & Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Farm Spatial Geospatial Overview
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time multi-spectral parcel mapping, IoT telemetry nodes & irrigation zones
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 border border-emerald-400" />
            <span>Optimal (45-70%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 border border-amber-400" />
            <span>Low Moisture (&lt;45%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 pulse-online" />
            <span>IoT Sensor Node</span>
          </div>
        </div>
      </div>

      {/* SVG Canvas Map Area */}
      <div className="relative w-full h-80 sm:h-96 rounded-xl bg-[#090d15] border border-white/6 overflow-hidden flex items-center justify-center">
        {/* Subtle grid background */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle, #334155 1px, transparent 1px), linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        <svg viewBox="0 0 800 480" className="w-full h-full object-contain select-none">
          <defs>
            {/* Field Fill Gradients */}
            <linearGradient id="gradOptimal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#065f46" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="gradWarning" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#92400e" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#b45309" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="gradSelected" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.4" />
            </linearGradient>

            {/* Irrigation pipeline pattern */}
            <pattern id="irrigationLines" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 0,10 L 20,10 M 10,0 L 10,20" fill="none" stroke="#0ea5e9" strokeWidth="0.5" strokeOpacity="0.3" />
            </pattern>
          </defs>

          {/* Farm boundary fence line */}
          <rect
            x="40"
            y="40"
            width="720"
            height="410"
            rx="16"
            fill="none"
            stroke="#10b981"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            opacity="0.4"
          />

          {/* Field Polygons */}
          {fields.slice(0, 5).map((field) => {
            const polygon = fieldPolygons[field.id] || {
              points: '100,100 200,100 200,200 100,200',
              center: [150, 150],
              label: field.name,
            };
            const isSelected = selectedField?.id === field.id;
            const isHovered = hoveredField?.id === field.id;
            const isOptimal = field.soilMoisturePct >= 45;

            return (
              <g
                key={field.id}
                className="cursor-pointer transition-all duration-200"
                onClick={() => handleFieldClick(field)}
                onMouseEnter={() => setHoveredField(field)}
                onMouseLeave={() => setHoveredField(null)}
              >
                <polygon
                  points={polygon.points}
                  fill={
                    isSelected
                      ? 'url(#gradSelected)'
                      : isOptimal
                      ? 'url(#gradOptimal)'
                      : 'url(#gradWarning)'
                  }
                  stroke={isSelected ? '#34d399' : isHovered ? '#10b981' : isOptimal ? '#059669' : '#d97706'}
                  strokeWidth={isSelected ? '2.5' : isHovered ? '2' : '1.2'}
                  className="transition-colors duration-150"
                />

                {/* Field Center Tag */}
                <foreignObject
                  x={polygon.center[0] - 60}
                  y={polygon.center[1] - 25}
                  width="120"
                  height="55"
                  className="pointer-events-none"
                >
                  <div className="flex flex-col items-center justify-center text-center">
                    <span className="text-[11px] font-bold text-white tracking-tight drop-shadow-md">
                      {polygon.label}
                    </span>
                    <div className="flex items-center gap-1 mt-0.5 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-[10px] font-mono font-medium">
                      <Droplets className="w-3 h-3 text-cyan-400" />
                      <span className={isOptimal ? 'text-emerald-300' : 'text-amber-300'}>
                        {field.soilMoisturePct}%
                      </span>
                    </div>
                  </div>
                </foreignObject>
              </g>
            );
          })}

          {/* IoT Sensor Markers scattered across fields */}
          <g>
            {/* Sensor A1 */}
            <circle cx="150" cy="110" r="5" fill="#06b6d4" className="pulse-online" />
            <circle cx="150" cy="110" r="10" fill="none" stroke="#06b6d4" strokeWidth="0.8" opacity="0.6" />

            {/* Sensor B2 */}
            <circle cx="480" cy="120" r="5" fill="#06b6d4" className="pulse-online" />

            {/* Sensor C3 */}
            <circle cx="180" cy="350" r="5" fill="#06b6d4" className="pulse-online" />

            {/* Sensor D4 */}
            <circle cx="360" cy="310" r="5" fill="#06b6d4" className="pulse-online" />

            {/* Warning Sensor E5 */}
            <circle cx="620" cy="330" r="5" fill="#f59e0b" className="pulse-online" />
            <circle cx="620" cy="330" r="11" fill="none" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 2" />
          </g>
        </svg>

        {/* Selected Field Quick Inspector Card (Overlay) */}
        {selectedField && (
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:w-80 p-3.5 rounded-xl bg-[#0d131f]/95 backdrop-blur-md border border-emerald-500/30 shadow-2xl z-10 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-400 tracking-wider">
                  Inspecting Parcel
                </span>
                <h4 className="text-sm font-bold text-white">{selectedField.name}</h4>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold border border-emerald-500/20">
                Score: {selectedField.healthScore}%
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 my-2.5 text-center text-xs">
              <div className="p-2 rounded-lg bg-slate-900/80 border border-white/6">
                <span className="text-[10px] text-slate-400 block">Crop</span>
                <span className="font-semibold text-white truncate block">
                  {selectedField.currentCropName || 'Wheat'}
                </span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900/80 border border-white/6">
                <span className="text-[10px] text-slate-400 block">Moisture</span>
                <span className="font-semibold text-cyan-400 font-mono">
                  {selectedField.soilMoisturePct}%
                </span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900/80 border border-white/6">
                <span className="text-[10px] text-slate-400 block">Area</span>
                <span className="font-semibold text-slate-200 font-mono">
                  {selectedField.area} ac
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/8 text-xs">
              <span className="text-slate-400">Soil: {selectedField.soilType}</span>
              <Link
                href={`/fields`}
                className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
              >
                <span>Full Diagnostics</span>
                <Info className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
