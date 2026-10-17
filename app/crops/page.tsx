'use client';

import React, { useState, useEffect } from 'react';
import { farmRepository } from '@/lib/db/repository';
import { Crop, GrowthStage } from '@/lib/types';
import {
  Sprout,
  Calendar,
  Droplets,
  Layers,
  HeartPulse,
  Scale,
  ArrowRight,
  Filter,
  CheckCircle2,
} from 'lucide-react';
import Link from 'next/link';

const ALL_STAGES: GrowthStage[] = [
  'Seed',
  'Germination',
  'Seedling',
  'Vegetative',
  'Flowering',
  'Fruiting',
  'Maturity',
  'Harvest',
];

export default function CropsPage() {
  const [crops, setCrops] = useState<Crop[]>([]);
  const [selectedStage, setSelectedStage] = useState<string>('ALL');

  useEffect(() => {
    async function load() {
      const data = await farmRepository.getCrops();
      setCrops(data);
    }
    load();
  }, []);

  const filtered = crops.filter(
    (c) => selectedStage === 'ALL' || c.growthStage === selectedStage
  );

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
              AGRONOMY & PHENOLOGY
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Crop Lifecycle & Phenological Stages
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Track varietals, vegetative progress, fertility regimens, and projected yield benchmarks
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-white/8 text-right">
            <span className="text-[10px] text-slate-400 block uppercase font-mono">Active Crops</span>
            <span className="text-base font-bold text-white font-mono">{crops.length} Varietals</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-right">
            <span className="text-[10px] text-emerald-400 block uppercase font-mono">Mean Health</span>
            <span className="text-base font-bold text-emerald-400 font-mono">91.4%</span>
          </div>
        </div>
      </div>

      {/* Growth Stage Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-white/6 text-xs">
        <span className="text-slate-400 font-mono text-[11px] uppercase mr-1 shrink-0">Stage Filter:</span>
        <button
          onClick={() => setSelectedStage('ALL')}
          className={`px-3 py-1.5 rounded-xl font-mono font-medium transition-all shrink-0 ${
            selectedStage === 'ALL'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/6'
          }`}
        >
          ALL
        </button>
        {ALL_STAGES.map((stage) => (
          <button
            key={stage}
            onClick={() => setSelectedStage(stage)}
            className={`px-3 py-1.5 rounded-xl font-mono font-medium transition-all shrink-0 ${
              selectedStage === stage
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/6'
            }`}
          >
            {stage}
          </button>
        ))}
      </div>

      {/* Crops List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filtered.map((crop) => {
          const currentStageIndex = ALL_STAGES.indexOf(crop.growthStage);
          return (
            <div
              key={crop.id}
              className="p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 hover:border-emerald-500/40 transition-all group flex flex-col justify-between"
            >
              <div>
                {/* Header info */}
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                        {crop.growthStage.toUpperCase()}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{crop.area} Acres</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mt-1 group-hover:text-emerald-400 transition-colors">
                      {crop.name}
                    </h3>
                    <p className="text-xs text-slate-400">Variety: {crop.variety}</p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Vigor Index</span>
                    <span className="text-xl font-mono font-bold text-emerald-400">
                      {crop.healthScore}%
                    </span>
                  </div>
                </div>

                {/* Growth Stage 8-Step Timeline Progress Bar */}
                <div className="my-4 p-3.5 rounded-xl bg-slate-900/80 border border-white/6">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-400 font-mono text-[11px] uppercase">
                      Phenological Progress ({crop.growthProgress}%)
                    </span>
                    <span className="text-emerald-400 font-semibold text-xs">
                      {crop.growthStage}
                    </span>
                  </div>

                  {/* Stage pill tracker */}
                  <div className="grid grid-cols-8 gap-1 mb-2">
                    {ALL_STAGES.map((st, idx) => {
                      const isCompleted = idx <= currentStageIndex;
                      const isCurrent = idx === currentStageIndex;
                      return (
                        <div
                          key={st}
                          className={`h-2 rounded-full transition-all ${
                            isCurrent
                              ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                              : isCompleted
                              ? 'bg-emerald-600'
                              : 'bg-slate-800'
                          }`}
                          title={st}
                        />
                      );
                    })}
                  </div>

                  <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                    <span>Seed</span>
                    <span>Vegetative</span>
                    <span>Flowering</span>
                    <span>Harvest</span>
                  </div>
                </div>

                {/* Crop agronomic details */}
                <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-900/50 border border-white/6">
                    <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                      <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Water Requirement:</span>
                    </div>
                    <span className="font-mono font-bold text-white text-xs">
                      {crop.irrigationReqDaily} mm / day
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900/50 border border-white/6">
                    <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                      <Scale className="w-3.5 h-3.5 text-amber-400" />
                      <span>Expected Yield:</span>
                    </div>
                    <span className="font-mono font-bold text-white text-xs">
                      {(crop.expectedYield / 1000).toFixed(0)} Metric Tons
                    </span>
                  </div>
                </div>

                {crop.fertilizerReq && (
                  <div className="p-2.5 rounded-xl bg-slate-900/40 border border-white/6 text-xs text-slate-400 mb-4">
                    <span className="text-slate-300 font-semibold">Nutrient Plan: </span>
                    {crop.fertilizerReq}
                  </div>
                )}
              </div>

              {/* Footer dates & navigation */}
              <div className="flex items-center justify-between pt-3 border-t border-white/8 text-xs">
                <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[11px]">
                  <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Planted: {crop.plantingDate} • Harvest: {crop.expectedHarvestDate}</span>
                </div>
                <Link
                  href={`/crops/${crop.id}`}
                  className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Crop Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
