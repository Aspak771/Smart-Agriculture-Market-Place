'use client';

import React, { useState } from 'react';
import MetricCard from '@/components/ui/MetricCard';
import {
  LineChart,
  Droplets,
  Zap,
  TrendingUp,
  DollarSign,
  Scale,
  Calendar,
  Layers,
  Activity,
  BarChart3,
} from 'lucide-react';

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header & Date Range Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono font-semibold">
              EXECUTIVE INTELLIGENCE
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Farm Performance & Resource Analytics
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Resource efficiency curves, yield variance benchmarks, and multi-season input economics
          </p>
        </div>

        {/* Date Range Selector (Phase 17) */}
        <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-white/8 text-xs font-mono self-start sm:self-auto">
          {(['7d', '30d', '90d', '1y'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeRange === range
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {range.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Top Analytical KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Water Conserved"
          value="248,500 L"
          subtitle="22.4% reduction vs regional flood baseline"
          icon={Droplets}
          accentColor="emerald"
          trend={{ value: '+22.4%', isPositive: true, label: 'efficiency' }}
        />

        <MetricCard
          title="Irrigation Efficiency"
          value="94.2%"
          subtitle="Mean uniformity coefficient across drip lines"
          icon={Activity}
          accentColor="cyan"
          trend={{ value: '+3.1%', isPositive: true }}
        />

        <MetricCard
          title="Solar Energy Offset"
          value="64.8%"
          subtitle="Pumping grid cost reduced by $1,840"
          icon={Zap}
          accentColor="purple"
          trend={{ value: '4,120 kWh', isPositive: true, label: 'clean power' }}
        />

        <MetricCard
          title="Net Farm Margin"
          value="$389,890"
          subtitle="Operating revenue less direct inputs"
          icon={DollarSign}
          accentColor="emerald"
          trend={{ value: '+14.2%', isPositive: true, label: 'YoY' }}
        />
      </div>

      {/* Comparative Analytical Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Field Resource Efficiency Comparison */}
        <div className="p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-400" />
              <h3 className="text-base font-bold text-white tracking-wide">
                Parcel Resource Efficiency Index
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-mono">Normalized (0-100)</span>
          </div>

          <div className="space-y-4 pt-2">
            {[
              { field: 'Field A1 (Winter Wheat)', score: 96, water: 'Optimal', costPerAc: '$210' },
              { field: 'Field B2 (Sweet Corn)', score: 88, water: 'High Demand', costPerAc: '$285' },
              { field: 'Field C3 (Greenhouse Complex)', score: 98, water: 'Closed Loop', costPerAc: '$420' },
              { field: 'Field D4 (Soybeans)', score: 92, water: 'Optimal', costPerAc: '$180' },
              { field: 'Field E5 (Alfalfa)', score: 82, water: 'Drainage Deficit', costPerAc: '$165' },
              { field: 'Field G7 (Pinot Noir Vineyard)', score: 95, water: 'Deficit Irrigation', costPerAc: '$340' },
            ].map((row) => (
              <div key={row.field} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">{row.field}</span>
                  <div className="flex items-center gap-3 font-mono">
                    <span className="text-slate-400 text-[11px]">{row.costPerAc}/ac</span>
                    <span className="text-emerald-400 font-bold">{row.score}%</span>
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-emerald-400 rounded-full"
                    style={{ width: `${row.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Financial Trends */}
        <div className="p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-bold text-white tracking-wide">
                Season Financial P&L Breakdown
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-mono">Gross Revenues vs Expenses</span>
          </div>

          <div className="space-y-4 pt-2">
            {[
              { month: 'June 2026', revenue: 95000, expense: 22000 },
              { month: 'July 2026', revenue: 145000, expense: 28000 },
              { month: 'August 2026', revenue: 210000, expense: 34000 },
              { month: 'September (MTD)', revenue: 118000, expense: 19000 },
            ].map((item) => {
              const maxVal = 220000;
              const revWidth = (item.revenue / maxVal) * 100;
              const expWidth = (item.expense / maxVal) * 100;

              return (
                <div key={item.month} className="p-3 rounded-xl bg-slate-900/60 border border-white/6 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{item.month}</span>
                    <span className="font-mono text-emerald-400 font-semibold">
                      +${(item.revenue - item.expense).toLocaleString()} Net
                    </span>
                  </div>

                  {/* Revenue Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Revenue: ${item.revenue.toLocaleString()}</span>
                      <span>Expense: ${item.expense.toLocaleString()}</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden flex gap-0.5">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${revWidth}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
