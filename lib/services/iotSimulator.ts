/**
 * IoT Sensor Telemetry Simulator
 * Generates realistic agricultural sensor readings following natural diurnal cycles:
 * - Air temperature peaks in mid-afternoon (~14:00 - 15:00) and drops before dawn
 * - Relative humidity is inversely correlated with temperature
 * - Solar radiation follows solar zenith angle
 * - Soil moisture declines gradually through evapotranspiration, then jumps after irrigation/rain
 */

export interface LiveTelemetryReading {
  timestamp: string;
  hour: number;
  soilMoisturePct: number;
  ambientTempC: number;
  humidityPct: number;
  solarRadiationWm2: number;
  waterFlowLpm: number;
  soilPh: number;
  nitrogenMgKg: number;
  phosphorusMgKg: number;
  potassiumMgKg: number;
}

export function getDiurnalCurve(baseTime = new Date()): LiveTelemetryReading[] {
  const readings: LiveTelemetryReading[] = [];
  const currentHour = baseTime.getHours();

  for (let i = 23; i >= 0; i--) {
    const targetTime = new Date(baseTime.getTime() - i * 60 * 60 * 1000);
    const hour = targetTime.getHours();

    // Diurnal temperature curve: low at 06:00 (15°C), peak at 15:00 (29°C)
    const solarFactor = Math.sin(((hour - 6) / 12) * Math.PI);
    const dayFactor = Math.max(0, solarFactor);

    const temp = Number((16.0 + 13.0 * Math.sin(((hour - 8) / 24) * 2 * Math.PI + 0.5)).toFixed(1));
    const humidity = Number((82.0 - 36.0 * dayFactor + (Math.sin(hour) * 2)).toFixed(0));
    const solar = Number((dayFactor > 0 ? dayFactor * 920 : 0).toFixed(0));

    // Soil moisture gently drops during daylight, jumps slightly around 22:00 if irrigated
    const moisture = Number((62.0 + Math.cos((hour / 24) * 2 * Math.PI) * 4.5).toFixed(1));

    readings.push({
      timestamp: targetTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      hour,
      soilMoisturePct: moisture,
      ambientTempC: temp,
      humidityPct: Math.min(98, Math.max(30, humidity)),
      solarRadiationWm2: solar,
      waterFlowLpm: hour >= 21 && hour <= 22 ? 145.0 : 0.0,
      soilPh: Number((6.6 + Math.sin(hour * 0.2) * 0.1).toFixed(2)),
      nitrogenMgKg: Number((180 + Math.cos(hour * 0.1) * 8).toFixed(0)),
      phosphorusMgKg: Number((46 + Math.sin(hour * 0.3) * 3).toFixed(0)),
      potassiumMgKg: Number((235 + Math.cos(hour * 0.2) * 6).toFixed(0)),
    });
  }

  return readings;
}

/**
 * Calculates sensor threshold status for soil moisture:
 * < 30% = Dry (Critical)
 * 30–45% = Low (Warning)
 * 45–70% = Optimal (Normal)
 * 70–85% = High (Wet)
 * > 85% = Excessive (Waterlogged)
 */
export function evaluateMoistureThreshold(valuePct: number): {
  status: 'Dry' | 'Low' | 'Optimal' | 'High' | 'Excessive';
  severity: 'CRITICAL' | 'WARNING' | 'OPTIMAL' | 'INFO';
  color: string;
  badgeBg: string;
} {
  if (valuePct < 30) {
    return {
      status: 'Dry',
      severity: 'CRITICAL',
      color: 'text-rose-400',
      badgeBg: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
    };
  }
  if (valuePct < 45) {
    return {
      status: 'Low',
      severity: 'WARNING',
      color: 'text-amber-400',
      badgeBg: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
    };
  }
  if (valuePct <= 70) {
    return {
      status: 'Optimal',
      severity: 'OPTIMAL',
      color: 'text-emerald-400',
      badgeBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    };
  }
  if (valuePct <= 85) {
    return {
      status: 'High',
      severity: 'INFO',
      color: 'text-cyan-400',
      badgeBg: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
    };
  }
  return {
    status: 'Excessive',
    severity: 'WARNING',
    color: 'text-blue-400',
    badgeBg: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
  };
}
