import React from 'react';
import { farmRepository } from '@/lib/db/repository';
import {
  FlaskConical,
  Sprout,
  HeartPulse,
  Sparkles,
  Layers,
  Thermometer,
  Droplets,
  Activity,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export const revalidate = 0;

export default async function SoilHealthPage() {
  const records = await farmRepository.getSoilHealthRecords();

  const getScoreBadge = (category: string) => {
    switch (category) {
      case 'Excellent':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'Good':
        return 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30';
      case 'Moderate':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      case 'Poor':
      case 'Critical':
      default:
        return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
              EDAPHIC QUALITY
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Soil Health, NPK Chemistry & Organic Carbon
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Spectrophotometric laboratory profiles, electrical conductivity (EC), and amendment prescriptions
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-right">
            <span className="text-[10px] text-emerald-400 block uppercase font-mono">Mean Soil Score</span>
            <span className="text-base font-bold text-emerald-400 font-mono">88.3 / 100</span>
          </div>
        </div>
      </div>

      {/* Field Soil Health Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {records.map((rec) => (
          <div
            key={rec.fieldId}
            className="p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 hover:border-emerald-500/30 transition-all space-y-4"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${getScoreBadge(rec.category)}`}>
                    {rec.category.toUpperCase()}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Sample Depth: {rec.depthCm} cm</span>
                </div>
                <h3 className="text-lg font-bold text-white mt-1">{rec.fieldName}</h3>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 uppercase font-mono block">Soil Health Index</span>
                <span className="text-2xl font-mono font-extrabold text-emerald-400">
                  {rec.healthScore} <span className="text-xs font-normal text-slate-500">/ 100</span>
                </span>
              </div>
            </div>

            {/* Core Edaphic Matrix Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-slate-900/70 border border-white/6">
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Nitrogen (N)</span>
                <span className="font-mono font-bold text-white text-xs mt-0.5 block">{rec.nitrogen} mg/kg</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/70 border border-white/6">
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Phosphorus (P)</span>
                <span
                  className={`font-mono font-bold text-xs mt-0.5 block ${
                    rec.phosphorus < 30 ? 'text-amber-400' : 'text-emerald-400'
                  }`}
                >
                  {rec.phosphorus} mg/kg
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/70 border border-white/6">
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Potassium (K)</span>
                <span className="font-mono font-bold text-white text-xs mt-0.5 block">{rec.potassium} mg/kg</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/70 border border-white/6">
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Soil pH</span>
                <span className="font-mono font-bold text-emerald-400 text-xs mt-0.5 block">{rec.ph}</span>
              </div>
            </div>

            {/* Secondary Indices: Organic Matter, Moisture, EC */}
            <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
              <div className="p-2 rounded-lg bg-slate-900/50 border border-white/6">
                <span className="text-[10px] text-slate-400 block">Organic Matter</span>
                <span className="font-mono font-bold text-slate-200 mt-0.5 block">{rec.organicMatter}%</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900/50 border border-white/6">
                <span className="text-[10px] text-slate-400 block">Salinity (EC)</span>
                <span className="font-mono font-bold text-cyan-400 mt-0.5 block">{rec.electricalCond} dS/m</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900/50 border border-white/6">
                <span className="text-[10px] text-slate-400 block">Soil Temp</span>
                <span className="font-mono font-bold text-slate-200 mt-0.5 block">{rec.temperature}°C</span>
              </div>
            </div>

            {/* AI Amendment Recommendations */}
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-emerald-500/20 text-xs space-y-1.5">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold font-mono text-[11px] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Agronomic Soil Prescription</span>
              </div>
              {rec.recommendations.map((item, idx) => (
                <p key={idx} className="text-slate-300 leading-relaxed pl-2 border-l border-emerald-500/40">
                  {item}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
