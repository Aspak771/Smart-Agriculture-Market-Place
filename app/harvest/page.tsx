import React from 'react';
import { farmRepository } from '@/lib/db/repository';
import {
  Wheat,
  Scale,
  Calendar,
  Layers,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  Award,
  Sparkles,
} from 'lucide-react';

export const revalidate = 0;

export default async function HarvestPage() {
  const harvests = await farmRepository.getHarvests();

  const totalYieldKg = harvests.reduce((acc, h) => acc + h.actualYieldKg, 0);
  const totalGrossValue = harvests.reduce((acc, h) => acc + h.totalValue, 0);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold">
              POST-HARVEST COMMODITIES
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Harvest Ledger & Yield Variance
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Expected vs actual yield deviations, quality grading certifications, and realization prices
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-white/8 text-right">
            <span className="text-[10px] text-slate-400 block uppercase font-mono">Total Harvested</span>
            <span className="text-base font-bold text-white font-mono">
              {(totalYieldKg / 1000).toFixed(0)} Metric Tons
            </span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-right">
            <span className="text-[10px] text-emerald-400 block uppercase font-mono">Total Realized</span>
            <span className="text-base font-bold text-emerald-400 font-mono">
              ${totalGrossValue.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Harvest Records Table */}
      <div className="rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-white/8 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-white text-base">
            <Wheat className="w-5 h-5 text-amber-400" />
            <span>Certified Completed Harvests</span>
          </div>
          <span className="text-xs text-slate-400 font-mono">All Weights Certified by Scale Gate</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 uppercase font-mono text-[10px] border-b border-white/8">
              <tr>
                <th className="py-3.5 px-4">Crop & Varietal</th>
                <th className="py-3.5 px-4">Origin Parcel</th>
                <th className="py-3.5 px-4">Harvest Date</th>
                <th className="py-3.5 px-4">Grade Certification</th>
                <th className="py-3.5 px-4">Expected Yield</th>
                <th className="py-3.5 px-4">Actual Yield</th>
                <th className="py-3.5 px-4">Yield Variance</th>
                <th className="py-3.5 px-4">Price / Unit</th>
                <th className="py-3.5 px-4 text-right">Settlement Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6 font-mono text-slate-300">
              {harvests.map((h) => {
                const isPositive = h.variancePct >= 0;
                return (
                  <tr key={h.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-sans font-bold text-white text-sm">{h.cropName}</div>
                      <div className="text-[11px] text-slate-400 font-sans">{h.variety}</div>
                    </td>
                    <td className="py-3.5 px-4 font-sans text-slate-300">{h.fieldName}</td>
                    <td className="py-3.5 px-4 text-slate-400">{h.harvestDate}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] font-sans font-semibold">
                        {h.qualityGrade}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {(h.expectedYieldKg / 1000).toFixed(0)} T
                    </td>
                    <td className="py-3.5 px-4 font-bold text-white">
                      {(h.actualYieldKg / 1000).toFixed(0)} T
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`font-bold ${
                          isPositive ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {isPositive ? '+' : ''}
                        {h.variancePct}%
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">${h.pricePerKg.toFixed(2)}/kg</td>
                    <td className="py-3.5 px-4 text-right font-bold text-emerald-400 text-sm">
                      ${h.totalValue.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
