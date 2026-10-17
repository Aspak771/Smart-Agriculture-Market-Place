'use client';

import React, { useState } from 'react';
import {
  Settings,
  Sliders,
  Bell,
  Radio,
  Key,
  Globe,
  Save,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

export default function SettingsPage() {
  const [unitSystem, setUnitSystem] = useState<'METRIC' | 'IMPERIAL'>('METRIC');
  const [pollInterval, setPollInterval] = useState('10');
  const [moistureMin, setMoistureMin] = useState('45');
  const [moistureMax, setMoistureMax] = useState('70');
  const [weatherApiKey, setWeatherApiKey] = useState('••••••••••••••••••••••••');
  const [aiApiKey, setAiApiKey] = useState('••••••••••••••••••••••••');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-slate-800 border border-white/10 text-slate-300 text-xs font-mono font-semibold">
              PREFERENCES & ENGINE CONFIG
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Platform Settings & Threshold Configuration
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Set agronomic thresholds, unit systems, LoRaWAN polling intervals, and secure API keys
          </p>
        </div>

        {saved && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold animate-in fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings Saved Successfully</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
        {/* Agronomic Thresholds */}
        <div className="p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-base">
            <Sliders className="w-5 h-5 text-emerald-400" />
            <span>Soil Moisture & Irrigation Thresholds</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 uppercase font-mono font-semibold mb-1.5">
                Target Moisture Minimum (% Trigger)
              </label>
              <input
                type="number"
                value={moistureMin}
                onChange={(e) => setMoistureMin(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white font-mono focus:outline-none focus:border-emerald-500"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                Irrigation recommendations activate when root zone drops below this value.
              </span>
            </div>

            <div>
              <label className="block text-slate-300 uppercase font-mono font-semibold mb-1.5">
                Target Moisture Maximum (% Saturation)
              </label>
              <input
                type="number"
                value={moistureMax}
                onChange={(e) => setMoistureMax(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white font-mono focus:outline-none focus:border-emerald-500"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                Automatic pump cutoff threshold to prevent waterlogging and root rot.
              </span>
            </div>
          </div>
        </div>

        {/* Telemetry & Units */}
        <div className="p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-base">
            <Globe className="w-5 h-5 text-cyan-400" />
            <span>Measurement Units & Ingestion Frequency</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 uppercase font-mono font-semibold mb-1.5">
                Measurement Standard
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setUnitSystem('METRIC')}
                  className={`flex-1 py-2.5 rounded-xl font-mono font-semibold transition-all ${
                    unitSystem === 'METRIC'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-slate-900 text-slate-400 border border-white/8'
                  }`}
                >
                  Metric (°C, mm, L)
                </button>
                <button
                  type="button"
                  onClick={() => setUnitSystem('IMPERIAL')}
                  className={`flex-1 py-2.5 rounded-xl font-mono font-semibold transition-all ${
                    unitSystem === 'IMPERIAL'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-slate-900 text-slate-400 border border-white/8'
                  }`}
                >
                  Imperial (°F, in, gal)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-slate-300 uppercase font-mono font-semibold mb-1.5">
                IoT Ingestion Polling Interval
              </label>
              <select
                value={pollInterval}
                onChange={(e) => setPollInterval(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white font-mono focus:outline-none focus:border-cyan-500"
              >
                <option value="5">5 Seconds (High Precision Testing)</option>
                <option value="10">10 Seconds (Standard SCADA Telemetry)</option>
                <option value="30">30 Seconds (Low Power Battery Mode)</option>
                <option value="60">60 Seconds (LoRaWAN Duty Cycle)</option>
              </select>
            </div>
          </div>
        </div>

        {/* API Integrations */}
        <div className="p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-base">
            <Key className="w-5 h-5 text-amber-400" />
            <span>Secure Cloud API Providers</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 uppercase font-mono font-semibold mb-1.5">
                Agro-Weather API Key
              </label>
              <input
                type="password"
                value={weatherApiKey}
                onChange={(e) => setWeatherApiKey(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white font-mono focus:outline-none focus:border-amber-500"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                OpenWeather / WeatherAPI credentials (stored server-side in .env).
              </span>
            </div>

            <div>
              <label className="block text-slate-300 uppercase font-mono font-semibold mb-1.5">
                AI Agronomist Engine Key
              </label>
              <input
                type="password"
                value={aiApiKey}
                onChange={(e) => setAiApiKey(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white font-mono focus:outline-none focus:border-amber-500"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                Google Gemini / OpenAI API key for advanced conversational agronomy.
              </span>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs tracking-wide shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02]"
          >
            <Save className="w-4 h-4 stroke-[2.5]" />
            <span>Save Platform Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
}
