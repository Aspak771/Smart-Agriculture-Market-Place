'use client';

import React from 'react';
import Link from 'next/link';
import {
  Sprout,
  Calendar,
  HeartPulse,
  Droplets,
  CloudSun,
  CheckCircle2,
  Clock,
  ArrowRight,
} from 'lucide-react';

export default function CropMonitoringPage() {
  const CROPS_MONITORED = [
    {
      id: 'c-1',
      name: 'Hybrid Red Tomatoes (Arka Rakshak)',
      field: 'Field Block A - West Terraces',
      plantingDate: '15 July 2026',
      stage: 'Fruit Development',
      progressPct: 78,
      healthStatus: 'Optimal (94% Canopy Vigor)',
      soilCondition: 'Moisture 62% • pH 6.7 • NPK Balanced',
      weatherCondition: '28°C • Rain front arriving Friday',
      expectedHarvest: '18 September 2026',
      currentStageIdx: 3,
    },
    {
      id: 'c-2',
      name: 'Ooty Sweet Red Carrots',
      field: 'Field Block B2 - Highland Plot',
      plantingDate: '01 August 2026',
      stage: 'Vegetative',
      progressPct: 52,
      healthStatus: 'Good (88% Root Expansion)',
      soilCondition: 'Moisture 44% (Slightly Dry) • pH 6.9',
      weatherCondition: '26°C • Humid',
      expectedHarvest: '24 September 2026',
      currentStageIdx: 1,
    },
    {
      id: 'c-3',
      name: 'Sahyadri Red Onions',
      field: 'Field Block C - South Flat',
      plantingDate: '10 June 2026',
      stage: 'Harvest Ready',
      progressPct: 100,
      healthStatus: 'Cured & Mature',
      soilCondition: 'Moisture 38% (Pre-harvest drying)',
      weatherCondition: 'Dry Sun',
      expectedHarvest: 'Ongoing Harvest Today',
      currentStageIdx: 4,
    },
  ];

  const STAGES = ['Seedling', 'Vegetative', 'Flowering', 'Fruit Development', 'Harvest'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Active Crop Health & Progression Monitoring
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Stage-by-stage agronomic tracking from seedling establishment to harvest dispatch.
          </p>
        </div>

        <Link
          href="/farmer/crop-calendar"
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold shadow-xs transition-colors"
        >
          View Seasonal Crop Calendar
        </Link>
      </div>

      <div className="space-y-6">
        {CROPS_MONITORED.map((crop) => (
          <div
            key={crop.id}
            className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-mono uppercase bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
                  {crop.field}
                </span>
                <h2 className="text-xl font-black text-slate-900 mt-1">{crop.name}</h2>
                <div className="text-xs text-slate-400 font-mono mt-0.5 flex items-center gap-3">
                  <span>Planted: {crop.plantingDate}</span>
                  <span>•</span>
                  <span>Expected Harvest: <strong className="text-emerald-700">{crop.expectedHarvest}</strong></span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-mono font-bold text-slate-500">Stage Progress</span>
                <div className="text-xl font-black text-slate-900 font-mono">{crop.progressPct}%</div>
              </div>
            </div>

            {/* 5-Stage Timeline */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-700 uppercase font-mono">
                Biological Growth Timeline
              </div>

              <div className="grid grid-cols-5 gap-2 text-center pt-2">
                {STAGES.map((st, i) => {
                  const isDone = i < crop.currentStageIdx;
                  const isCurrent = i === crop.currentStageIdx;

                  return (
                    <div key={st} className="space-y-1.5">
                      <div
                        className={`h-2.5 rounded-full transition-all ${
                          isDone
                            ? 'bg-emerald-600'
                            : isCurrent
                            ? 'bg-emerald-500 ring-2 ring-emerald-200 animate-pulse'
                            : 'bg-slate-200'
                        }`}
                      />
                      <span
                        className={`text-[10px] sm:text-xs block font-bold truncate ${
                          isCurrent
                            ? 'text-emerald-800 font-black'
                            : isDone
                            ? 'text-slate-800'
                            : 'text-slate-400'
                        }`}
                      >
                        {st}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Field Condition Metas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex items-center gap-1 text-slate-400 font-mono text-[10px] uppercase font-bold">
                  <HeartPulse className="w-3.5 h-3.5 text-rose-500" />
                  <span>Canopy Health</span>
                </div>
                <div className="font-bold text-slate-900">{crop.healthStatus}</div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex items-center gap-1 text-slate-400 font-mono text-[10px] uppercase font-bold">
                  <Droplets className="w-3.5 h-3.5 text-cyan-600" />
                  <span>Soil Moisture & pH</span>
                </div>
                <div className="font-bold text-slate-900">{crop.soilCondition}</div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex items-center gap-1 text-slate-400 font-mono text-[10px] uppercase font-bold">
                  <CloudSun className="w-3.5 h-3.5 text-amber-500" />
                  <span>Microclimate</span>
                </div>
                <div className="font-bold text-slate-900">{crop.weatherCondition}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
