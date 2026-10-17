'use client';

import React, { useState } from 'react';
import { getDiurnalCurve, LiveTelemetryReading } from '@/lib/services/iotSimulator';
import { LineChart, Droplets, Thermometer, CloudRain, Activity } from 'lucide-react';

export default function TelemetryChart() {
  const [activeMetric, setActiveMetric] = useState<'moisture' | 'temperature' | 'humidity'>('moisture');
  const telemetryData: LiveTelemetryReading[] = getDiurnalCurve();

  // Extract min, max, average
  const values = telemetryData.map((d) => {
    if (activeMetric === 'moisture') return d.soilMoisturePct;
    if (activeMetric === 'temperature') return d.ambientTempC;
    return d.humidityPct;
  });

  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const avgVal = Number((values.reduce((a, b) => a + b, 0) / values.length).toFixed(1));

  // Compute SVG Polyline points (width 700, height 220, padding 30)
  const width = 700;
  const height = 220;
  const paddingX = 30;
  const paddingY = 25;
  const chartW = width - paddingX * 2;
  const chartH = height - paddingY * 2;

  const range = maxVal - minVal || 1;
  const points = telemetryData
    .map((d, index) => {
      const val =
        activeMetric === 'moisture'
          ? d.soilMoisturePct
          : activeMetric === 'temperature'
          ? d.ambientTempC
          : d.humidityPct;
      const x = paddingX + (index / (telemetryData.length - 1)) * chartW;
      const y = paddingY + chartH - ((val - minVal) / range) * chartH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const areaPoints = `${paddingX},${paddingY + chartH} ${points} ${paddingX + chartW},${paddingY + chartH}`;

  const metricConfig = {
    moisture: {
      label: 'Soil Moisture Depth 20cm',
      unit: '%',
      stroke: '#10b981',
      fill: 'url(#moistureFill)',
      colorClass: 'text-emerald-400',
      icon: Droplets,
    },
    temperature: {
      label: 'Ambient Air Temperature',
      unit: '°C',
      stroke: '#f59e0b',
      fill: 'url(#tempFill)',
      colorClass: 'text-amber-400',
      icon: Thermometer,
    },
    humidity: {
      label: 'Relative Humidity',
      unit: '%',
      stroke: '#06b6d4',
      fill: 'url(#humidityFill)',
      colorClass: 'text-cyan-400',
      icon: CloudRain,
    },
  };

  const currentCfg = metricConfig[activeMetric];

  return (
    <div className="p-5 rounded-2xl bg-[#111827]/80 backdrop-blur-md border border-white/8 space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              24-Hour Continuous Telemetry Stream
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Diurnal curve recorded across 24 field probes (hourly intervals)
          </p>
        </div>

        {/* Metric Selector Tabs */}
        <div className="flex items-center p-1 rounded-xl bg-slate-900/90 border border-white/8 text-xs">
          <button
            onClick={() => setActiveMetric('moisture')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeMetric === 'moisture'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>Soil Moisture</span>
          </button>
          <button
            onClick={() => setActiveMetric('temperature')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeMetric === 'temperature'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Thermometer className="w-3.5 h-3.5" />
            <span>Temperature</span>
          </button>
          <button
            onClick={() => setActiveMetric('humidity')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeMetric === 'humidity'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span>Humidity</span>
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 p-3 rounded-xl bg-slate-900/60 border border-white/6 text-center text-xs">
        <div>
          <span className="text-[11px] text-slate-400">24h Minimum</span>
          <div className="text-sm font-bold text-white font-mono mt-0.5">
            {minVal} {currentCfg.unit}
          </div>
        </div>
        <div>
          <span className="text-[11px] text-slate-400">24h Average</span>
          <div className="text-sm font-bold text-emerald-400 font-mono mt-0.5">
            {avgVal} {currentCfg.unit}
          </div>
        </div>
        <div>
          <span className="text-[11px] text-slate-400">24h Maximum</span>
          <div className="text-sm font-bold text-white font-mono mt-0.5">
            {maxVal} {currentCfg.unit}
          </div>
        </div>
      </div>

      {/* SVG Chart */}
      <div className="w-full h-56 sm:h-64 rounded-xl bg-[#090d15] border border-white/6 p-2 relative overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full select-none">
          <defs>
            <linearGradient id="moistureFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="humidityFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = paddingY + chartH * (1 - ratio);
            const labelVal = (minVal + range * ratio).toFixed(0);
            return (
              <g key={ratio}>
                <line
                  x1={paddingX}
                  y1={y}
                  x2={width - paddingX}
                  y2={y}
                  stroke="#1e293b"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x={paddingX - 6}
                  y={y + 3}
                  textAnchor="end"
                  fill="#64748b"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {labelVal}
                </text>
              </g>
            );
          })}

          {/* Area under line */}
          <polygon points={areaPoints} fill={currentCfg.fill} />

          {/* Data Line */}
          <polyline
            fill="none"
            stroke={currentCfg.stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />

          {/* Data Points */}
          {telemetryData.map((d, index) => {
            if (index % 3 !== 0) return null; // Show point every 3 hours
            const val =
              activeMetric === 'moisture'
                ? d.soilMoisturePct
                : activeMetric === 'temperature'
                ? d.ambientTempC
                : d.humidityPct;
            const cx = paddingX + (index / (telemetryData.length - 1)) * chartW;
            const cy = paddingY + chartH - ((val - minVal) / range) * chartH;

            return (
              <g key={index}>
                <circle cx={cx} cy={cy} r="4" fill="#0f172a" stroke={currentCfg.stroke} strokeWidth="2" />
                <text
                  x={cx}
                  y={height - 8}
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {d.timestamp}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
