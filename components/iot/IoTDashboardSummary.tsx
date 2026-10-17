'use client';

import React from 'react';
import {
  Thermometer,
  Droplets,
  CloudRain,
  FlaskConical,
  Wifi,
  Radio,
  Clock,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  RefreshCw,
} from 'lucide-react';

interface IoTDashboardSummaryProps {
  connectionStatus: 'ONLINE' | 'STALE' | 'OFFLINE';
  isLiveHardware: boolean;
  dataSource: string;
  connectionMode?: string;
  lastUpdated: string;
  connectedSensorsCount: number;
  totalSensorsCount: number;
  temperatureC: number | null;
  humidityPct: number | null;
  soilMoisturePct: number | null;
  soilCondition: string;
  soilPh: number | null;
  isRainDetected: boolean;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export default function IoTDashboardSummary({
  connectionStatus,
  isLiveHardware,
  dataSource,
  connectionMode,
  lastUpdated,
  connectedSensorsCount = 0,
  totalSensorsCount = 6,
  temperatureC,
  humidityPct,
  soilMoisturePct,
  soilCondition,
  soilPh,
  isRainDetected,
  onRefresh,
  isRefreshing = false,
}: IoTDashboardSummaryProps) {
  const isOnline = connectionStatus === 'ONLINE';
  const isStale = connectionStatus === 'STALE';

  return (
    <div className="overflow-hidden p-5 sm:p-6 rounded-3xl bg-emerald-950 text-white border border-emerald-800 shadow-xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left Column: Title & Connection Status */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {/* Live Indicator Badge - High Contrast */}
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-black tracking-wide border ${
                isOnline
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                  : isStale
                  ? 'bg-amber-400 text-slate-950 border-amber-300'
                  : 'bg-rose-500 text-white border-rose-400'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isOnline
                    ? 'bg-slate-950 animate-pulse'
                    : isStale
                    ? 'bg-slate-950'
                    : 'bg-white'
                }`}
              />
              <span>
                {isOnline
                  ? 'HARDWARE LIVE'
                  : isStale
                  ? 'HARDWARE STALE'
                  : 'DEVICE OFFLINE'}
              </span>
            </span>

            {connectionMode && (
              <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-cyan-900 px-2.5 py-0.5 rounded-full bg-cyan-300 border border-cyan-400">
                {connectionMode === 'WIFI_HTTP' ? <Wifi className="w-3.5 h-3.5 text-cyan-950" /> : <Cpu className="w-3.5 h-3.5 text-cyan-950" />}
                <span>{connectionMode === 'WIFI_HTTP' ? 'Wi-Fi HTTP' : 'USB Serial'}</span>
              </span>
            )}

            <span className="text-xs font-mono font-bold text-emerald-100 px-2.5 py-0.5 rounded-md bg-emerald-900 border border-emerald-700">
              {dataSource}
            </span>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Real-Time Agricultural IoT Station
            </h2>
            <p className="text-xs sm:text-sm text-emerald-200 font-medium max-w-xl mt-0.5">
              Multi-sensor telemetry bus monitoring canopy thermodynamics, subsurface soil temperature, and moisture dynamics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-emerald-200 pt-1">
            <span className="flex items-center gap-1.5 font-bold">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Last Packet: <strong className="text-white">{lastUpdated}</strong></span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 font-bold">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              <span><strong className="text-white">{connectedSensorsCount} of {totalSensorsCount}</strong> Active Sensors</span>
            </span>
          </div>
        </div>

        {/* Right Column: Key Metric Summary Cards */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {/* 1. Temp & Hum */}
            <div className="p-3 rounded-2xl bg-emerald-900/80 border border-emerald-700/80 min-w-[110px]">
              <div className="flex items-center gap-1 text-emerald-300 text-[10px] uppercase font-mono font-bold">
                <Thermometer className="w-3.5 h-3.5" />
                <span>Canopy</span>
              </div>
              <div className="text-base sm:text-lg font-black font-mono text-white mt-0.5">
                {isOnline && temperatureC != null ? `${temperatureC}°C` : 'OFFLINE'}
              </div>
              <div className="text-[11px] text-emerald-200 font-mono font-bold">
                {isOnline && humidityPct != null ? `${humidityPct}% RH` : 'Station Inactive'}
              </div>
            </div>

            {/* 2. Soil Moisture */}
            <div className="p-3 rounded-2xl bg-emerald-900/80 border border-emerald-700/80 min-w-[110px]">
              <div className="flex items-center gap-1 text-cyan-300 text-[10px] uppercase font-mono font-bold">
                <Droplets className="w-3.5 h-3.5" />
                <span>Moisture</span>
              </div>
              <div className="text-base sm:text-lg font-black font-mono text-white mt-0.5">
                {isOnline && soilMoisturePct != null ? `${soilMoisturePct}%` : 'OFFLINE'}
              </div>
              <div className="text-[11px] text-cyan-200 font-mono font-bold">
                {isOnline ? (soilCondition || 'Nominal') : 'No Live Signal'}
              </div>
            </div>

            {/* 3. Soil pH */}
            <div className="p-3 rounded-2xl bg-emerald-900/80 border border-emerald-700/80 min-w-[110px]">
              <div className="flex items-center gap-1 text-amber-300 text-[10px] uppercase font-mono font-bold">
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Soil pH</span>
              </div>
              <div className="text-xs sm:text-sm font-black font-mono text-white mt-1">
                {isOnline && soilPh != null ? `${soilPh} pH` : 'NOT CONNECTED'}
              </div>
              <div className="text-[10px] text-amber-200 font-mono font-bold">
                {isOnline && soilPh != null ? (soilPh < 6.5 ? 'Acidic' : (soilPh > 7.5 ? 'Alkaline' : 'Optimal')) : 'Probe Uninstalled'}
              </div>
            </div>

            {/* 4. Rain Status */}
            <div className="p-3 rounded-2xl bg-emerald-900/80 border border-emerald-700/80 min-w-[110px]">
              <div className="flex items-center gap-1 text-blue-300 text-[10px] uppercase font-mono font-bold">
                <CloudRain className="w-3.5 h-3.5" />
                <span>Precipitation</span>
              </div>
              <div className="text-xs sm:text-sm font-black font-mono text-white mt-1">
                {isOnline ? (isRainDetected ? 'RAIN DETECTED' : 'CLEAR / DRY') : 'OFFLINE'}
              </div>
              <div className="text-[10px] text-blue-200 font-mono font-bold">
                {isOnline ? (isRainDetected ? 'Precipitating' : 'Dry Surface') : 'Station Inactive'}
              </div>
            </div>
          </div>

          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="p-3 rounded-2xl bg-emerald-700 hover:bg-emerald-600 border border-emerald-500 text-white transition-all flex items-center justify-center shrink-0 self-center shadow-md"
              title="Refresh Telemetry"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
