'use client';

import React, { useState, useEffect } from 'react';
import { farmRepository } from '@/lib/db/repository';
import { IrrigationZone, IrrigationEvent, IrrigationMode, PumpStatus } from '@/lib/types';
import PumpConfirmModal from '@/components/irrigation/PumpConfirmModal';
import {
  Droplets,
  Power,
  Sliders,
  Clock,
  Sparkles,
  AlertCircle,
  Activity,
  CheckCircle2,
  Calendar,
  Layers,
  ArrowRight,
} from 'lucide-react';

export default function IrrigationPage() {
  const [zones, setZones] = useState<IrrigationZone[]>([]);
  const [events, setEvents] = useState<IrrigationEvent[]>([]);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    zone: IrrigationZone | null;
    targetState: 'ON' | 'OFF';
  }>({
    isOpen: false,
    zone: null,
    targetState: 'ON',
  });
  const [toggling, setToggling] = useState(false);

  const loadData = async () => {
    const zoneList = await farmRepository.getIrrigationZones();
    const eventList = await farmRepository.getIrrigationEvents();
    setZones(zoneList);
    setEvents(eventList);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handlePumpClick = (zone: IrrigationZone) => {
    const targetState = zone.pumpStatus === 'ON' ? 'OFF' : 'ON';
    setModalState({
      isOpen: true,
      zone,
      targetState,
    });
  };

  const handleConfirmPump = async () => {
    if (!modalState.zone) return;
    setToggling(true);
    await farmRepository.setPumpStatus(modalState.zone.id, modalState.targetState);
    await loadData();
    setToggling(false);
    setModalState({ isOpen: false, zone: null, targetState: 'ON' });
  };

  const handleModeChange = async (zoneId: string, mode: IrrigationMode) => {
    await farmRepository.setZoneMode(zoneId, mode);
    await loadData();
  };

  const totalWaterUsed = zones.reduce((acc, z) => acc + z.dailyWaterUsed, 0);
  const totalWaterSaved = zones.reduce((acc, z) => acc + z.waterSavedLiters, 0);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-semibold">
              HYDRAULIC AUTOMATION
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Smart Irrigation & Pump Control Center
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Automated pressure management, telemetry-driven rain delays, and multi-zone distribution
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-white/8 text-right">
            <span className="text-[10px] text-slate-400 block uppercase font-mono">Today Consumed</span>
            <span className="text-base font-bold text-white font-mono">
              {(totalWaterUsed / 1000).toFixed(1)}k L
            </span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-right">
            <span className="text-[10px] text-emerald-400 block uppercase font-mono">Conserved</span>
            <span className="text-base font-bold text-emerald-400 font-mono">
              {(totalWaterSaved / 1000).toFixed(1)}k L
            </span>
          </div>
        </div>
      </div>

      {/* Zone Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {zones.map((zone) => {
          const isPumpOn = zone.pumpStatus === 'ON';
          return (
            <div
              key={zone.id}
              className={`p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border transition-all duration-200 flex flex-col justify-between ${
                isPumpOn
                  ? 'border-cyan-500/50 shadow-xl shadow-cyan-500/10'
                  : 'border-white/8 hover:border-white/15'
              }`}
            >
              <div>
                {/* Zone Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-slate-400 uppercase font-semibold">
                        Zone {zone.id.split('-')[1]} • {zone.area} ac
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                          isPumpOn
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 animate-pulse'
                            : 'bg-slate-800 text-slate-400 border border-white/8'
                        }`}
                      >
                        PUMP {zone.pumpStatus}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mt-1">{zone.name}</h3>
                  </div>

                  {/* Mode Selector */}
                  <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-white/8 text-xs font-mono">
                    {(['AUTO', 'SCHEDULED', 'MANUAL'] as IrrigationMode[]).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => handleModeChange(zone.id, mode)}
                        className={`px-2.5 py-1 rounded-lg transition-all ${
                          zone.mode === mode
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Telemetry Stats Banner */}
                <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-white/6 text-center text-xs mb-4">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Flow Rate</span>
                    <span className="text-sm font-bold text-cyan-400 font-mono mt-0.5 block">
                      {zone.currentFlowRate} L/min
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Valve Status</span>
                    <span
                      className={`text-xs font-bold font-mono mt-0.5 block ${
                        zone.valveStatus === 'OPEN' ? 'text-emerald-400' : 'text-slate-400'
                      }`}
                    >
                      {zone.valveStatus}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Moisture Target</span>
                    <span className="text-xs font-bold text-white font-mono mt-0.5 block">
                      {zone.targetMoistureMin}% – {zone.targetMoistureMax}%
                    </span>
                  </div>
                </div>

                {/* AI Recommendation Banner */}
                {zone.recommendation && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs leading-relaxed mb-4 flex items-start gap-2.5 ${
                      zone.recommendation.action === 'DELAY'
                        ? 'bg-blue-500/10 border-blue-500/30 text-blue-200'
                        : zone.recommendation.action === 'IRRIGATE'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                        : 'bg-slate-800/60 border-white/8 text-slate-300'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-cyan-400" />
                    <div className="flex-1">
                      <div className="font-bold flex items-center justify-between">
                        <span>AI RECOMMENDATION: {zone.recommendation.action}</span>
                        {zone.recommendation.estimatedWaterSavingLiters > 0 && (
                          <span className="font-mono text-[11px] text-emerald-300">
                            Save ~{zone.recommendation.estimatedWaterSavingLiters.toLocaleString()} L
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] opacity-90">{zone.recommendation.reason}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Pump Toggle Button */}
              <div className="pt-4 border-t border-white/8 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-mono">
                  Assigned: {zone.assignedFields.join(', ')}
                </span>

                <button
                  onClick={() => handlePumpClick(zone)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md ${
                    isPumpOn
                      ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/20'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 shadow-emerald-600/20'
                  }`}
                >
                  <Power className="w-4 h-4" />
                  <span>{isPumpOn ? 'Stop Pump (Safety)' : 'Start Pump (Manual)'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Irrigation History Log Table */}
      <div className="p-6 rounded-2xl bg-[#111827]/80 backdrop-blur-md border border-white/8 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Recent Irrigation Event Logs
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-mono">Logged via SCADA Controller</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 uppercase font-mono text-[10px] border-b border-white/8">
              <tr>
                <th className="py-3 px-4">Zone / Destination</th>
                <th className="py-3 px-4">Start Time</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Water Volume</th>
                <th className="py-3 px-4">Mode</th>
                <th className="py-3 px-4">Trigger Justification</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6 font-mono text-slate-300">
              {events.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-semibold text-white">{evt.zoneName}</td>
                  <td className="py-3 px-4 text-slate-400">
                    {new Date(evt.startTime).toLocaleTimeString([], {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="py-3 px-4">{evt.durationMinutes} min</td>
                  <td className="py-3 px-4 text-cyan-400 font-bold">
                    {evt.waterUsedLiters.toLocaleString()} L
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full bg-slate-800 border border-white/8 text-[10px]">
                      {evt.mode}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-sans text-slate-400 max-w-xs truncate">
                    {evt.triggerReason}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        evt.status === 'COMPLETED'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : evt.status === 'IN_PROGRESS'
                          ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 animate-pulse'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {evt.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Safety Modal */}
      <PumpConfirmModal
        isOpen={modalState.isOpen}
        zone={modalState.zone}
        targetState={modalState.targetState}
        onConfirm={handleConfirmPump}
        onClose={() => setModalState({ isOpen: false, zone: null, targetState: 'ON' })}
        loading={toggling}
      />
    </div>
  );
}
