'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  BarChart3,
  Calendar,
  MapPin,
  ChevronLeft,
  ArrowRight,
} from 'lucide-react';

interface CropDemandItem {
  id: string;
  name: string;
  level: 'HIGH' | 'MEDIUM' | 'LOW';
  trend: 'UP' | 'STABLE' | 'DOWN';
  trendSymbol: string;
  trendText: string;
  seasonalScore: string;
  localDemandPct: number;
  recommendedAction: string;
}

export default function DemandAnalysisPage() {
  const [filterLevel, setFilterLevel] = useState<'ALL' | 'HIGH' | 'MEDIUM' | 'LOW'>('ALL');

  const DEMAND_DATA: CropDemandItem[] = [
    {
      id: 'd-1',
      name: 'Hybrid Red Tomato',
      level: 'HIGH',
      trend: 'UP',
      trendSymbol: '↑',
      trendText: 'HIGH DEMAND ↑ (+14% week-on-week)',
      seasonalScore: 'Peak Festival Procurement (Ganesh Utsav & Navratri)',
      localDemandPct: 92,
      recommendedAction: 'Harvest mature vine batches immediately to capture higher spot prices.',
    },
    {
      id: 'd-2',
      name: 'Guntur Green Chilli',
      level: 'HIGH',
      trend: 'UP',
      trendSymbol: '↑',
      trendText: 'HIGH DEMAND ↑ (+9% export inquiries)',
      seasonalScore: 'Export Consolidation Window',
      localDemandPct: 88,
      recommendedAction: 'Grade as A+ and pack in ventilated crates for express hub transit.',
    },
    {
      id: 'd-3',
      name: 'Nashik Red Onion',
      level: 'MEDIUM',
      trend: 'STABLE',
      trendSymbol: '→',
      trendText: 'MEDIUM DEMAND → (Balanced Mandi Inflows)',
      seasonalScore: 'Late Kharif Transition Phase',
      localDemandPct: 65,
      recommendedAction: 'Store dry-cured batches; gradual release over 3–4 weeks recommended.',
    },
    {
      id: 'd-4',
      name: 'MP Sharbati Wheat',
      level: 'MEDIUM',
      trend: 'STABLE',
      trendSymbol: '→',
      trendText: 'MEDIUM DEMAND → (Steady Household Consumption)',
      seasonalScore: 'Constant All-Season Staple',
      localDemandPct: 62,
      recommendedAction: 'Sell at steady floor prices or offer small discounts for 100 kg bags.',
    },
    {
      id: 'd-5',
      name: 'Agra Golden Potato',
      level: 'LOW',
      trend: 'DOWN',
      trendSymbol: '↓',
      trendText: 'LOW DEMAND ↓ (-6% cold storage saturation)',
      seasonalScore: 'High Cold Storage Inflow Buffer',
      localDemandPct: 41,
      recommendedAction: 'Avoid emergency dumping. Hold stock in aerated farm storage until next month.',
    },
  ];

  const filtered = DEMAND_DATA.filter((item) => {
    if (filterLevel === 'ALL') return true;
    return item.level === filterLevel;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/farmer/market-prices"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-emerald-700"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Mandi Prices</span>
        </Link>
        <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
          AI DEMAND ENGINE
        </span>
      </div>

      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Crop Demand & Seasonal Intelligence
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Real-time aggregate buyer consumption patterns across Karnataka and Maharashtra consumption centers.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {(['ALL', 'HIGH', 'MEDIUM', 'LOW'] as const).map((lvl) => (
          <button
            key={lvl}
            onClick={() => setFilterLevel(lvl)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
              filterLevel === lvl
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {lvl === 'ALL' ? 'All Demand Levels' : `${lvl} Demand`}
          </button>
        ))}
      </div>

      {/* Demand Cards List */}
      <div className="space-y-4">
        {filtered.map((item) => {
          const isHigh = item.level === 'HIGH';
          const isMedium = item.level === 'MEDIUM';

          return (
            <div
              key={item.id}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4 hover:border-emerald-500/60 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-black text-slate-900">{item.name}</h3>
                  <span
                    className={`text-xs font-mono font-bold px-3 py-0.5 rounded-full flex items-center gap-1 ${
                      isHigh
                        ? 'bg-emerald-100 text-emerald-800'
                        : isMedium
                        ? 'bg-cyan-100 text-cyan-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {isHigh && <TrendingUp className="w-3.5 h-3.5" />}
                    {isMedium && <Minus className="w-3.5 h-3.5" />}
                    {!isHigh && !isMedium && <TrendingDown className="w-3.5 h-3.5" />}
                    <span>{item.trendText}</span>
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Local Consumer Pressure: <strong>{item.localDemandPct}%</strong></span>
                </div>
              </div>

              {/* Seasonal & Actionable Advisory */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-bold flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>Seasonal Driver</span>
                  </span>
                  <p className="text-slate-800 font-semibold">{item.seasonalScore}</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-emerald-800 font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-600" />
                    <span>Farmer Action Advisory</span>
                  </span>
                  <p className="text-emerald-900 font-medium">{item.recommendedAction}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
