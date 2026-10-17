'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Calendar as CalendarIcon,
  Sprout,
  Sun,
  CloudRain,
  Snowflake,
  CheckCircle2,
  ChevronLeft,
  ArrowRight,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function CropCalendarPage() {
  const { cropCalendar } = useMarketplace();
  const [selectedSeason, setSelectedSeason] = useState<'ALL' | 'Kharif' | 'Rabi' | 'Zaid'>('ALL');

  const filtered = cropCalendar.filter((c) => {
    if (selectedSeason === 'ALL') return true;
    return c.season === selectedSeason;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Indian Agriculture Crop Calendar
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Seasonal sowing, fertigation, and harvest schedules for Kharif, Rabi, and Zaid agricultural cycles.
          </p>
        </div>

        <Link
          href="/farmer/harvest-reminder"
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all"
        >
          Set Harvest Reminder
        </Link>
      </div>

      {/* Season Selector Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-bold">
        {[
          { id: 'ALL', label: 'All Agro Cycles' },
          { id: 'Kharif', label: '🌧️ Kharif (Monsoon Crops)' },
          { id: 'Rabi', label: '❄️ Rabi (Winter / Spring Crops)' },
          { id: 'Zaid', label: '☀️ Zaid (Summer Short Crops)' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedSeason(item.id as any)}
            className={`px-4 py-2 rounded-2xl transition-all shrink-0 ${
              selectedSeason === item.id
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Seasonal Guidance Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-emerald-500 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                  {item.season} Cycle
                </span>
                <span className="text-xs text-slate-400 font-mono">Stage: {item.growthStage}</span>
              </div>

              <h3 className="text-lg font-black text-slate-900">{item.cropName}</h3>

              <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">Sowing / Planting:</span>
                  <strong className="text-slate-800">{item.plantingPeriod}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Expected Harvest:</span>
                  <strong className="text-emerald-700">{item.expectedHarvest}</strong>
                </div>
              </div>

              {/* Recommended agronomic activities */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block">
                  Key Agronomic Activities
                </span>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {item.recommendedActivities.map((act, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
