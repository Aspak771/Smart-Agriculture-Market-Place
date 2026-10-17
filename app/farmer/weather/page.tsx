'use client';

import React from 'react';
import {
  CloudSun,
  CloudRain,
  Droplets,
  Wind,
  Sun,
  AlertTriangle,
  Calendar,
  MapPin,
  CheckCircle2,
  Info,
} from 'lucide-react';

export default function FarmerWeatherPage() {
  const FORECAST_DAYS = [
    { day: 'Today', tempMax: 29, tempMin: 21, condition: 'Partly Cloudy', rainPct: 20, icon: '⛅' },
    { day: 'Tomorrow (Fri)', tempMax: 26, tempMin: 20, condition: 'Rain Shower', rainPct: 72, icon: '🌧️' },
    { day: 'Saturday', tempMax: 25, tempMin: 19, condition: 'Heavy Rain Front', rainPct: 85, icon: '⛈️' },
    { day: 'Sunday', tempMax: 28, tempMin: 21, condition: 'Scattered Clouds', rainPct: 35, icon: '⛅' },
    { day: 'Monday', tempMax: 30, tempMin: 22, condition: 'Clear Sunny', rainPct: 10, icon: '☀️' },
    { day: 'Tuesday', tempMax: 31, tempMin: 22, condition: 'Clear Sunny', rainPct: 5, icon: '☀️' },
    { day: 'Wednesday', tempMax: 30, tempMin: 21, condition: 'Mild Breeze', rainPct: 15, icon: '🌤️' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-800">
          <MapPin className="w-3.5 h-3.5 text-emerald-600" />
          <span>MANDYA BIO-ZONE • KARNATAKA</span>
        </div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
          Agricultural Weather & Spray Advisory
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          ECMWF high-resolution microclimate forecasting tailored for irrigation holds and disease prevention.
        </p>
      </div>

      {/* Demo Notice */}
      <div className="p-3 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
        <Info className="w-4 h-4 text-slate-500 shrink-0" />
        <span>
          <strong>Data Notice:</strong> Weather model telemetry is simulated using regional ECMWF open seasonal benchmarks for Mandya, Karnataka.
        </span>
      </div>

      {/* Farmer Alerts Callouts */}
      <div className="p-5 rounded-3xl bg-amber-50 border border-amber-200 text-amber-950 space-y-2 shadow-xs">
        <div className="flex items-center gap-2 font-bold text-sm text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <span>Farmer Agronomic Alerts</span>
        </div>
        <ul className="space-y-1 text-xs text-amber-900 list-disc list-inside">
          <li><strong>Rain expected tomorrow afternoon (72% probability):</strong> Consider delaying Zone 1 scheduled irrigation to conserve approximately 18,500 L of water.</li>
          <li><strong>Fungicide Spray Notice:</strong> Postpone foliar bio-fungicide sprays on Tomatoes until Monday to avoid rain wash-off.</li>
        </ul>
      </div>

      {/* Current Conditions Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="text-5xl">⛅</div>
            <div>
              <div className="text-4xl sm:text-5xl font-black font-mono">28°C</div>
              <p className="text-xs text-slate-300 mt-1">Partly Cloudy • Feels like 29.2°C</p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-[10px] font-mono uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full font-bold">
              SPRAY CONDITION: OPTIMAL UNTIL 4 PM
            </span>
          </div>
        </div>

        {/* 6 Grid Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-4 border-t border-white/10 text-xs">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[10px] uppercase">
              <Droplets className="w-3.5 h-3.5 text-cyan-400" />
              <span>Humidity</span>
            </div>
            <span className="text-base font-bold font-mono text-white mt-1 block">68%</span>
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[10px] uppercase">
              <Wind className="w-3.5 h-3.5 text-slate-300" />
              <span>Wind Speed</span>
            </div>
            <span className="text-base font-bold font-mono text-white mt-1 block">12 km/h (WSW)</span>
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[10px] uppercase">
              <CloudRain className="w-3.5 h-3.5 text-blue-400" />
              <span>Rain Chance</span>
            </div>
            <span className="text-base font-bold font-mono text-white mt-1 block">20% Today</span>
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[10px] uppercase">
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span>UV Index</span>
            </div>
            <span className="text-base font-bold font-mono text-white mt-1 block">6.4 (Moderate)</span>
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 col-span-2 sm:col-span-1">
            <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[10px] uppercase">
              <Sun className="w-3.5 h-3.5 text-amber-300" />
              <span>Sun Window</span>
            </div>
            <span className="text-base font-bold font-mono text-white mt-1 block">06:08 AM – 06:22 PM</span>
          </div>
        </div>
      </div>

      {/* 7-Day Forecast Grid */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">7-Day Agronomic Forecast</h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {FORECAST_DAYS.map((f, i) => (
            <div
              key={i}
              className={`p-3.5 rounded-2xl border text-center space-y-2 transition-all ${
                i === 0
                  ? 'border-emerald-500 bg-emerald-50/50 shadow-xs'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <span className="text-xs font-bold text-slate-800 block truncate">{f.day}</span>
              <div className="text-2xl">{f.icon}</div>
              <div>
                <div className="text-xs font-black text-slate-900 font-mono">
                  {f.tempMax}° / {f.tempMin}°
                </div>
                <div className="text-[10px] font-mono text-blue-700 font-bold mt-0.5">
                  {f.rainPct}% rain
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
