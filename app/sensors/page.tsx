'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Thermometer,
  Droplets,
  CloudRain,
  FlaskConical,
  Gauge,
  Wifi,
  Radio,
  Clock,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  RefreshCw,
  Send,
  Layers,
} from 'lucide-react';
import SensorCard from '@/components/iot/SensorCard';
import IoTDashboardSummary from '@/components/iot/IoTDashboardSummary';
import IoTTelemetryCharts from '@/components/iot/IoTTelemetryCharts';

export default function SensorsPage() {
  const [liveData, setLiveData] = useState<any>(null);
  const [historyData, setHistoryData] = useState<any[]>([]);
  const [currentRange, setCurrentRange] = useState<'1h' | '24h' | '7d' | '30d'>('24h');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const fetchLiveData = useCallback(async () => {
    try {
      const res = await fetch('/api/iot/live');
      if (res.ok) {
        const json = await res.json();
        if (json.success) setLiveData(json);
      }
    } catch (err) {
      console.error('Failed to fetch live telemetry:', err);
    }
  }, []);

  const fetchHistoryData = useCallback(async (range: '1h' | '24h' | '7d' | '30d') => {
    try {
      const res = await fetch(`/api/iot/history?range=${range}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) setHistoryData(json.data);
      }
    } catch (err) {
      console.error('Failed to fetch history telemetry:', err);
    }
  }, []);

  const refreshAll = async () => {
    setIsRefreshing(true);
    await Promise.all([fetchLiveData(), fetchHistoryData(currentRange)]);
    setIsRefreshing(false);
  };

  useEffect(() => {
    setIsLoading(true);
    Promise.all([fetchLiveData(), fetchHistoryData(currentRange)]).finally(() => {
      setIsLoading(false);
    });
  }, [fetchLiveData, fetchHistoryData, currentRange]);

  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(fetchLiveData, 3000);
    return () => clearInterval(interval);
  }, [autoRefresh, fetchLiveData]);

  const sensors = liveData?.sensors;
  const phStatus = sensors?.phSensor?.status || 'neutral';
  const phBadgeVariant = phStatus === 'neutral' ? 'optimal' : 'warning';
  const moistCondition = sensors?.soilMoisture?.condition || 'Optimal';
  const moistBadgeVariant =
    moistCondition === 'Optimal' ? 'optimal' : moistCondition === 'Low' || moistCondition === 'High' ? 'warning' : 'critical';

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-mono font-bold">
              MULTI-SPECTRAL HARDWARE SENSOR BUS
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Real-Time Agricultural Sensor Telemetry
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Precision monitoring for DHT22, Temperature Probe, Rain Detector, Soil pH, and Soil Moisture sensors.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
              autoRefresh
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-emerald-500 animate-ping' : 'bg-slate-400'}`} />
            <span>{autoRefresh ? 'Live Polling (3s)' : 'Polling Paused'}</span>
          </button>

          <button
            onClick={refreshAll}
            disabled={isRefreshing}
            className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 shadow-2xs"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Summary Banner */}
      <IoTDashboardSummary
        connectionStatus={liveData?.connectionStatus || 'OFFLINE'}
        isLiveHardware={Boolean(liveData?.isLiveHardware)}
        dataSource={liveData?.dataSource || 'Hardware Telemetry Bus'}
        connectionMode={liveData?.connectionMode}
        lastUpdated={liveData?.lastUpdatedRelative || 'Just now'}
        connectedSensorsCount={liveData?.connectedSensorsCount ?? 0}
        totalSensorsCount={liveData?.totalSensorsCount ?? 6}
        temperatureC={sensors?.temperature?.isLive ? sensors?.temperature?.value : null}
        humidityPct={sensors?.humidity?.isLive ? sensors?.humidity?.value : null}
        soilMoisturePct={sensors?.soilMoisture?.isLive ? sensors?.soilMoisture?.value : null}
        soilCondition={sensors?.soilMoisture?.isLive ? sensors?.soilMoisture?.condition : null}
        soilPh={sensors?.phSoil?.isLive ? sensors?.phSoil?.value : null}
        isRainDetected={Boolean(sensors?.rainDetection?.isLive && sensors?.rainDetection?.isRainDetected)}
        onRefresh={refreshAll}
        isRefreshing={isRefreshing}
      />

      {/* 6 Dedicated Sensor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-3 sm:gap-4">
        {/* SENSOR 1: Temperature — DHT22 */}
        <SensorCard
          sensorType="temperature"
          title="Temperature"
          subtitle="DHT22 Ambient"
          primaryValue={sensors?.temperature?.isLive ? sensors?.temperature?.value : null}
          primaryUnit="°C"
          lastKnownValue={sensors?.temperature?.lastKnown}
          sensorStatus={sensors?.temperature?.status || 'OFFLINE'}
          lastUpdated={sensors?.temperature?.lastTimestampRelative || liveData?.lastUpdatedRelative}
          calibrationNotes="Dual Temp & Humidity IC"
        />

        {/* SENSOR 2: Humidity — DHT22 */}
        <SensorCard
          sensorType="humidity"
          title="Humidity"
          subtitle="DHT22 Relative"
          primaryValue={sensors?.humidity?.isLive ? sensors?.humidity?.value : null}
          primaryUnit="%"
          lastKnownValue={sensors?.humidity?.lastKnown}
          sensorStatus={sensors?.humidity?.status || 'OFFLINE'}
          lastUpdated={sensors?.humidity?.lastTimestampRelative || liveData?.lastUpdatedRelative}
          calibrationNotes="Relative Humidity 0-100%"
        />

        {/* SENSOR 3: Temperature in the Soil — DS18B20 */}
        <SensorCard
          sensorType="temperatureSoil"
          title="Temperature in the Soil"
          subtitle="DS18B20 1-Wire"
          primaryValue={sensors?.temperatureSoil?.isLive ? sensors?.temperatureSoil?.value : null}
          primaryUnit="°C"
          lastKnownValue={sensors?.temperatureSoil?.lastKnown}
          sensorStatus={sensors?.temperatureSoil?.status || 'OFFLINE'}
          lastUpdated={sensors?.temperatureSoil?.lastTimestampRelative || liveData?.lastUpdatedRelative}
          calibrationNotes="Sub-surface root probe"
        />

        {/* SENSOR 4: Rain Detection */}
        <SensorCard
          sensorType="rain"
          title="Rain Detection"
          subtitle="Precipitation Sensor"
          primaryValue={sensors?.rainDetection?.isLive ? (sensors?.rainDetection?.isRainDetected ? 'RAIN DETECTED' : 'CLEAR / DRY') : null}
          lastKnownValue={sensors?.rainDetection?.lastKnown}
          sensorStatus={sensors?.rainDetection?.status || 'OFFLINE'}
          rawAdc={sensors?.rainDetection?.isLive ? sensors?.rainDetection?.rawAdc : null}
          lastUpdated={sensors?.rainDetection?.lastTimestampRelative || liveData?.lastUpdatedRelative}
          calibrationNotes="Comparator ADC < 500 = Wet"
        />

        {/* SENSOR 5: Soil Moisture */}
        <SensorCard
          sensorType="soilMoisture"
          title="Soil Moisture"
          subtitle="Capacitive VWC"
          primaryValue={sensors?.soilMoisture?.isLive ? sensors?.soilMoisture?.value : null}
          primaryUnit="%"
          lastKnownValue={sensors?.soilMoisture?.lastKnown}
          condition={sensors?.soilMoisture?.isLive ? sensors?.soilMoisture?.condition : null}
          sensorStatus={sensors?.soilMoisture?.status || 'OFFLINE'}
          rawAdc={sensors?.soilMoisture?.isLive ? sensors?.soilMoisture?.rawAdc : null}
          lastUpdated={sensors?.soilMoisture?.lastTimestampRelative || liveData?.lastUpdatedRelative}
          calibrationNotes="Target root zone: 45–70%"
        />

        {/* SENSOR 6: pH of the Soil */}
        <SensorCard
          sensorType="ph"
          title="pH of the Soil"
          subtitle="Chemical Potential"
          primaryValue={sensors?.phSoil?.isLive ? sensors?.phSoil?.value : null}
          primaryUnit="pH"
          lastKnownValue={sensors?.phSoil?.lastKnown}
          sensorStatus={sensors?.phSoil?.status || 'NOT_CONNECTED'}
          rawAdc={sensors?.phSoil?.isLive ? sensors?.phSoil?.rawAdc : null}
          lastUpdated={sensors?.phSoil?.lastTimestampRelative || liveData?.lastUpdatedRelative}
          calibrationNotes="Electrochemical probe uninstalled"
        />
      </div>

      {/* Historical Time-Series Graphs */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Continuous Telemetry Graphs
          </h2>
          <span className="text-xs font-mono text-slate-500">
            {historyData.length} Stored Readings in View
          </span>
        </div>

        <IoTTelemetryCharts
          data={historyData}
          currentRange={currentRange}
          onRangeChange={(range) => setCurrentRange(range)}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
