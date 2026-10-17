'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Droplets,
  Power,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Play,
  Square,
  Sparkles,
  ChevronLeft,
  X,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function SmartIrrigationPage() {
  const { irrigationZone, togglePump } = useMarketplace();

  const [autoMode, setAutoMode] = useState(irrigationZone.isAutoEnabled);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState(30);

  const handleTogglePumpWithConfirm = () => {
    if (!irrigationZone.isPumpRunning) {
      setShowConfirmModal(true);
    } else {
      togglePump();
    }
  };

  const confirmStartPump = () => {
    togglePump();
    setShowConfirmModal(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/farmer/iot"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-emerald-700"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to IoT Fleet</span>
        </Link>
        <span className="text-xs font-mono font-bold text-cyan-800 bg-cyan-100 px-3 py-1 rounded-full">
          SMART VALVE CONTROLLER
        </span>
      </div>

      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Smart Drip Irrigation Automation
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Automated soil moisture threshold triggering with weather-predictive rain delay holds.
        </p>
      </div>

      {/* Main Status Hero Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6">
        {/* Toggle & Pump Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white transition-all shadow-md ${
                irrigationZone.isPumpRunning ? 'bg-emerald-600 animate-pulse' : 'bg-slate-800'
              }`}
            >
              <Droplets className="w-8 h-8 stroke-[2.5]" />
            </div>
            <div>
              <div className="text-xs font-mono text-slate-400 uppercase font-bold">Central Pump Station</div>
              <h2 className="text-xl font-black text-slate-900">
                {irrigationZone.isPumpRunning ? 'PUMP ACTIVE (DISPENSING)' : 'PUMP STANDBY'}
              </h2>
              <span className="text-xs text-slate-500 font-medium">
                Target Zone: Field Block A & B (Drip lateral lines)
              </span>
            </div>
          </div>

          {/* Automatic Irrigation Toggle */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200/80">
            <div>
              <span className="text-xs font-bold text-slate-800 block">Automatic AI Irrigation</span>
              <span className="text-[11px] text-slate-500">
                {autoMode ? 'Auto ON (Sensor Guided)' : 'Manual Mode Only'}
              </span>
            </div>
            <button
              onClick={() => setAutoMode(!autoMode)}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
                autoMode ? 'bg-emerald-600 justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-md" />
            </button>
          </div>
        </div>

        {/* Moisture Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-cyan-50 border border-cyan-100">
            <span className="text-cyan-800 block text-[10px] uppercase font-mono font-bold">
              Current Soil Moisture
            </span>
            <span className="text-2xl font-black text-cyan-950 font-mono mt-1 block">
              {irrigationZone.currentSoilMoisture}%
            </span>
            <span className="text-[10px] text-cyan-700 mt-1 block">Field Root Zone Avg</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-mono font-bold">
              Recommended Threshold
            </span>
            <span className="text-2xl font-black text-slate-900 font-mono mt-1 block">
              {irrigationZone.targetMoistureThreshold}%
            </span>
            <span className="text-[10px] text-slate-500 mt-1 block">Optimal for Fruiting</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-mono font-bold">
              Last Watered
            </span>
            <span className="text-sm font-bold text-slate-800 mt-1 block">
              {irrigationZone.lastWateredTime}
            </span>
            <span className="text-[10px] text-slate-500 mt-1 block">45 mins cycle</span>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
            <span className="text-emerald-800 block text-[10px] uppercase font-mono font-bold">
              Next Scheduled
            </span>
            <span className="text-sm font-bold text-emerald-950 mt-1 block">
              {irrigationZone.nextScheduledWatering}
            </span>
            <span className="text-[10px] text-emerald-700 mt-1 block">Weather adaptive</span>
          </div>
        </div>

        {/* Water Saving Metric Card */}
        <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-emerald-600" />
            <div>
              <span className="font-bold text-emerald-900">Conservation Telemetry:</span>
              <p className="text-[11px] text-emerald-700">
                Weather rain hold saved <strong className="font-mono">18,500 Liters</strong> of water & ₹140 pumping power today.
              </p>
            </div>
          </div>
        </div>

        {/* Manual Irrigation Trigger Button */}
        <div className="pt-2">
          <button
            onClick={handleTogglePumpWithConfirm}
            className={`w-full py-4 rounded-2xl font-black text-sm tracking-wide shadow-lg flex items-center justify-center gap-2 transition-all ${
              irrigationZone.isPumpRunning
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/20'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20 hover:scale-[1.01]'
            }`}
          >
            {irrigationZone.isPumpRunning ? (
              <>
                <Square className="w-4 h-4 fill-white" />
                <span>Stop Irrigation Pump</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Start Manual Irrigation Pulse</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Safety Confirmation Modal (Required by user prompt) */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <div className="w-12 h-12 rounded-2xl bg-cyan-100 text-cyan-800 flex items-center justify-center mx-auto">
              <Droplets className="w-6 h-6 stroke-[2.5]" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="font-black text-lg text-slate-900">Start Irrigation?</h3>
              <p className="text-xs text-slate-500">
                Estimated 450 Liters of water will be dispensed to Zone 1 lateral lines.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase font-mono">
                Duration (Minutes)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[15, 30, 45].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setSelectedDuration(d)}
                    className={`py-2 rounded-xl text-xs font-bold font-mono border transition-colors ${
                      selectedDuration === d
                        ? 'bg-cyan-600 text-white border-cyan-600'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {d} Mins
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmStartPump}
                className="py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold shadow-md"
              >
                Confirm & Start
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
