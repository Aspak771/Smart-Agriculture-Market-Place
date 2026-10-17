import React from 'react';
import { farmRepository } from '@/lib/db/repository';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Building2,
  MapPin,
  HeartPulse,
  Layers,
  Sprout,
  Droplets,
  Cpu,
  ArrowLeft,
  Calendar,
  UserCheck,
  Activity,
} from 'lucide-react';

interface FarmDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function FarmDetailPage({ params }: FarmDetailPageProps) {
  const { id } = await params;
  const farm = await farmRepository.getFarmById(id);

  if (!farm) {
    notFound();
  }

  const fields = await farmRepository.getFields(farm.id);
  const crops = await farmRepository.getCrops();
  const devices = await farmRepository.getDevices(farm.id);
  const zones = await farmRepository.getIrrigationZones(farm.id);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Back button & Breadcrumb */}
      <div>
        <Link
          href="/farms"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 font-medium mb-3 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Farms</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/8">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
                {farm.farmType}
              </span>
              <span className="text-xs text-slate-400 font-mono">ID: {farm.id}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
              {farm.name}
            </h1>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{farm.location}</span>
              <span>•</span>
              <span>Coordinates: {farm.latitude.toFixed(4)}, {farm.longitude.toFixed(4)}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-slate-900 border border-white/8 text-right">
              <span className="text-[10px] text-slate-400 block uppercase font-mono">Acreage</span>
              <span className="text-base font-bold text-white font-mono">{farm.totalArea} ac</span>
            </div>
            <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-right">
              <span className="text-[10px] text-emerald-400 block uppercase font-mono">Health Score</span>
              <span className="text-base font-bold text-emerald-400 font-mono">{farm.healthScore}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Metric Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#111827]/80 border border-white/8">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Total Fields</span>
          </div>
          <div className="text-xl font-bold text-white font-mono">{fields.length} Parcels</div>
        </div>

        <div className="p-4 rounded-xl bg-[#111827]/80 border border-white/8">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Sprout className="w-4 h-4 text-emerald-400" />
            <span>Active Crops</span>
          </div>
          <div className="text-xl font-bold text-white font-mono">{crops.length} Varietals</div>
        </div>

        <div className="p-4 rounded-xl bg-[#111827]/80 border border-white/8">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>IoT Fleet</span>
          </div>
          <div className="text-xl font-bold text-white font-mono">{devices.length} Nodes Online</div>
        </div>

        <div className="p-4 rounded-xl bg-[#111827]/80 border border-white/8">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Droplets className="w-4 h-4 text-blue-400" />
            <span>Irrigation Zones</span>
          </div>
          <div className="text-xl font-bold text-white font-mono">{zones.length} Managed</div>
        </div>
      </div>

      {/* Field Parcels List */}
      <div className="p-6 rounded-2xl bg-[#111827]/80 border border-white/8 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Fields & Agricultural Sub-Parcels
            </h3>
          </div>
          <Link
            href="/fields"
            className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold"
          >
            Manage Fields →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {fields.map((field) => (
            <div
              key={field.id}
              className="p-4 rounded-xl bg-slate-900/60 border border-white/6 hover:border-emerald-500/30 transition-all"
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-sm font-bold text-white">{field.name}</h4>
                <span className="text-xs font-mono font-semibold text-emerald-400">
                  {field.healthScore}%
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-3">
                {field.currentCropName || 'No active crop'} • {field.area} ac
              </p>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-white/6">
                <span className="text-slate-500">Moisture:</span>
                <span className="font-mono text-cyan-400 font-medium">
                  {field.soilMoisturePct}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
