'use client';

import React, { useState, useEffect } from 'react';
import { farmRepository } from '@/lib/db/repository';
import { Farm } from '@/lib/types';
import {
  Building2,
  Plus,
  MapPin,
  HeartPulse,
  Layers,
  Sprout,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import CreateFarmModal from '@/components/farm/CreateFarmModal';

export default function FarmsPage() {
  const [farms, setFarms] = useState<Farm[]>([]);
  const [activeFarm, setActiveFarm] = useState<Farm | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const loadData = async () => {
    const list = await farmRepository.getFarms();
    const active = await farmRepository.getActiveFarm();
    setFarms(list);
    setActiveFarm(active);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSwitchFarm = async (farm: Farm) => {
    await farmRepository.setActiveFarmId(farm.id);
    setActiveFarm(farm);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
              ENTERPRISE DIRECTORY
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Agricultural Facilities & Estates
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Manage multi-parcel operations, regional soil demographics, and precision assets
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02] self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Add New Farm</span>
        </button>
      </div>

      {/* Farms Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {farms.map((farm) => {
          const isActive = activeFarm?.id === farm.id;
          return (
            <div
              key={farm.id}
              className={`p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border transition-all duration-200 ${
                isActive
                  ? 'border-emerald-500/50 shadow-xl shadow-emerald-500/5'
                  : 'border-white/8 hover:border-white/15'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isActive
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : 'bg-slate-800 text-slate-400 border border-white/8'
                    }`}
                  >
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-white tracking-wide">{farm.name}</h3>
                      {isActive && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold">
                          ACTIVE
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{farm.location}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">Health Score</span>
                  <span className="text-xl font-mono font-bold text-emerald-400">
                    {farm.healthScore}%
                  </span>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-white/6 text-center text-xs my-4">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Total Acreage</span>
                  <span className="text-sm font-bold text-white font-mono mt-0.5 block">
                    {farm.totalArea} ac
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Operation Type</span>
                  <span className="text-xs font-semibold text-slate-200 mt-0.5 block truncate">
                    {farm.farmType}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Superintendent</span>
                  <span className="text-xs font-semibold text-slate-200 mt-0.5 block truncate">
                    {farm.ownerName || 'Lead Agronomist'}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-white/8">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>GPS: {farm.latitude.toFixed(3)}, {farm.longitude.toFixed(3)}</span>
                </div>

                <div className="flex items-center gap-2">
                  {!isActive && (
                    <button
                      onClick={() => handleSwitchFarm(farm)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-colors"
                    >
                      Switch To Active
                    </button>
                  )}
                  <Link
                    href={`/farms/${farm.id}`}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <CreateFarmModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={() => loadData()}
      />
    </div>
  );
}
