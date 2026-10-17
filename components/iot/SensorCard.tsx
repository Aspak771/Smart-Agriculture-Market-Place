'use client';

import React from 'react';
import {
  Thermometer,
  Droplets,
  CloudRain,
  FlaskConical,
  Gauge,
  Wifi,
  Radio,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  Info,
} from 'lucide-react';

export interface SensorCardProps {
  sensorType: 'temperature' | 'humidity' | 'temperatureSoil' | 'rain' | 'ph' | 'soilMoisture' | 'dht22' | 'tempProbe';
  title: string;
  subtitle: string;
  primaryValue: string | number | null;
  primaryUnit?: string;
  lastKnownValue?: string | number | null;
  sensorStatus: 'LIVE' | 'OFFLINE' | 'NO DATA' | 'INVALID READING' | 'NOT_CONNECTED';
  lastUpdated?: string;
  calibrationNotes?: string;
  rawAdc?: number | null;
  condition?: string;
}

export default function SensorCard({
  sensorType,
  title,
  subtitle,
  primaryValue,
  primaryUnit = '',
  lastKnownValue,
  sensorStatus,
  lastUpdated = 'Never',
  calibrationNotes,
  rawAdc,
  condition,
}: SensorCardProps) {
  // Icon and theme config based on sensor type
  const config = {
    temperature: {
      icon: Thermometer,
      accentBg: 'bg-amber-50 text-amber-700 border-amber-200/60',
      badgeColor: 'text-amber-800 bg-amber-100/80',
    },
    humidity: {
      icon: Droplets,
      accentBg: 'bg-cyan-50 text-cyan-700 border-cyan-200/60',
      badgeColor: 'text-cyan-800 bg-cyan-100/80',
    },
    temperatureSoil: {
      icon: Gauge,
      accentBg: 'bg-teal-50 text-teal-700 border-teal-200/60',
      badgeColor: 'text-teal-800 bg-teal-100/80',
    },
    rain: {
      icon: CloudRain,
      accentBg: 'bg-blue-50 text-blue-700 border-blue-200/60',
      badgeColor: 'text-blue-800 bg-blue-100/80',
    },
    ph: {
      icon: FlaskConical,
      accentBg: 'bg-emerald-50 text-emerald-800 border-emerald-200/60',
      badgeColor: 'text-emerald-800 bg-emerald-100/80',
    },
    soilMoisture: {
      icon: Droplets,
      accentBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
      badgeColor: 'text-emerald-800 bg-emerald-100/80',
    },
    dht22: {
      icon: Thermometer,
      accentBg: 'bg-amber-50 text-amber-700 border-amber-200/60',
      badgeColor: 'text-amber-800 bg-amber-100/80',
    },
    tempProbe: {
      icon: Gauge,
      accentBg: 'bg-teal-50 text-teal-700 border-teal-200/60',
      badgeColor: 'text-teal-800 bg-teal-100/80',
    },
  }[sensorType] || {
    icon: Gauge,
    accentBg: 'bg-slate-50 text-slate-700 border-slate-200/60',
    badgeColor: 'text-slate-800 bg-slate-100/80',
  };

  const Icon = config.icon;

  const isLive = sensorStatus === 'LIVE';
  const isNotConnected = sensorStatus === 'NOT_CONNECTED';
  const isNoData = sensorStatus === 'NO DATA';
  const isInvalid = sensorStatus === 'INVALID READING';
  const isOffline = sensorStatus === 'OFFLINE';

  const badgeText = isLive
    ? 'LIVE'
    : isNotConnected
    ? 'NOT CONNECTED'
    : isNoData
    ? 'NO DATA'
    : isInvalid
    ? 'INVALID'
    : 'OFFLINE';

  const badgeStyles = isLive
    ? 'bg-emerald-600 text-white font-extrabold shadow-sm'
    : isNotConnected
    ? 'bg-slate-700 text-white font-bold'
    : isNoData
    ? 'bg-slate-600 text-white font-bold'
    : isInvalid
    ? 'bg-rose-600 text-white font-bold'
    : 'bg-amber-600 text-white font-bold';

  return (
    <div className="flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-white border border-slate-300 shadow-sm hover:shadow-md transition-all min-h-[220px]">
      <div>
        {/* Top Header: Title, Subtitle, and Prominent Badge */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${config.accentBg} shadow-2xs`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h4 className="text-sm font-black text-slate-900 leading-snug truncate" title={title}>
                {title}
              </h4>
              <p className="text-[11px] text-slate-600 font-medium truncate">
                {subtitle}
              </p>
            </div>
          </div>

          <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wide shrink-0 ${badgeStyles}`}>
            {badgeText}
          </span>
        </div>

        {/* Primary Reading Display */}
        <div className="my-2.5">
          {isLive ? (
            <div>
              <div className="flex items-baseline gap-1 font-mono">
                <span className="text-3xl font-black text-slate-950 tracking-tight">
                  {primaryValue != null ? primaryValue : '--'}
                </span>
                {primaryUnit && (
                  <span className="text-sm font-black text-slate-700">
                    {primaryUnit}
                  </span>
                )}
              </div>
              {condition && (
                <div className="text-xs font-mono font-bold text-emerald-800 mt-1">
                  Condition: {condition}
                </div>
              )}
              {rawAdc != null && (
                <div className="text-[11px] font-mono text-slate-600 mt-1">
                  Raw ADC: <strong className="text-slate-800">{rawAdc}</strong>
                </div>
              )}
            </div>
          ) : isOffline ? (
            <div className="py-2">
              <span className="text-2xl sm:text-3xl font-black font-mono text-slate-500 tracking-tight block">
                OFFLINE
              </span>
              <span className="text-xs text-slate-500 font-medium mt-0.5 block">
                {lastUpdated && lastUpdated !== 'Never' ? `Last reading: ${lastUpdated}` : 'Awaiting sensor packet'}
              </span>
            </div>
          ) : isNotConnected ? (
            <div className="py-2">
              <span className="text-xl sm:text-2xl font-black font-mono text-slate-500 tracking-tight block">
                NOT CONNECTED
              </span>
              <span className="text-xs text-slate-500 font-medium mt-0.5 block">
                Hardware probe uninstalled
              </span>
            </div>
          ) : isInvalid ? (
            <div className="py-2">
              <span className="text-xl sm:text-2xl font-black font-mono text-rose-600 tracking-tight block">
                INVALID READING
              </span>
              <span className="text-xs text-rose-600 font-medium mt-0.5 block">
                Signal out of physical bounds
              </span>
            </div>
          ) : (
            <div className="py-2">
              <span className="text-2xl sm:text-3xl font-black font-mono text-slate-400 tracking-tight block">
                NO DATA
              </span>
              <span className="text-xs text-slate-500 font-medium mt-0.5 block">
                No telemetry received yet
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Footer / Connection & Timestamp */}
      <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between text-xs font-semibold">
        <div className="flex items-center gap-1.5">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              isLive
                ? 'bg-emerald-600 animate-pulse'
                : isNotConnected
                ? 'bg-slate-500'
                : isInvalid
                ? 'bg-rose-600'
                : isOffline
                ? 'bg-amber-600'
                : 'bg-slate-400'
            }`}
          />
          <span
            className={
              isLive
                ? 'text-emerald-800 font-black'
                : isNotConnected
                ? 'text-slate-700 font-bold'
                : isInvalid
                ? 'text-rose-800 font-black'
                : isOffline
                ? 'text-amber-800 font-black'
                : 'text-slate-600 font-bold'
            }
          >
            {isLive
              ? 'LIVE'
              : isNotConnected
              ? 'UNCONNECTED'
              : isInvalid
              ? 'INVALID'
              : isOffline
              ? 'OFFLINE'
              : 'NO DATA'}
          </span>
        </div>

        <div className="flex items-center gap-1 text-slate-600 text-[11px] font-mono" title={`Recorded: ${lastUpdated}`}>
          <Clock className="w-3 h-3 text-slate-500 shrink-0" />
          <span className="truncate max-w-[120px]">{lastUpdated}</span>
        </div>
      </div>

      {calibrationNotes && (
        <div className="mt-2 text-[10px] text-slate-700 font-mono bg-slate-100 px-2 py-0.5 rounded">
          {calibrationNotes}
        </div>
      )}
    </div>
  );
}
