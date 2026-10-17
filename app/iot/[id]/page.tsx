import React from 'react';
import { farmRepository } from '@/lib/db/repository';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getDeviceStatusClass } from '@/lib/utils';
import {
  Cpu,
  ArrowLeft,
  Battery,
  Wifi,
  Radio,
  Clock,
  Activity,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface DeviceDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function DeviceDetailPage({ params }: DeviceDetailPageProps) {
  const { id } = await params;
  const device = await farmRepository.getDeviceById(id);

  if (!device) {
    notFound();
  }

  const statusTheme = getDeviceStatusClass(device.status);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Back button */}
      <div>
        <Link
          href="/iot"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 font-medium mb-3 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to IoT Device Fleet</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/8">
          <div>
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${statusTheme.badge}`}>
                {device.status}
              </span>
              <span className="text-xs text-slate-400 font-mono">EUI: {device.deviceId}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
              {device.name}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Type: {device.deviceType} • Location: {device.fieldName || 'Central Operations'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-slate-900 border border-white/8 text-right">
              <span className="text-[10px] text-slate-400 block uppercase font-mono">Battery Life</span>
              <span className="text-base font-bold text-white font-mono">{device.batteryLevel}%</span>
            </div>
            <div className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-right">
              <span className="text-[10px] text-cyan-400 block uppercase font-mono">Signal Strength</span>
              <span className="text-base font-bold text-cyan-400 font-mono">{device.signalStrength} dBm</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hardware Specs */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#111827]/80 border border-white/8">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Firmware</span>
          <span className="text-sm font-bold text-white font-mono mt-0.5 block">{device.firmwareVersion}</span>
        </div>
        <div className="p-4 rounded-xl bg-[#111827]/80 border border-white/8">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">IP / Mesh Network</span>
          <span className="text-sm font-bold text-white font-mono mt-0.5 block">{device.ipAddress || '192.168.10.x'}</span>
        </div>
        <div className="p-4 rounded-xl bg-[#111827]/80 border border-white/8">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Last Ping</span>
          <span className="text-sm font-bold text-emerald-400 font-mono mt-0.5 block">{device.lastSeen}</span>
        </div>
        <div className="p-4 rounded-xl bg-[#111827]/80 border border-white/8">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Latest Value</span>
          <span className="text-sm font-bold text-cyan-400 font-mono mt-0.5 block">
            {device.currentReading} {device.readingUnit || ''}
          </span>
        </div>
      </div>

      {/* Live SCADA Telemetry Stream Box */}
      <div className="p-6 rounded-2xl bg-[#111827]/80 border border-white/8 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Live Sensor Bus Telemetry Packet Feed
            </h3>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono">
            POLLING (10s)
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-emerald-400 border border-white/6 space-y-2 max-h-56 overflow-y-auto">
          <div>[2026-09-10 15:22:04] RX: EUI={device.deviceId} RSSI={device.signalStrength}dBm SNR=9.2 BATT={device.batteryLevel}% VAL={device.currentReading} OK</div>
          <div>[2026-09-10 15:21:54] RX: EUI={device.deviceId} RSSI={device.signalStrength}dBm SNR=9.5 BATT={device.batteryLevel}% VAL={device.currentReading} OK</div>
          <div>[2026-09-10 15:21:44] RX: EUI={device.deviceId} RSSI={device.signalStrength}dBm SNR=9.1 BATT={device.batteryLevel}% VAL={device.currentReading} OK</div>
          <div>[2026-09-10 15:21:34] RX: EUI={device.deviceId} CRC_CHECK=PASS PROTOCOL=LoRaWAN_1.0.4 CLOUD_INGEST=ACK</div>
        </div>
      </div>
    </div>
  );
}
