'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Cpu,
  Droplets,
  Thermometer,
  CloudSun,
  FlaskConical,
  BatteryCharging,
  Wifi,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  CloudRain,
  Gauge,
  RefreshCw,
  Send,
  Sliders,
  CheckCircle2,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import SensorCard from '@/components/iot/SensorCard';
import IoTDashboardSummary from '@/components/iot/IoTDashboardSummary';
import IoTTelemetryCharts from '@/components/iot/IoTTelemetryCharts';

export default function FarmerIoTPage() {
  const { iotAlerts } = useMarketplace();

  // State
  const [liveData, setLiveData] = useState<any>(null);
  const [historyData, setHistoryData] = useState<any[]>([]);
  const [currentRange, setCurrentRange] = useState<'1h' | '24h' | '7d' | '30d'>('24h');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [simulating, setSimulating] = useState(false);
  const [testStatusMsg, setTestStatusMsg] = useState<string | null>(null);

  // Fetch Live Data
  const fetchLiveData = useCallback(async () => {
    try {
      const res = await fetch('/api/iot/live');
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          setLiveData(json);
          setFetchError(null);
        }
      } else {
        setFetchError(`Backend returned HTTP status ${res.status}`);
      }
    } catch (err: any) {
      console.error('Failed to fetch live telemetry:', err);
      setFetchError(err.message || 'Network error fetching live telemetry');
    }
  }, []);

  // Fetch History Data
  const fetchHistoryData = useCallback(async (range: '1h' | '24h' | '7d' | '30d') => {
    try {
      const res = await fetch(`/api/iot/history?range=${range}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setHistoryData(json.data);
        }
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

  // Initial load
  useEffect(() => {
    setIsLoading(true);
    Promise.all([fetchLiveData(), fetchHistoryData(currentRange)]).finally(() => {
      setIsLoading(false);
    });
  }, [fetchLiveData, fetchHistoryData, currentRange]);

  // Polling loop
  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
      fetchLiveData();
    }, 3000);
    return () => clearInterval(interval);
  }, [autoRefresh, fetchLiveData]);

  // Send a test hardware HTTP packet (representative ESP32 telemetry)
  const handleSimulateHardwarePacket = async () => {
    setSimulating(true);
    setTestStatusMsg(null);
    try {
      // Representative test telemetry matching the physical setup (5 sensors active, pH disconnected)
      const res = await fetch('/api/iot/telemetry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          device_id: 'esp32-agri-01',
          device_name: 'ESP32 Precision Station',
          is_live_hardware: 1,
          connection_mode: 'WIFI_HTTP',
          dht22_temp_c: 28.5,
          dht22_humidity_pct: 62.0,
          probe_temp_c: 24.8,
          rain_detected: 0,
          rain_raw_adc: 3950,
          ph_value: null, // Physical pH probe not connected
          ph_raw_adc: null,
          soil_moisture_pct: 54.0,
          soil_moisture_raw_adc: 2150,
          battery_pct: 98.0,
          signal_rssi: -58,
        }),
      });

      if (res.ok) {
        setTestStatusMsg('HTTP POST accepted & verified in MySQL! Status is now HARDWARE LIVE (Wi-Fi HTTP).');
        await refreshAll();
      } else {
        const errJson = await res.json().catch(() => null);
        setTestStatusMsg(`API Error (${res.status}): ${errJson?.error || 'Failed to ingest packet'}`);
      }
    } catch (err: any) {
      setTestStatusMsg(`Error: ${err.message}`);
    } finally {
      setSimulating(false);
    }
  };

  const sensors = liveData?.sensors;

  // Determine pH badge
  const phStatus = sensors?.phSensor?.status || 'neutral';
  const phBadgeVariant =
    phStatus === 'neutral' ? 'optimal' : phStatus === 'acidic' ? 'warning' : 'neutral';

  // Determine moisture badge
  const moistCondition = sensors?.soilMoisture?.condition || 'Optimal';
  const moistBadgeVariant =
    moistCondition === 'Optimal' ? 'optimal' : moistCondition === 'Low' || moistCondition === 'High' ? 'warning' : 'critical';

  return (
    <div className="space-y-6">
      {/* 1. Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>REAL-TIME IOT TELEMETRY BUS • MYSQL PERSISTENCE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            IoT Multi-Sensor Monitoring Platform
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Continuous real-time telemetry from connected Arduino/ESP32 hardware: DHT22, Temperature Probe, Rain Detector, pH & Soil Moisture.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Auto Refresh Toggle */}
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
              autoRefresh
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-emerald-500 animate-ping' : 'bg-slate-400'}`} />
            <span>Auto-Refresh: {autoRefresh ? 'ON (3s)' : 'PAUSED'}</span>
          </button>

          <button
            onClick={refreshAll}
            disabled={isRefreshing}
            className="px-3 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Sync</span>
          </button>

          <Link
            href="/farmer/irrigation"
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold shadow-sm transition-colors flex items-center gap-1.5"
          >
            <Droplets className="w-4 h-4" />
            <span>Smart Irrigation</span>
          </Link>

          <Link
            href="/farmer/iot-alerts"
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold transition-colors"
          >
            System Alerts ({iotAlerts.length})
          </Link>
        </div>
      </div>

      {/* 2. Error Alert Banner (if backend unreachable) */}
      {fetchError && (
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>Telemetry Bus Notice: {fetchError}. Ensure backend server is running on port 3000.</span>
          </div>
          <button
            onClick={() => refreshAll()}
            className="px-3 py-1 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shrink-0 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* 3. Top Summary KPI Banner */}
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

      {/* 4. Six Dedicated Sensor Cards */}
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

        {/* SENSOR 5: Soil Moisture Sensor */}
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
          calibrationNotes="Target: 45 – 70%"
        />

        {/* SENSOR 6: pH of the Soil Sensor */}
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

      {/* 4. Historical Time-Series Graphs (All 5 Sensors) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Continuous Telemetry History & Trends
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

      {/* 5. Hardware Connection & Test Console */}
      <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-xs font-bold border border-emerald-500/30">
                HARDWARE INTEGRATION BRIDGE
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Baud: 115200 • Serial & Wi-Fi Ready
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mt-1">
              Arduino / ESP32 Physical Device Status
            </h3>
          </div>

          <button
            onClick={handleSimulateHardwarePacket}
            disabled={simulating}
            className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs flex items-center gap-2 transition-all shadow-md shadow-emerald-900/40"
          >
            <Send className={`w-4 h-4 ${simulating ? 'animate-bounce' : ''}`} />
            <span>Send Test Hardware Packet</span>
          </button>
        </div>

        {testStatusMsg && (
          <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{testStatusMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
            <span className="text-slate-400 block text-[11px]">Hardware Connection State</span>
            <div className="text-base font-bold text-white flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  liveData?.connectionStatus === 'ONLINE'
                    ? 'bg-emerald-400 animate-pulse'
                    : liveData?.connectionStatus === 'STALE'
                    ? 'bg-amber-400'
                    : 'bg-slate-500'
                }`}
              />
              <span>
                {liveData?.connectionStatus === 'ONLINE'
                  ? `HARDWARE ONLINE (${liveData?.connectionMode === 'WIFI_HTTP' ? 'Wi-Fi HTTP' : 'USB Serial'})`
                  : liveData?.connectionStatus === 'STALE'
                  ? 'HARDWARE STALE'
                  : 'DEVICE OFFLINE'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 pt-1">
              {liveData?.connectionStatus === 'ONLINE'
                ? `Receiving live telemetry packets via ${liveData?.connectionMode === 'WIFI_HTTP' ? 'Wi-Fi HTTP' : 'USB Serial'}.`
                : liveData?.connectionStatus === 'STALE'
                ? 'Last packet received recently, waiting for next scheduled transmission.'
                : 'No recent hardware packets. Displaying baseline historical records.'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
            <span className="text-slate-400 block text-[11px]">Supported Firmware Protocols</span>
            <div className="text-white font-bold text-sm">Wi-Fi HTTP & USB Serial</div>
            <p className="text-[11px] text-slate-400 pt-1">
              ESP32 HTTP sketch and Arduino Uno serial sketch available in <code className="text-emerald-400 font-bold">firmware/</code>.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
            <span className="text-slate-400 block text-[11px]">HTTP POST Ingestion Endpoint</span>
            <div className="text-emerald-400 font-bold text-sm">/api/iot/telemetry</div>
            <p className="text-[11px] text-slate-400 pt-1">
              Accepts JSON packets directly from ESP32 over local Wi-Fi or internet.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
