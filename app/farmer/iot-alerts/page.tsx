'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Cpu,
  ChevronLeft,
  Clock,
  Filter,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import { IoTAlertItem } from '@/lib/types/marketplace';

export default function IoTAlertsPage() {
  const { iotAlerts } = useMarketplace();
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'Normal' | 'Warning' | 'Critical'>('ALL');

  const ALL_SYSTEM_ALERTS: IoTAlertItem[] = [
    ...iotAlerts,
    {
      id: 'alert-4',
      nodeName: 'Sensor Node B2',
      zone: 'Carrot & Root Zone',
      level: 'Warning',
      title: 'Low Soil Moisture (44%)',
      message: 'Volumetric moisture below target 45% threshold. Smart irrigation scheduled.',
      timestamp: 'Today 10:14 AM',
    },
    {
      id: 'alert-5',
      nodeName: 'Canopy Node D1',
      zone: 'Greenhouse 2',
      level: 'Critical',
      title: 'High Humidity Warning (88%)',
      message: 'Persistent humidity above 85% increases fungal spore germination risk. Ventilate immediately.',
      timestamp: 'Yesterday 11:40 PM',
    },
    {
      id: 'alert-6',
      nodeName: 'Mesh Repeater 03',
      zone: 'East Perimeter',
      level: 'Critical',
      title: 'Sensor Node Disconnected',
      message: 'No LoRa heartbeat received in 15 minutes. Check solar battery terminal or physical obstruction.',
      timestamp: 'Yesterday 04:20 PM',
    },
    {
      id: 'alert-7',
      nodeName: 'Soil Probe A2',
      zone: 'Tomato Zone 1',
      level: 'Warning',
      title: 'Abnormal Soil Condition / Acidic pH',
      message: 'pH dropped to 5.4. Bio-lime top-dressing recommended to restore neutral 6.5 buffer.',
      timestamp: '2 days ago',
    },
  ];

  const filtered = ALL_SYSTEM_ALERTS.filter((a) => {
    if (levelFilter === 'ALL') return true;
    return a.level === levelFilter;
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/farmer/iot"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-emerald-700"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to IoT Monitoring</span>
        </Link>
        <span className="text-xs font-mono font-bold bg-slate-100 text-slate-800 px-3 py-1 rounded-full">
          HARDWARE TELEMETRY LOG
        </span>
      </div>

      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          IoT Hardware & Sensor System Alerts
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Real-time incident log for battery status, sensor anomalies, and automated irrigation triggers.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {(['ALL', 'Critical', 'Warning', 'Normal'] as const).map((lvl) => (
          <button
            key={lvl}
            onClick={() => setLevelFilter(lvl as any)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
              levelFilter === lvl
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {lvl === 'ALL' ? 'All Alerts' : `${lvl} Alerts`}
          </button>
        ))}
      </div>

      {/* Alerts Feed */}
      <div className="space-y-3">
        {filtered.map((alert) => {
          const isCrit = alert.level === 'Critical';
          const isWarn = alert.level === 'Warning';

          return (
            <div
              key={alert.id}
              className={`p-5 rounded-3xl border transition-all shadow-xs flex items-start gap-4 ${
                isCrit
                  ? 'bg-rose-50/60 border-rose-200'
                  : isWarn
                  ? 'bg-amber-50/60 border-amber-200'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                  isCrit
                    ? 'bg-rose-100 text-rose-700'
                    : isWarn
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {isCrit ? (
                  <AlertCircle className="w-5 h-5" />
                ) : isWarn ? (
                  <AlertTriangle className="w-5 h-5" />
                ) : (
                  <CheckCircle2 className="w-5 h-5" />
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-slate-900">{alert.title}</h3>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase ${
                      isCrit
                        ? 'bg-rose-200/80 text-rose-900'
                        : isWarn
                        ? 'bg-amber-200/80 text-amber-900'
                        : 'bg-emerald-200/80 text-emerald-900'
                    }`}
                  >
                    {alert.level}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{alert.message}</p>

                <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>{alert.nodeName} • {alert.zone}</span>
                  <span>{alert.timestamp}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
