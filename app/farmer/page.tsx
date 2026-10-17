'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Sprout,
  Package,
  ShoppingBag,
  IndianRupee,
  Boxes,
  PlusCircle,
  TrendingUp,
  CloudSun,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Droplets,
  AlertTriangle,
  Sparkles,
  MapPin,
  Bot,
  Truck,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function FarmerHomePage() {
  const { user, products, orders, iotNodes, irrigationZone } = useMarketplace();
  const [liveIot, setLiveIot] = useState<any>(null);

  useEffect(() => {
    fetch('/api/iot/live')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.success) setLiveIot(data);
      })
      .catch(() => {});
  }, []);

  // Metrics calculations
  const myProductsCount = products.filter(
    (p) => p.farmerId === 'farmer-ramesh-01' || p.farmerName.includes('Patel')
  ).length || products.length;

  const pendingOrders = orders.filter(
    (o) => o.orderStatus === 'ORDER_PLACED' || o.orderStatus === 'ORDER_CONFIRMED'
  ).length;

  const totalSalesThisMonth = orders
    .filter((o) => o.paymentStatus === 'PAID')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const lowStockCount = products.filter(
    (p) => p.status === 'LOW_STOCK' || p.availableQty < 50
  ).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* 1. Clean Farmer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100/80 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              VERIFIED PRODUCER
            </span>
            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
              <MapPin className="w-3 h-3 text-slate-400" />
              Koppa Village, Mandya, Karnataka
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Welcome, Ramesh Patel
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Patel Organic Bio-Farms • 14.5 Acres • Precision & Bio-Dynamic
          </p>
        </div>

        {/* Top Quick Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/farmer/products/new"
            className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition-all hover:scale-105"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Product</span>
          </Link>
          <Link
            href="/farmer/orders"
            className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 font-extrabold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <ShoppingBag className="w-4 h-4 text-emerald-600" />
            <span>Orders ({pendingOrders})</span>
          </Link>
        </div>
      </div>

      {/* 2. Four Small Summary Cards (Clean KPI Metrics) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Active Products */}
        <Link
          href="/farmer/products"
          className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:border-emerald-500 hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase font-mono">
              Active Crops
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">{myProductsCount}</div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-1">
            Listed on Marketplace
          </div>
        </Link>

        {/* Pending Orders */}
        <Link
          href="/farmer/orders"
          className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:border-emerald-500 hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase font-mono">
              New Orders
            </span>
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center group-hover:scale-110 transition-transform">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">{pendingOrders}</div>
          <div className="text-[11px] text-cyan-700 font-semibold mt-1">
            Awaiting farm packing
          </div>
        </Link>

        {/* Monthly Sales */}
        <Link
          href="/farmer/sales"
          className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:border-emerald-500 hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase font-mono">
              Total Revenue
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">
            ₹{totalSalesThisMonth.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-1">
            Net direct settlement
          </div>
        </Link>

        {/* Inventory Stock Warning */}
        <Link
          href="/farmer/inventory"
          className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:border-emerald-500 hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase font-mono">
              Inventory Alert
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Boxes className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">{lowStockCount}</div>
          <div className="text-[11px] text-amber-700 font-semibold mt-1">
            Crops with low stock
          </div>
        </Link>
      </div>

      {/* 3. Small Weather Widget & Smart Farming Snapshot */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Weather Card */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CloudSun className="w-5 h-5 text-amber-500" />
              <span className="text-xs font-bold text-slate-800">Mandya Weather</span>
            </div>
            <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
              ECMWF 28°C
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">28°C</span>
            <span className="text-xs text-slate-500">Partly Cloudy • Humidity 68%</span>
          </div>

          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-[11px] text-emerald-800 leading-tight">
            <strong>Advisory:</strong> Rain probability 72% tomorrow. Consider delaying irrigation on Zone 1.
          </div>

          <Link
            href="/farmer/weather"
            className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1 pt-1"
          >
            <span>View 7-Day Forecast & Spray Times</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Live IoT Snapshot */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-emerald-600" />
              <span className="text-xs font-bold text-slate-800">IoT Sensor Mesh</span>
            </div>
            <span
              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded flex items-center gap-1 ${
                liveIot?.connectionStatus === 'ONLINE'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  liveIot?.connectionStatus === 'ONLINE'
                    ? 'bg-emerald-500 animate-pulse'
                    : 'bg-slate-400'
                }`}
              />
              {liveIot?.connectionStatus === 'ONLINE'
                ? `ONLINE (${liveIot.connectedSensorsCount || 0}/${liveIot.totalSensorsCount || 6})`
                : 'HARDWARE OFFLINE'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 bg-slate-50 rounded-xl">
              <span className="text-[10px] text-slate-400 block font-mono">Soil Moisture</span>
              <span className="text-sm font-black text-slate-900 font-mono">
                {liveIot?.sensors?.soilMoisture?.isLive
                  ? `${liveIot.sensors.soilMoisture.value}%`
                  : 'OFFLINE'}
              </span>
            </div>
            <div className="p-2 bg-slate-50 rounded-xl">
              <span className="text-[10px] text-slate-400 block font-mono">pH of the Soil</span>
              <span className="text-sm font-black text-slate-900 font-mono">
                {liveIot?.sensors?.phSoil?.isLive && liveIot?.sensors?.phSoil?.value != null
                  ? `${liveIot.sensors.phSoil.value} pH`
                  : 'NOT CONNECTED'}
              </span>
            </div>
          </div>

          <Link
            href="/farmer/iot"
            className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1 pt-1"
          >
            <span>Live Telemetry & Historical Charts</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Smart Irrigation Automation Snapshot */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-cyan-600" />
              <span className="text-xs font-bold text-slate-800">Smart Irrigation</span>
            </div>
            <span className="text-[10px] font-mono font-bold bg-cyan-100 text-cyan-800 px-2 py-0.5 rounded">
              AUTO DRIP
            </span>
          </div>

          <div>
            <div className="text-xs text-slate-600">
              Pump Status:{' '}
              <span
                className={`font-bold font-mono ${
                  irrigationZone.isPumpRunning ? 'text-emerald-700' : 'text-slate-700'
                }`}
              >
                {irrigationZone.isPumpRunning ? 'RUNNING NOW' : 'STANDBY (RAIN DELAY)'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Water conserved today: <strong className="text-slate-900">18,500 Liters</strong>
            </p>
          </div>

          <Link
            href="/farmer/irrigation"
            className="text-xs font-bold text-cyan-700 hover:underline flex items-center gap-1 pt-1"
          >
            <span>Pump Controls & Valve Schedule</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 4. Quick Action Tiles to Advanced Features (Separate Dedicated Screens) */}
      <div className="space-y-3">
        <h2 className="text-base font-extrabold text-slate-900 tracking-tight">
          Operational Command Desks
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Check Market Price */}
          <Link
            href="/farmer/market-prices"
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-600 shadow-xs hover:shadow-md transition-all flex items-center gap-3.5 group"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-emerald-700">
                Check Market Price
              </h3>
              <p className="text-[11px] text-slate-500 truncate">Mandi trends & AI selling prices</p>
            </div>
          </Link>

          {/* Demand Analysis */}
          <Link
            href="/farmer/demand-analysis"
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-600 shadow-xs hover:shadow-md transition-all flex items-center gap-3.5 group"
          >
            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
              <Sparkles className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="min-w-0">
              <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-emerald-700">
                Demand Analysis
              </h3>
              <p className="text-[11px] text-slate-500 truncate">High / Medium / Low crop demand</p>
            </div>
          </Link>

          {/* AI Agronomist Chat */}
          <Link
            href="/farmer/ai"
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-600 shadow-xs hover:shadow-md transition-all flex items-center gap-3.5 group"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-emerald-700">
                AI Agriculture Assistant
              </h3>
              <p className="text-[11px] text-slate-500 truncate">Pest diagnosis & fertigation advice</p>
            </div>
          </Link>

          {/* Logistics & Dispatch */}
          <Link
            href="/farmer/delivery"
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-600 shadow-xs hover:shadow-md transition-all flex items-center gap-3.5 group"
          >
            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
              <Truck className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="min-w-0">
              <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-emerald-700">
                Logistics & Dispatch
              </h3>
              <p className="text-[11px] text-slate-500 truncate">Pickup requests & courier partners</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
