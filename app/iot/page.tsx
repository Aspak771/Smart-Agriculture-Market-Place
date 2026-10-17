'use client';

import React, { useState, useEffect } from 'react';
import { farmRepository } from '@/lib/db/repository';
import { Device, DeviceStatus, DeviceType } from '@/lib/types';
import { getDeviceStatusClass } from '@/lib/utils';
import {
  Cpu,
  Search,
  Filter,
  Battery,
  Wifi,
  Clock,
  Radio,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';
import Link from 'next/link';

export default function IoTPage() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const loadData = async () => {
    const list = await farmRepository.getDevices();
    setDevices(list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filtered = devices.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.deviceId.toLowerCase().includes(search.toLowerCase()) ||
      d.deviceType.toLowerCase().includes(search.toLowerCase()) ||
      (d.fieldName && d.fieldName.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'ALL' || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const onlineCount = devices.filter((d) => d.status === 'ONLINE').length;
  const warningCount = devices.filter((d) => d.status === 'WARNING').length;

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-semibold">
              TELEMETRY HARDWARE
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            IoT Edge Device Fleet & Sensor Mesh
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Real-time battery diagnostics, LoRaWAN signal quality, and sensor gateway telemetry
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/farmer/iot"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
          >
            <Radio className="w-4 h-4" />
            <span>Live 5-Sensor Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-right">
            <span className="text-[10px] text-emerald-400 block uppercase font-mono">Mesh Status</span>
            <span className="text-base font-bold text-emerald-400 font-mono">
              {onlineCount} / {devices.length} Online
            </span>
          </div>
          {warningCount > 0 && (
            <div className="px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-right">
              <span className="text-[10px] text-amber-400 block uppercase font-mono">Warnings</span>
              <span className="text-base font-bold text-amber-400 font-mono">{warningCount} Active</span>
            </div>
          )}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-2xl bg-[#111827]/80 border border-white/8">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search device name, ID, type..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900/90 border border-white/8 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          {['ALL', 'ONLINE', 'WARNING', 'OFFLINE', 'MAINTENANCE'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-all shrink-0 ${
                statusFilter === status
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/6'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Device Table */}
      <div className="rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 uppercase font-mono text-[10px] border-b border-white/8">
              <tr>
                <th className="py-3.5 px-4">Device / Hardware ID</th>
                <th className="py-3.5 px-4">Type & Sensor Class</th>
                <th className="py-3.5 px-4">Assigned Location</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Battery</th>
                <th className="py-3.5 px-4">Signal (LoRa)</th>
                <th className="py-3.5 px-4">Current Reading</th>
                <th className="py-3.5 px-4">Firmware</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6 font-mono text-slate-300">
              {filtered.map((device) => {
                const statusTheme = getDeviceStatusClass(device.status);
                return (
                  <tr key={device.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-sans font-bold text-white text-sm">{device.name}</div>
                      <div className="text-[11px] text-slate-500 font-mono">{device.deviceId}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-sans text-slate-300 font-medium block">
                        {device.deviceType}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-sans text-slate-400">
                      {device.fieldName || 'Central Hub'}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${statusTheme.badge}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${statusTheme.dot}`} />
                        <span>{device.status}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <Battery
                          className={`w-4 h-4 ${
                            device.batteryLevel < 30 ? 'text-amber-400' : 'text-emerald-400'
                          }`}
                        />
                        <span className={device.batteryLevel < 30 ? 'text-amber-400 font-bold' : ''}>
                          {device.batteryLevel}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1 text-slate-400">
                        <Wifi className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{device.signalStrength} dBm</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-cyan-300 font-bold">
                      {device.currentReading ? `${device.currentReading} ${device.readingUnit || ''}` : 'Active'}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">{device.firmwareVersion}</td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/iot/${device.id}`}
                        className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-sans font-semibold text-xs"
                      >
                        <span>Telemetry</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
