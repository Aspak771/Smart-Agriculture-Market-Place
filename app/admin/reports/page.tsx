'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BarChart3,
  TrendingUp,
  Download,
  Printer,
  Calendar,
  DollarSign,
  Users,
  ShoppingBag,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  Filter,
  CheckCircle2,
  FileSpreadsheet,
} from 'lucide-react';

export default function AdminReportsPage() {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | 'quarter' | 'year'>('30d');
  const [activeTab, setActiveTab] = useState<'gmv' | 'farmers' | 'buyers' | 'mandi'>('gmv');
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  // Simulated Metrics by timeframe
  const metrics = {
    '7d': { gmv: 342000, orders: 412, aov: 830, payouts: 324900, platformRev: 17100, farmersActive: 84 },
    '30d': { gmv: 1845000, orders: 2180, aov: 846, payouts: 1752750, platformRev: 92250, farmersActive: 196 },
    'quarter': { gmv: 5240000, orders: 6350, aov: 825, payouts: 4978000, platformRev: 262000, farmersActive: 340 },
    'year': { gmv: 19800000, orders: 24600, aov: 805, payouts: 18810000, platformRev: 990000, farmersActive: 520 },
  }[timeframe];

  // Category distribution data
  const categoryBreakdown = [
    { category: 'Vegetables', share: 44, volume: '94,500 kg', gmv: '₹8,11,800', growth: '+14%' },
    { category: 'Fruits', share: 22, volume: '38,200 kg', gmv: '₹4,05,900', growth: '+18%' },
    { category: 'Grains & Rice', share: 18, volume: '62,000 kg', gmv: '₹3,32,100', growth: '+9%' },
    { category: 'Spices & Condiments', share: 11, volume: '8,400 kg', gmv: '₹2,02,950', growth: '+22%' },
    { category: 'Pulses & Legumes', share: 5, volume: '14,200 kg', gmv: '₹92,250', growth: '+6%' },
  ];

  // Top performing farmers in the period
  const topFarmers = [
    { name: 'Ramesh Patel', village: 'Mandya, KA', crops: 'Tomatoes, Chillies', volume: '14,800 kg', sales: '₹5,62,400', rating: 4.9 },
    { name: 'Suresh Patil', village: 'Nashik, MH', crops: 'Red Onions', volume: '22,400 kg', sales: '₹6,27,200', rating: 4.8 },
    { name: 'Gurpreet Singh', village: 'Ludhiana, PB', crops: 'Basmati Rice & Wheat', volume: '35,000 kg', sales: '₹9,80,000', rating: 4.9 },
    { name: 'Ananya Deshmukh', village: 'Ratnagiri, MH', crops: 'Alphonso Mangoes', volume: '6,200 kg', sales: '₹4,34,000', rating: 5.0 },
    { name: 'Deepak Rao', village: 'Kolar, KA', crops: 'Tomatoes, Bell Peppers', volume: '9,500 kg', sales: '₹3,23,000', rating: 4.7 },
  ];

  // Mandi price spread index
  const priceArbitrage = [
    { crop: 'Hybrid Tomato', mandiAvg: '₹34/kg', platformAvg: '₹38/kg', farmerGainPct: '+11.8%', mandiName: 'APMC Yeshwanthpur' },
    { crop: 'Nashik Onion', mandiAvg: '₹24/kg', platformAvg: '₹28/kg', farmerGainPct: '+16.6%', mandiName: 'Lasalgaon Mandi' },
    { crop: 'Agra Potato', mandiAvg: '₹20/kg', platformAvg: '₹24/kg', farmerGainPct: '+20.0%', mandiName: 'Azadpur Mandi' },
    { crop: 'Guntur Green Chilli', mandiAvg: '₹50/kg', platformAvg: '₹56/kg', farmerGainPct: '+12.0%', mandiName: 'Guntur Mirchi Yard' },
    { crop: 'Sharbati Wheat', mandiAvg: '₹38/kg', platformAvg: '₹42/kg', farmerGainPct: '+10.5%', mandiName: 'Khanna Grain Market' },
  ];

  const handleExportCSV = () => {
    // Generate CSV content
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Smart Agriculture Marketplace - Analytical Report\n';
    csvContent += `Generated On: ${new Date().toISOString()}\n`;
    csvContent += `Timeframe: ${timeframe.toUpperCase()}\n\n`;
    csvContent += 'Category,Market Share (%),Total Volume,Total GMV,Growth Rate\n';
    categoryBreakdown.forEach((item) => {
      csvContent += `"${item.category}",${item.share},"${item.volume}","${item.gmv}","${item.growth}"\n`;
    });
    csvContent += '\nTop Farmers,Location,Crops,Volume,Total Sales,Rating\n';
    topFarmers.forEach((farmer) => {
      csvContent += `"${farmer.name}","${farmer.village}","${farmer.crops}","${farmer.volume}","${farmer.sales}",${farmer.rating}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sam-analytics-${timeframe}-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setExportNotice(`CSV Report downloaded successfully for ${timeframe.toUpperCase()}`);
    setTimeout(() => setExportNotice(null), 3500);
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
          <Link href="/admin" className="hover:text-emerald-400 transition-colors">
            Admin Governance
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-emerald-400 font-medium">Reports & Intelligence</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-emerald-400" />
              Platform Analytics & Financial Reports
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Comprehensive trading volume, farmer remuneration, mandi price benchmarks, and buyer retention analytics
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg text-xs flex items-center gap-1.5 transition-colors shadow-sm shadow-emerald-900/30"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
            <button
              onClick={handlePrint}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-lg text-xs flex items-center gap-1.5 transition-colors border border-slate-700"
            >
              <Printer className="w-3.5 h-3.5" />
              Print PDF
            </button>
          </div>
        </div>
      </div>

      {/* Notice Banner */}
      {exportNotice && (
        <div className="p-3 bg-emerald-950 border border-emerald-600 rounded-xl text-xs text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{exportNotice}</span>
        </div>
      )}

      {/* Timeframe selector bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 border border-slate-800 rounded-xl p-3">
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
          <Calendar className="w-4 h-4 text-slate-500" />
          Reporting Horizon:
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setTimeframe('7d')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              timeframe === '7d' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Last 7 Days
          </button>
          <button
            onClick={() => setTimeframe('30d')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              timeframe === '30d' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Last 30 Days
          </button>
          <button
            onClick={() => setTimeframe('quarter')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              timeframe === 'quarter' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Current Quarter (Q3)
          </button>
          <button
            onClick={() => setTimeframe('year')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              timeframe === 'year' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Fiscal Year 2026
          </button>
        </div>
      </div>

      {/* Key Financial KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Platform GMV</span>
            <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> +16.2%
            </span>
          </div>
          <p className="text-2xl font-bold text-white mt-1">₹{metrics.gmv.toLocaleString('en-IN')}</p>
          <span className="text-[10px] text-slate-500">Gross agricultural trade value</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Farmer Direct Remuneration</span>
            <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> 95.0% Pass-Through
            </span>
          </div>
          <p className="text-2xl font-bold text-emerald-400 mt-1">₹{metrics.payouts.toLocaleString('en-IN')}</p>
          <span className="text-[10px] text-slate-500">Zero middleman deductions</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Total Orders & AOV</span>
            <span className="text-[10px] text-blue-400 flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> +9.4%
            </span>
          </div>
          <p className="text-2xl font-bold text-white mt-1">
            {metrics.orders.toLocaleString('en-IN')}{' '}
            <span className="text-xs font-normal text-slate-400">(AOV: ₹{metrics.aov})</span>
          </p>
          <span className="text-[10px] text-slate-500">Fulfilled through AgriLogistics</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Platform Tech Revenue</span>
            <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">
              5.0% Facilitation
            </span>
          </div>
          <p className="text-2xl font-bold text-emerald-300 mt-1">₹{metrics.platformRev.toLocaleString('en-IN')}</p>
          <span className="text-[10px] text-slate-500">Includes IoT & API services</span>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="border-b border-slate-800 flex items-center gap-4 text-xs font-medium">
        <button
          onClick={() => setActiveTab('gmv')}
          className={`pb-3 transition-colors border-b-2 ${
            activeTab === 'gmv'
              ? 'border-emerald-500 text-emerald-400 font-bold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Produce Categories & Volume
        </button>
        <button
          onClick={() => setActiveTab('farmers')}
          className={`pb-3 transition-colors border-b-2 ${
            activeTab === 'farmers'
              ? 'border-emerald-500 text-emerald-400 font-bold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Top Farmer Producers
        </button>
        <button
          onClick={() => setActiveTab('mandi')}
          className={`pb-3 transition-colors border-b-2 ${
            activeTab === 'mandi'
              ? 'border-emerald-500 text-emerald-400 font-bold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Mandi vs Platform Arbitrage
        </button>
      </div>

      {/* TAB 1: Produce Categories */}
      {activeTab === 'gmv' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="text-sm font-bold text-white mb-4 flex items-center justify-between">
              <span>Category Volume Share</span>
              <span className="text-xs text-slate-400 font-normal">Aggregated from verified harvest records</span>
            </h3>

            {/* Visual share bar */}
            <div className="w-full h-5 rounded-full overflow-hidden flex bg-slate-800 mb-6">
              <div style={{ width: '44%' }} className="bg-emerald-500 h-full" title="Vegetables 44%" />
              <div style={{ width: '22%' }} className="bg-amber-500 h-full" title="Fruits 22%" />
              <div style={{ width: '18%' }} className="bg-blue-500 h-full" title="Grains 18%" />
              <div style={{ width: '11%' }} className="bg-rose-500 h-full" title="Spices 11%" />
              <div style={{ width: '5%' }} className="bg-purple-500 h-full" title="Pulses 5%" />
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950/70 text-slate-400 uppercase text-[10px] font-semibold">
                  <tr>
                    <th className="py-2.5 px-3">Produce Category</th>
                    <th className="py-2.5 px-3">Volume Weight</th>
                    <th className="py-2.5 px-3">Total GMV (₹)</th>
                    <th className="py-2.5 px-3">Market Share</th>
                    <th className="py-2.5 px-3 text-right">YoY Demand Growth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {categoryBreakdown.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/40">
                      <td className="py-3 px-3 font-semibold text-white flex items-center gap-2">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            idx === 0
                              ? 'bg-emerald-500'
                              : idx === 1
                              ? 'bg-amber-500'
                              : idx === 2
                              ? 'bg-blue-500'
                              : idx === 3
                              ? 'bg-rose-500'
                              : 'bg-purple-500'
                          }`}
                        />
                        {item.category}
                      </td>
                      <td className="py-3 px-3 text-slate-300 font-mono">{item.volume}</td>
                      <td className="py-3 px-3 text-white font-mono font-bold">{item.gmv}</td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-slate-800 h-2 rounded-full overflow-hidden">
                            <div className="bg-emerald-400 h-full" style={{ width: `${item.share}%` }} />
                          </div>
                          <span className="font-mono text-slate-400">{item.share}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right text-emerald-400 font-semibold font-mono">
                        {item.growth}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Top Farmer Producers */}
      {activeTab === 'farmers' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <h3 className="text-sm font-bold text-white mb-3">Top Performing Farmer Cooperatives & Producers</h3>
          <p className="text-xs text-slate-400 mb-4">
            Producers ranked by harvest fulfillment volume, customer quality score, and dispatch punctuality
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/70 text-slate-400 uppercase text-[10px] font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Farmer / Farm Name</th>
                  <th className="py-2.5 px-3">Location Node</th>
                  <th className="py-2.5 px-3">Crops Dispatched</th>
                  <th className="py-2.5 px-3">Volume</th>
                  <th className="py-2.5 px-3">Total Sales (₹)</th>
                  <th className="py-2.5 px-3 text-right">Buyer Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {topFarmers.map((farmer, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40">
                    <td className="py-3 px-3 font-semibold text-white">
                      #{idx + 1} {farmer.name}
                    </td>
                    <td className="py-3 px-3 text-slate-400">{farmer.village}</td>
                    <td className="py-3 px-3 text-slate-300">{farmer.crops}</td>
                    <td className="py-3 px-3 font-mono text-slate-200">{farmer.volume}</td>
                    <td className="py-3 px-3 font-mono font-bold text-emerald-400">{farmer.sales}</td>
                    <td className="py-3 px-3 text-right text-amber-400 font-bold">★ {farmer.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Mandi vs Platform Arbitrage */}
      {activeTab === 'mandi' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white">Mandi Reference vs Direct Platform Price Realization</h3>
            <p className="text-xs text-slate-400 mt-1">
              Demonstrating the farmer income advantage through direct consumer connection vs APMC wholesale auction rates
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/70 text-slate-400 uppercase text-[10px] font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Commodity Crop</th>
                  <th className="py-2.5 px-3">Benchmark Mandi</th>
                  <th className="py-2.5 px-3">Mandi Modal Rate</th>
                  <th className="py-2.5 px-3">Platform Farmer Price</th>
                  <th className="py-2.5 px-3 text-right">Net Farmer Benefit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {priceArbitrage.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40">
                    <td className="py-3 px-3 font-semibold text-white">{row.crop}</td>
                    <td className="py-3 px-3 text-slate-400">{row.mandiName}</td>
                    <td className="py-3 px-3 text-slate-300 font-mono">{row.mandiAvg}</td>
                    <td className="py-3 px-3 font-mono font-bold text-emerald-400">{row.platformAvg}</td>
                    <td className="py-3 px-3 text-right font-mono font-bold text-emerald-400">
                      {row.farmerGainPct} higher
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
