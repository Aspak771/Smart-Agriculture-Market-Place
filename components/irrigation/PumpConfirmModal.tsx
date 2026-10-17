'use client';

import React from 'react';
import { AlertTriangle, X, Droplets, Power } from 'lucide-react';
import { IrrigationZone } from '@/lib/types';

interface PumpConfirmModalProps {
  isOpen: boolean;
  zone: IrrigationZone | null;
  targetState: 'ON' | 'OFF';
  onConfirm: () => void;
  onClose: () => void;
  loading?: boolean;
}

export default function PumpConfirmModal({
  isOpen,
  zone,
  targetState,
  onConfirm,
  onClose,
  loading = false,
}: PumpConfirmModalProps) {
  if (!isOpen || !zone) return null;

  const isTurningOn = targetState === 'ON';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-md rounded-2xl bg-[#0f172a] border border-white/10 shadow-2xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center ${
              isTurningOn
                ? 'bg-amber-500/15 border border-amber-500/30 text-amber-400'
                : 'bg-rose-500/15 border border-rose-500/30 text-rose-400'
            }`}
          >
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              {isTurningOn ? 'Confirm Pump Activation' : 'Confirm Pump Deactivation'}
            </h3>
            <p className="text-xs text-slate-400">High-pressure hydraulic safety override</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/90 border border-white/8 space-y-2 text-xs text-slate-300 mb-5">
          <p className="font-semibold text-white">
            You are about to switch the primary variable-frequency pump for:
          </p>
          <p className="font-mono text-emerald-400 font-bold text-sm">{zone.name}</p>
          <p className="text-slate-400 text-[11px] pt-1">
            {isTurningOn
              ? 'This will open motorized zone valves and pressurize drip emitters to 3.8 bar (~220 L/min).'
              : 'This will immediately close flow valves and ramp down pump RPM to zero.'}
          </p>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-white text-xs font-semibold transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg flex items-center gap-2 ${
              isTurningOn
                ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 shadow-emerald-600/20'
                : 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/20'
            }`}
          >
            <Power className="w-4 h-4" />
            <span>{isTurningOn ? 'Confirm & Start Pump' : 'Confirm & Stop Pump'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
