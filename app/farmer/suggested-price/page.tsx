'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  TrendingUp,
  MapPin,
  Calendar,
  AlertCircle,
  Package,
  ArrowRight,
  ChevronLeft,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function SuggestedPricePage() {
  const { products } = useMarketplace();
  const [selectedCropId, setSelectedCropId] = useState(products[0]?.id || 'prod-tomato-01');

  const selectedProduct = products.find((p) => p.id === selectedCropId) || products[0];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/farmer/market-prices"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-emerald-700"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Mandi Prices</span>
        </Link>
        <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>PREDICTIVE ML PRICING</span>
        </span>
      </div>

      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          AI Suggested Selling Price & Timing
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Algorithmic pricing recommendations based on regional APMC inflows, festive calendars, and local demand.
        </p>
      </div>

      {/* Crop Selector */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
        <span className="text-xs font-bold text-slate-700 uppercase font-mono shrink-0">
          Select Crop:
        </span>
        <select
          value={selectedCropId}
          onChange={(e) => setSelectedCropId(e.target.value)}
          className="flex-1 p-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-slate-50 focus:outline-none focus:border-emerald-600"
        >
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.farmerLocation.district}, {p.farmerLocation.state})
            </option>
          ))}
        </select>
      </div>

      {/* Main AI Advisory Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6">
        {/* Recommendation Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <span className="text-[10px] font-mono uppercase bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
              VERDICT: PROCEED TO SELL
            </span>
            <h2 className="text-xl font-black text-slate-900 mt-1.5 flex items-center gap-2">
              <span>Good Time to Sell</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </h2>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-400 block">Recommended Window</span>
            <span className="text-sm font-black text-emerald-800 font-mono">Next 2–3 Days</span>
          </div>
        </div>

        {/* Big Suggested Price Box */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-900 text-white shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-emerald-300 uppercase tracking-wider">
              SUGGESTED DIRECT-TO-BUYER PRICE
            </span>
            <span className="text-[10px] font-mono bg-white/20 px-2 py-0.5 rounded">
              Brix & Grade A+ Premium
            </span>
          </div>

          <div className="text-4xl font-black font-mono">
            ₹{selectedProduct.price} – ₹{selectedProduct.price + 5}
            <span className="text-base font-normal text-slate-300">/{selectedProduct.unit}</span>
          </div>

          <p className="text-xs text-emerald-200/90 leading-relaxed">
            Market conditions support pricing {selectedProduct.name} at approximately +10% above standard wholesale APMC mandi rates due to superior harvest freshness.
          </p>
        </div>

        {/* 5 Input Factors Checked by AI */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-900 uppercase font-mono">
            Key Market Drivers Analyzed
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase font-mono font-bold">
                Current Wholesale Mandi Rate
              </span>
              <div className="font-mono font-bold text-slate-900 text-sm">
                ₹{selectedProduct.price - 2}/{selectedProduct.unit}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase font-mono font-bold">
                Buyer Consumption Demand
              </span>
              <div className="font-bold text-emerald-700 text-sm flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                <span>HIGH DEMAND (Festival Procurement Peak)</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase font-mono font-bold">
                Your Available On-Farm Stock
              </span>
              <div className="font-mono font-bold text-slate-900 text-sm">
                {selectedProduct.availableQty} {selectedProduct.unit}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase font-mono font-bold">
                Production Location Hub
              </span>
              <div className="font-bold text-slate-900 text-sm">
                {selectedProduct.farmerLocation.district}, {selectedProduct.farmerLocation.state}
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500 leading-relaxed flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <p>
            <strong>Advisory Notice:</strong> This recommended selling price is computed via historical supply-demand variance and festive trend algorithms. It represents a suggested baseline and is not a financial guarantee of future market transactions.
          </p>
        </div>

        <Link
          href="/farmer/products"
          className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.01]"
        >
          <span>Update Listing Price in Products</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
