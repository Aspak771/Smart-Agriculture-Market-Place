import React from 'react';
import { farmRepository } from '@/lib/db/repository';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Sprout,
  Calendar,
  Droplets,
  Scale,
  ArrowLeft,
  HeartPulse,
  Activity,
  Layers,
  FlaskConical,
} from 'lucide-react';

interface CropDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CropDetailPage({ params }: CropDetailPageProps) {
  const { id } = await params;
  const crop = await farmRepository.getCropById(id);

  if (!crop) {
    notFound();
  }

  const field = crop.fieldId ? await farmRepository.getFieldById(crop.fieldId) : undefined;

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Back button */}
      <div>
        <Link
          href="/crops"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 font-medium mb-3 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Crop Inventory</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/8">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
                {crop.growthStage.toUpperCase()}
              </span>
              <span className="text-xs text-slate-400 font-mono">Variety: {crop.variety}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
              {crop.name}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Field: {field?.name || 'Unassigned'} • Cultivated Area: {crop.area} Acres
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-slate-900 border border-white/8 text-right">
              <span className="text-[10px] text-slate-400 block uppercase font-mono">Stage Progress</span>
              <span className="text-base font-bold text-white font-mono">{crop.growthProgress}%</span>
            </div>
            <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-right">
              <span className="text-[10px] text-emerald-400 block uppercase font-mono">Health Score</span>
              <span className="text-base font-bold text-emerald-400 font-mono">{crop.healthScore}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Phenology & Agronomic Benchmark Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#111827]/80 border border-white/8">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-2">
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span className="uppercase font-mono font-semibold">Phenological Timeline</span>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Sowing / Planting:</span>
              <span className="font-mono text-white">{crop.plantingDate}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Harvest Projection:</span>
              <span className="font-mono text-emerald-400">{crop.expectedHarvestDate}</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#111827]/80 border border-white/8">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-2">
            <Droplets className="w-4 h-4 text-cyan-400" />
            <span className="uppercase font-mono font-semibold">Hydration Demand</span>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Daily ETc Demand:</span>
              <span className="font-mono text-white">{crop.irrigationReqDaily} mm/day</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Delivery Method:</span>
              <span className="text-cyan-400 font-mono">Low-Flow Drip</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#111827]/80 border border-white/8">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-2">
            <Scale className="w-4 h-4 text-amber-400" />
            <span className="uppercase font-mono font-semibold">Yield Target</span>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Expected Harvest:</span>
              <span className="font-mono text-white">{(crop.expectedYield / 1000).toFixed(0)} Tons</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Per Acre Target:</span>
              <span className="text-amber-400 font-mono">
                {(crop.expectedYield / crop.area / 1000).toFixed(2)} T/ac
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Fertilizer & Soil Chemistry */}
      <div className="p-6 rounded-2xl bg-[#111827]/80 border border-white/8 space-y-3">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
          <FlaskConical className="w-4 h-4" />
          <span>Nutrient & Soil Compatibility Regimen</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          {crop.fertilizerReq || 'Standard balanced NPK fertigation schedule active.'}
        </p>
        <div className="p-3 rounded-xl bg-slate-900/60 border border-white/6 text-xs text-slate-400">
          Parcel Soil Type: <span className="text-white font-medium">{field?.soilType || 'Alluvial Silt'}</span> •
          Current Parcel Moisture: <span className="text-cyan-400 font-mono">{field?.soilMoisturePct || 60}%</span> •
          Soil pH: <span className="text-emerald-400 font-mono">{field?.soilPh || 6.8}</span>
        </div>
      </div>
    </div>
  );
}
