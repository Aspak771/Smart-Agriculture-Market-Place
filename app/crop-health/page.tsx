import React from 'react';
import { farmRepository } from '@/lib/db/repository';
import {
  HeartPulse,
  Activity,
  Layers,
  Sparkles,
  Droplets,
  Thermometer,
  Sprout,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';

export const revalidate = 0;

export default async function CropHealthPage() {
  const analyses = await farmRepository.getCropHealthAnalyses();

  const getStressBadge = (level: string) => {
    switch (level) {
      case 'Low':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'High':
      default:
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
              SPECTRAL CANOPY DIAGNOSTICS
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            AI Crop Health & Stress Indices
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Normalized Difference Vegetation Index (NDVI), canopy hydration, and thermal stress detection
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="px-3 py-1.5 rounded-full bg-slate-900 border border-white/8 text-slate-300 text-xs font-mono">
            AI ANALYSIS: SIMULATED ML MODEL
          </span>
        </div>
      </div>

      {/* Crop Health Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {analyses.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 hover:border-emerald-500/30 transition-all space-y-4"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">
                  {item.fieldName}
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{item.cropName}</h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 uppercase font-mono block">Health Index</span>
                <span className="text-2xl font-mono font-extrabold text-emerald-400">
                  {item.healthScore}%
                </span>
              </div>
            </div>

            {/* Simulated NDVI Visual Indicator */}
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-white/6 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono text-[11px] uppercase">NDVI Reflectance</span>
                <span className="font-mono font-bold text-emerald-400 text-sm">
                  {item.vegetationIndex} <span className="text-slate-500 text-xs font-normal">/ 1.0</span>
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 via-emerald-500 to-emerald-400 rounded-full"
                  style={{ width: `${item.vegetationIndex * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                <span>0.0 (Barren)</span>
                <span>0.5 (Moderate)</span>
                <span>1.0 (Dense Vigor)</span>
              </div>
            </div>

            {/* 4 Multi-Stress Matrix */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/6 flex items-center justify-between">
                <span className="text-slate-400">Water Stress:</span>
                <span className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border ${getStressBadge(item.waterStress)}`}>
                  {item.waterStress}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/6 flex items-center justify-between">
                <span className="text-slate-400">Nutrient Stress:</span>
                <span className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border ${getStressBadge(item.nutrientStress)}`}>
                  {item.nutrientStress}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/6 flex items-center justify-between">
                <span className="text-slate-400">Heat Stress:</span>
                <span className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border ${getStressBadge(item.heatStress)}`}>
                  {item.heatStress}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/6 flex items-center justify-between">
                <span className="text-slate-400">Disease Risk:</span>
                <span className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border ${getStressBadge(item.diseaseRisk)}`}>
                  {item.diseaseRisk}
                </span>
              </div>
            </div>

            {/* Diagnostic Summary */}
            <div className="p-3 rounded-xl bg-slate-900/90 border border-white/6 text-xs text-slate-300 leading-relaxed">
              <p>{item.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
