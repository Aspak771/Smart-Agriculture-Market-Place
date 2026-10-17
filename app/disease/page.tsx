import React from 'react';
import { farmRepository } from '@/lib/db/repository';
import {
  Bug,
  ShieldAlert,
  AlertTriangle,
  Sparkles,
  Calendar,
  Layers,
  Sprout,
  Activity,
  CheckCircle2,
} from 'lucide-react';

export const revalidate = 0;

export default async function DiseasePage() {
  const diseases = await farmRepository.getDiseasePredictions();
  const pests = await farmRepository.getPestPredictions();

  const getSeverityClass = (sev: string) => {
    switch (sev) {
      case 'CRITICAL':
      case 'HIGH':
        return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
      case 'MEDIUM':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      default:
        return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono font-semibold">
              PATHOLOGY & ENTOMOLOGY
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Predictive Disease & Pest Early-Warning Engine
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Epidemiological risk modeling correlating temperature, relative humidity duration, and regional vector traps
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="px-3 py-1.5 rounded-full bg-slate-900 border border-white/8 text-slate-400 text-xs font-mono">
            PREDICTIONS: SIMULATED FORECAST
          </span>
        </div>
      </div>

      {/* Disease Predictions Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-white font-bold text-base">
          <ShieldAlert className="w-5 h-5 text-rose-400" />
          <span>Fungal & Bacterial Spore Inoculum Threats</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {diseases.map((d) => (
            <div
              key={d.id}
              className="p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 hover:border-rose-500/30 transition-all space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${getSeverityClass(d.severity)}`}>
                      {d.severity} SEVERITY
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{d.pathogenType} Pathogen</span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1.5">{d.diseaseName}</h3>
                  <p className="text-xs text-slate-400">
                    Host: {d.cropName} • Location: {d.fieldName}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Probability</span>
                  <span className="text-2xl font-mono font-extrabold text-rose-400">
                    {d.probability}%
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-rose-500/20 text-xs space-y-1">
                <span className="text-rose-300 font-bold uppercase font-mono text-[10px] block">
                  Prescribed Agronomic Countermeasure
                </span>
                <p className="text-slate-300 leading-relaxed">{d.recommendedAction}</p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/6 text-[11px] text-slate-500 font-mono">
                <span>Affected Area: ~{d.affectedAreaPct}% of parcel</span>
                <span>Detected: {new Date(d.detectedDate).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pest Predictions Section */}
      <div className="space-y-4 pt-4 border-t border-white/8">
        <div className="flex items-center gap-2 text-white font-bold text-base">
          <Bug className="w-5 h-5 text-amber-400" />
          <span>Arthropod & Insect Vector Flight Pressures</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {pests.map((p) => (
            <div
              key={p.id}
              className="p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 hover:border-amber-500/30 transition-all space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${getSeverityClass(p.severity)}`}>
                      {p.severity} RISK
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1.5">{p.pestName}</h3>
                  <p className="text-xs text-slate-400">
                    Target Crop: {p.cropName} • {p.fieldName}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Infestation Index</span>
                  <span className="text-2xl font-mono font-extrabold text-amber-400">
                    {p.probability}%
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-amber-500/20 text-xs space-y-1">
                <span className="text-amber-300 font-bold uppercase font-mono text-[10px] block">
                  Integrated Pest Management (IPM) Protocol
                </span>
                <p className="text-slate-300 leading-relaxed">{p.recommendedAction}</p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/6 text-[11px] text-slate-500 font-mono">
                <span>Trapping Status: {p.riskLevel}</span>
                <span>Scouted: {new Date(p.detectedDate).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
