'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Search,
  Sparkles,
  MapPin,
  Calendar,
  AlertCircle,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  Info,
} from 'lucide-react';
import { MANDI_PRICES } from '@/lib/data/marketplaceSeedData';
import { MandiPriceItem } from '@/lib/types/marketplace';

export default function MarketPricesPage() {
  const [cropSearch, setCropSearch] = useState('');
  const [mandiFilter, setMandiFilter] = useState('All');
  const [selectedCrop, setSelectedCrop] = useState<MandiPriceItem>(MANDI_PRICES[0]);
  const [trendView, setTrendView] = useState<'7d' | '30d'>('7d');

  const MANDIS = ['All', 'APMC Yeshwanthpur', 'Lasalgaon APMC', 'Azadpur Mandi', 'Guntur Mirchi Yard', 'Khanna Grain Market'];

  const filteredPrices = useMemo(() => {
    return MANDI_PRICES.filter((item) => {
      const matchCrop = item.cropName.toLowerCase().includes(cropSearch.toLowerCase());
      const matchMandi = mandiFilter === 'All' || item.mandiName === mandiFilter;
      return matchCrop && matchMandi;
    });
  }, [cropSearch, mandiFilter]);

  const trendData = trendView === '7d' ? selectedCrop.trend7d : selectedCrop.trend30d;
  const maxPrice = Math.max(...trendData);
  const minPrice = Math.min(...trendData);

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            APMC Mandi Price Intelligence
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Search wholesale yard benchmarks and compare with AI Suggested Farm Selling Prices.
          </p>
        </div>

        {/* Links to Demand & AI Suggested Price */}
        <div className="flex items-center gap-2">
          <Link
            href="/farmer/demand-analysis"
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold transition-colors"
          >
            Demand Analysis
          </Link>
          <Link
            href="/farmer/suggested-price"
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Suggested Price</span>
          </Link>
        </div>
      </div>

      {/* Honest Data Source Notice */}
      <div className="p-3 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
        <Info className="w-4 h-4 text-slate-500 shrink-0" />
        <span>
          <strong>Reference Data Notice:</strong> The prices shown below are sample reference APMC modal indices for simulation and analysis. Live AGMARKNET API integration can be connected via configured credentials.
        </span>
      </div>

      {/* Search & Mandi Selector Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={cropSearch}
            onChange={(e) => setCropSearch(e.target.value)}
            placeholder="Search crop name (e.g. Tomato, Onion, Wheat, Chilli)..."
            className="w-full pl-10 pr-3 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-emerald-600"
          />
        </div>

        <div>
          <select
            value={mandiFilter}
            onChange={(e) => setMandiFilter(e.target.value)}
            className="w-full p-2.5 rounded-2xl bg-white border border-slate-200 text-xs sm:text-sm font-medium focus:outline-none focus:border-emerald-600"
          >
            {MANDIS.map((m) => (
              <option key={m} value={m}>
                {m === 'All' ? 'All Mandis / Locations' : m}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Analysis Display */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Mandi List Table & Active Price Inspection */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Crop Inspection Card */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-mono uppercase bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                  {selectedCrop.mandiName} • {selectedCrop.district}, {selectedCrop.state}
                </span>
                <h2 className="text-2xl font-black text-slate-900 mt-1">
                  {selectedCrop.cropName} Benchmark Rates
                </h2>
                <span className="text-xs text-slate-400 font-mono">Updated: {selectedCrop.updatedDate}</span>
              </div>

              {/* Demand tag */}
              <div className="flex items-center gap-1.5">
                <span
                  className={`text-xs font-mono font-bold px-3 py-1 rounded-full flex items-center gap-1 ${
                    selectedCrop.demandLevel === 'HIGH'
                      ? 'bg-emerald-100 text-emerald-800'
                      : selectedCrop.demandLevel === 'MEDIUM'
                      ? 'bg-cyan-100 text-cyan-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{selectedCrop.demandLevel} DEMAND</span>
                </span>
              </div>
            </div>

            {/* Price Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Min Mandi Price</span>
                <span className="text-base font-black text-slate-900 font-mono mt-0.5 block">
                  ₹{selectedCrop.minPrice}/{selectedCrop.unit}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Max Mandi Price</span>
                <span className="text-base font-black text-slate-900 font-mono mt-0.5 block">
                  ₹{selectedCrop.maxPrice}/{selectedCrop.unit}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Modal Market Rate</span>
                <span className="text-base font-black text-slate-900 font-mono mt-0.5 block">
                  ₹{selectedCrop.modalPrice}/{selectedCrop.unit}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200">
                <span className="text-emerald-700 block text-[10px] uppercase font-mono font-bold">
                  Market Reference
                </span>
                <span className="text-base font-black text-emerald-900 font-mono mt-0.5 block">
                  ₹{selectedCrop.referencePrice}/{selectedCrop.unit}
                </span>
              </div>
            </div>

            {/* Interactive Price Trend Chart */}
            <div className="pt-3 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 font-mono uppercase">
                  {trendView === '7d' ? '7-Day Price Trend (₹)' : '30-Day Price Trend (₹)'}
                </span>
                <div className="flex items-center gap-1 text-xs">
                  <button
                    onClick={() => setTrendView('7d')}
                    className={`px-2.5 py-1 rounded-lg font-bold font-mono transition-colors ${
                      trendView === '7d'
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    7-Day
                  </button>
                  <button
                    onClick={() => setTrendView('30d')}
                    className={`px-2.5 py-1 rounded-lg font-bold font-mono transition-colors ${
                      trendView === '30d'
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    30-Day
                  </button>
                </div>
              </div>

              {/* Sparkline trend bars */}
              <div className="h-36 flex items-end justify-between gap-2 p-2 bg-slate-50 rounded-2xl border border-slate-100">
                {trendData.map((val, idx) => {
                  const heightPct = Math.max(15, Math.round(((val - minPrice + 2) / (maxPrice - minPrice + 4)) * 100));

                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                      <span className="text-[9px] font-mono text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                        ₹{val}
                      </span>
                      <div
                        className="w-full max-w-[28px] bg-emerald-600 group-hover:bg-emerald-500 rounded-t transition-all"
                        style={{ height: `${heightPct}%` }}
                      />
                      <span className="text-[8px] font-mono text-slate-400">
                        {trendView === '7d' ? `D${idx + 1}` : idx % 5 === 0 ? `D${idx + 1}` : ''}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Searchable Mandi Price Table */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-base font-extrabold text-slate-900">All Mandi Records</h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-mono uppercase text-[10px]">
                    <th className="py-2.5">Crop</th>
                    <th className="py-2.5">Mandi / Market</th>
                    <th className="py-2.5 text-center">Modal Rate</th>
                    <th className="py-2.5 text-center">AI Suggested</th>
                    <th className="py-2.5 text-center">Demand</th>
                    <th className="py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {filteredPrices.map((item) => (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedCrop(item)}
                      className={`cursor-pointer hover:bg-slate-50 transition-colors ${
                        selectedCrop.id === item.id ? 'bg-emerald-50/50' : ''
                      }`}
                    >
                      <td className="py-3 font-bold text-slate-900">{item.cropName}</td>
                      <td className="py-3 text-slate-600">
                        {item.mandiName} ({item.state})
                      </td>
                      <td className="py-3 text-center font-mono font-bold text-slate-900">
                        ₹{item.modalPrice}/{item.unit}
                      </td>
                      <td className="py-3 text-center font-mono font-bold text-emerald-700">
                        ₹{item.aiSuggestedPriceMin}–₹{item.aiSuggestedPriceMax}
                      </td>
                      <td className="py-3 text-center">
                        <span
                          className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                            item.demandLevel === 'HIGH'
                              ? 'bg-emerald-100 text-emerald-800'
                              : item.demandLevel === 'MEDIUM'
                              ? 'bg-cyan-100 text-cyan-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item.demandLevel}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button className="text-xs text-emerald-700 font-bold hover:underline">
                          Select
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Col: AI Suggested Selling Price Card (Distinct from reference rate) */}
        <div className="space-y-4">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-900 to-slate-900 text-white shadow-xl space-y-5 sticky top-24">
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-mono font-bold uppercase">
              <Sparkles className="w-4 h-4" />
              <span>AI SELLING RECOMMENDATION</span>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-slate-300">Crop Analyzed</span>
              <h3 className="text-xl font-black">{selectedCrop.cropName}</h3>
              <p className="text-xs text-slate-400">
                Market: {selectedCrop.mandiName} ({selectedCrop.district})
              </p>
            </div>

            {/* AI Suggested Price Box */}
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
                AI SUGGESTED SELLING PRICE
              </span>
              <div className="text-3xl font-black font-mono text-white">
                ₹{selectedCrop.aiSuggestedPriceMin} – ₹{selectedCrop.aiSuggestedPriceMax}
                <span className="text-sm font-normal text-slate-300">/{selectedCrop.unit}</span>
              </div>
              <p className="text-[11px] text-emerald-200 pt-1">
                +₹2 to +₹5 premium above wholesale reference price due to direct-to-consumer grading.
              </p>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between pb-1 border-b border-white/10">
                <span>Market Reference Price:</span>
                <span className="font-mono font-bold text-white">₹{selectedCrop.referencePrice}/{selectedCrop.unit}</span>
              </div>
              <div className="flex justify-between pb-1 border-b border-white/10">
                <span>Estimated Local Demand:</span>
                <span className="font-bold text-emerald-300">{selectedCrop.demandLevel}</span>
              </div>
              <div className="flex justify-between pb-1 border-b border-white/10">
                <span>Best Selling Window:</span>
                <span className="font-bold text-white">Next 2–3 Days</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-[11px] text-slate-300 leading-tight">
              <strong>Recommendation:</strong> &ldquo;Good time to sell! Upward price momentum in {selectedCrop.district} and low warehouse inventory at mandis suggest listing available harvest now.&rdquo;
            </div>

            <p className="text-[10px] text-slate-400 leading-normal">
              * Note: This is an AI predictive selling advisory based on historical trend modeling, not a guaranteed contract price.
            </p>

            <Link
              href="/farmer/products/new"
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <span>List Crop at Suggested Price</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
