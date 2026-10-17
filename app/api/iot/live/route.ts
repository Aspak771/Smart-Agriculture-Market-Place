import { NextResponse } from 'next/server';
import { getDbPool } from '@/lib/db/mysql';
import { telemetryTracker } from '@/lib/services/telemetryTracker';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const pool = getDbPool();

    // Query strictly for actual hardware readings (is_live_hardware = 1)
    // NEVER fall back to simulated or demo records
    const [rows]: any = await pool.query(`
      SELECT * FROM sensor_readings
      WHERE is_live_hardware = 1
      ORDER BY created_at DESC
      LIMIT 1
    `);

    const latest = rows && rows.length > 0 ? rows[0] : null;

    if (!latest) {
      return NextResponse.json({
        success: true,
        connectionStatus: 'OFFLINE',
        isLiveHardware: false,
        message: 'Waiting for sensor data',
        dataSource: 'Hardware Bus Disconnected',
        lastUpdated: null,
        lastUpdatedRelative: 'Never',
        sensors: null,
        diagnostics: telemetryTracker.getDiagnostics(),
      });
    }

    const elapsedMs = Date.now() - new Date(latest.created_at).getTime();
    const elapsedSec = Math.floor(elapsedMs / 1000);

    // Precise status evaluation:
    // ONLINE: Packet received within the last 15 seconds
    // STALE: Packet received between 15 seconds and 120 seconds ago
    // OFFLINE: No packet received for more than 120 seconds
    let connectionStatus: 'ONLINE' | 'STALE' | 'OFFLINE' = 'OFFLINE';
    let isLive = false;

    if (elapsedSec < 15) {
      connectionStatus = 'ONLINE';
      isLive = true;
    } else if (elapsedSec < 120) {
      connectionStatus = 'STALE';
      isLive = false;
    } else {
      connectionStatus = 'OFFLINE';
      isLive = false;
    }

    // Query the latest valid reading record for each sensor to support "LAST KNOWN - OFFLINE"
    const [latestValidRows]: any = await pool.query(`
      SELECT 
        (SELECT dht22_temp_c FROM sensor_readings WHERE is_live_hardware = 1 AND dht22_temp_c IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_temp,
        (SELECT created_at FROM sensor_readings WHERE is_live_hardware = 1 AND dht22_temp_c IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_temp_at,
        (SELECT dht22_humidity_pct FROM sensor_readings WHERE is_live_hardware = 1 AND dht22_humidity_pct IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_hum,
        (SELECT created_at FROM sensor_readings WHERE is_live_hardware = 1 AND dht22_humidity_pct IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_hum_at,
        (SELECT probe_temp_c FROM sensor_readings WHERE is_live_hardware = 1 AND probe_temp_c IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_probe,
        (SELECT created_at FROM sensor_readings WHERE is_live_hardware = 1 AND probe_temp_c IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_probe_at,
        (SELECT rain_detected FROM sensor_readings WHERE is_live_hardware = 1 AND rain_detected IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_rain,
        (SELECT rain_raw_adc FROM sensor_readings WHERE is_live_hardware = 1 AND rain_raw_adc IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_rain_adc,
        (SELECT created_at FROM sensor_readings WHERE is_live_hardware = 1 AND rain_detected IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_rain_at,
        (SELECT soil_moisture_pct FROM sensor_readings WHERE is_live_hardware = 1 AND soil_moisture_pct IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_moisture,
        (SELECT soil_moisture_raw_adc FROM sensor_readings WHERE is_live_hardware = 1 AND soil_moisture_raw_adc IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_moisture_adc,
        (SELECT soil_condition FROM sensor_readings WHERE is_live_hardware = 1 AND soil_moisture_pct IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_soil_condition,
        (SELECT created_at FROM sensor_readings WHERE is_live_hardware = 1 AND soil_moisture_pct IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_moisture_at,
        (SELECT ph_value FROM sensor_readings WHERE is_live_hardware = 1 AND ph_value IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_ph,
        (SELECT ph_raw_adc FROM sensor_readings WHERE is_live_hardware = 1 AND ph_value IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_ph_adc,
        (SELECT ph_status FROM sensor_readings WHERE is_live_hardware = 1 AND ph_value IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_ph_status,
        (SELECT created_at FROM sensor_readings WHERE is_live_hardware = 1 AND ph_value IS NOT NULL ORDER BY created_at DESC LIMIT 1) as last_valid_ph_at
    `);

    const lastValid = latestValidRows && latestValidRows.length > 0 ? latestValidRows[0] : {};

    // Helper to evaluate per-sensor status
    // Thresholds: Live <= 30 seconds fresh from database, otherwise OFFLINE (retaining last known if exists)
    const now = Date.now();
    const FRESHNESS_THRESHOLD_SEC = 30;

    function evaluateSensorStatus(
      currentValue: any,
      lastValidValue: any,
      lastValidTimestamp: any,
      validator?: (val: number) => boolean
    ) {
      if (currentValue != null) {
        const num = Number(currentValue);
        if (validator && !validator(num)) {
          return { status: 'INVALID READING' as const, isLive: false, value: null, lastKnown: null, lastTimestamp: null };
        }
      }

      if (lastValidValue == null) {
        return {
          status: 'NO DATA' as const,
          isLive: false,
          value: null,
          lastKnown: null,
          lastTimestamp: null,
          lastTimestampRelative: 'Never',
        };
      }

      const validTime = new Date(lastValidTimestamp).getTime();
      const ageSec = Math.floor((now - validTime) / 1000);
      const isFresh = ageSec <= FRESHNESS_THRESHOLD_SEC;

      if (isFresh && currentValue != null) {
        return {
          status: 'LIVE' as const,
          isLive: true,
          value: Number(currentValue),
          lastKnown: null,
          lastTimestamp: lastValidTimestamp,
          lastTimestampRelative: formatRelativeTime(new Date(lastValidTimestamp)),
          ageSeconds: ageSec,
        };
      }

      return {
        status: 'OFFLINE' as const,
        isLive: false,
        value: null,
        lastKnown: Number(lastValidValue),
        lastTimestamp: lastValidTimestamp,
        lastTimestampRelative: formatRelativeTime(new Date(lastValidTimestamp)),
        ageSeconds: ageSec,
      };
    }

    // 1. Temperature - DHT22 (-40 to 80 °C)
    const dhtTempStatus = evaluateSensorStatus(
      latest.dht22_temp_c,
      lastValid.last_valid_temp,
      lastValid.last_valid_temp_at,
      (v) => v >= -40 && v <= 80
    );

    // 2. Humidity - DHT22 (0 to 100 %)
    const dhtHumStatus = evaluateSensorStatus(
      latest.dht22_humidity_pct,
      lastValid.last_valid_hum,
      lastValid.last_valid_hum_at,
      (v) => v >= 0 && v <= 100
    );

    // 3. Temperature in the Soil - DS18B20 (-55 to 125 °C)
    const probeTempStatus = evaluateSensorStatus(
      latest.probe_temp_c,
      lastValid.last_valid_probe,
      lastValid.last_valid_probe_at,
      (v) => v >= -55 && v <= 125
    );

    // 4. Rain Detection - Rain detector
    const rainStatus = (() => {
      if (lastValid.last_valid_rain == null) {
        return {
          status: 'NO DATA' as const,
          isLive: false,
          isRainDetected: false,
          rawAdc: null,
          lastKnown: null,
          lastTimestamp: null,
          lastTimestampRelative: 'Never',
        };
      }
      const validTime = new Date(lastValid.last_valid_rain_at).getTime();
      const ageSec = Math.floor((now - validTime) / 1000);
      const isFresh = ageSec <= FRESHNESS_THRESHOLD_SEC;

      if (isFresh && latest.rain_detected != null) {
        return {
          status: 'LIVE' as const,
          isLive: true,
          isRainDetected: Boolean(latest.rain_detected),
          rawAdc: latest.rain_raw_adc != null ? Number(latest.rain_raw_adc) : null,
          lastKnown: null,
          lastTimestamp: lastValid.last_valid_rain_at,
          lastTimestampRelative: formatRelativeTime(new Date(lastValid.last_valid_rain_at)),
          ageSeconds: ageSec,
        };
      }

      return {
        status: 'OFFLINE' as const,
        isLive: false,
        isRainDetected: false,
        rawAdc: null,
        lastKnown: Boolean(lastValid.last_valid_rain) ? 'RAIN' : 'NO RAIN',
        lastTimestamp: lastValid.last_valid_rain_at,
        lastTimestampRelative: formatRelativeTime(new Date(lastValid.last_valid_rain_at)),
        ageSeconds: ageSec,
      };
    })();

    // 5. Soil Moisture - Soil moisture sensor (0 to 100 %)
    const soilMoistureStatus = (() => {
      const base = evaluateSensorStatus(
        latest.soil_moisture_pct,
        lastValid.last_valid_moisture,
        lastValid.last_valid_moisture_at,
        (v) => v >= 0 && v <= 100
      );
      return {
        ...base,
        rawAdc: base.isLive && latest.soil_moisture_raw_adc != null ? Number(latest.soil_moisture_raw_adc) : null,
        condition: base.isLive ? (latest.soil_condition || 'Optimal') : null,
      };
    })();

    // 6. pH of the Soil - pH sensor (disconnected - must strictly show NOT CONNECTED / OFFLINE)
    const phStatusObj = (() => {
      if (latest.ph_value == null && latest.ph_raw_adc == null) {
        return {
          status: 'NOT_CONNECTED' as const,
          isLive: false,
          value: null,
          rawAdc: null,
          lastKnown: lastValid.last_valid_ph != null ? Number(lastValid.last_valid_ph) : null,
          lastTimestamp: lastValid.last_valid_ph_at || null,
          lastTimestampRelative: lastValid.last_valid_ph_at ? formatRelativeTime(new Date(lastValid.last_valid_ph_at)) : 'Never',
          notes: 'Hardware pH probe disconnected / not installed',
        };
      }

      const base = evaluateSensorStatus(
        latest.ph_value,
        lastValid.last_valid_ph,
        lastValid.last_valid_ph_at,
        (v) => v >= 0 && v <= 14
      );

      return {
        ...base,
        rawAdc: base.isLive && latest.ph_raw_adc != null ? Number(latest.ph_raw_adc) : null,
        condition: base.isLive ? (latest.ph_status || 'neutral') : null,
      };
    })();

    // Format all 6 sensors
    const sensors = {
      // 1. Temperature - DHT22
      temperature: {
        id: 'temperature',
        name: 'Temperature — DHT22',
        sensorModel: 'DHT22 Digital',
        value: dhtTempStatus.value,
        lastKnown: dhtTempStatus.lastKnown,
        lastTimestamp: dhtTempStatus.lastTimestamp,
        lastTimestampRelative: dhtTempStatus.lastTimestampRelative,
        status: dhtTempStatus.status,
        unit: '°C',
        isLive: dhtTempStatus.isLive,
      },
      // 2. Humidity - DHT22
      humidity: {
        id: 'humidity',
        name: 'Humidity — DHT22',
        sensorModel: 'DHT22 Capacitive',
        value: dhtHumStatus.value,
        lastKnown: dhtHumStatus.lastKnown,
        lastTimestamp: dhtHumStatus.lastTimestamp,
        lastTimestampRelative: dhtHumStatus.lastTimestampRelative,
        status: dhtHumStatus.status,
        unit: '%',
        isLive: dhtHumStatus.isLive,
      },
      // 3. Temperature in the Soil - DS18B20
      temperatureSoil: {
        id: 'temperatureSoil',
        name: 'Temperature in the Soil',
        sensorModel: 'DS18B20 1-Wire',
        value: probeTempStatus.value,
        lastKnown: probeTempStatus.lastKnown,
        lastTimestamp: probeTempStatus.lastTimestamp,
        lastTimestampRelative: probeTempStatus.lastTimestampRelative,
        status: probeTempStatus.status,
        unit: '°C',
        isLive: probeTempStatus.isLive,
      },
      // 4. Rain Detection - rain detector
      rainDetection: {
        id: 'rainDetection',
        name: 'Rain Detection',
        sensorModel: 'Precipitation Resistance & Comparator',
        isRainDetected: rainStatus.isLive ? rainStatus.isRainDetected : false,
        rawAdc: rainStatus.isLive ? rainStatus.rawAdc : null,
        value: rainStatus.isLive ? (rainStatus.isRainDetected ? 'RAIN DETECTED' : 'NO RAIN') : null,
        lastKnown: rainStatus.lastKnown,
        lastTimestamp: rainStatus.lastTimestamp,
        lastTimestampRelative: rainStatus.lastTimestampRelative,
        status: rainStatus.status,
        unit: '',
        isLive: rainStatus.isLive,
      },
      // 5. Soil Moisture - soil moisture sensor
      soilMoisture: {
        id: 'soilMoisture',
        name: 'Soil Moisture',
        sensorModel: 'Capacitive VWC v1.2',
        value: soilMoistureStatus.isLive ? soilMoistureStatus.value : null,
        rawAdc: soilMoistureStatus.rawAdc,
        condition: soilMoistureStatus.condition,
        lastKnown: soilMoistureStatus.lastKnown,
        lastTimestamp: soilMoistureStatus.lastTimestamp,
        lastTimestampRelative: soilMoistureStatus.lastTimestampRelative,
        status: soilMoistureStatus.status,
        unit: '%',
        isLive: soilMoistureStatus.isLive,
      },
      // 6. pH of the Soil - pH sensor
      phSoil: {
        id: 'phSoil',
        name: 'pH of the Soil',
        sensorModel: 'Electrochemical pH Probe',
        value: phStatusObj.isLive ? phStatusObj.value : null,
        rawAdc: phStatusObj.rawAdc,
        lastKnown: phStatusObj.lastKnown,
        lastTimestamp: phStatusObj.lastTimestamp,
        lastTimestampRelative: phStatusObj.lastTimestampRelative,
        status: phStatusObj.status,
        unit: 'pH',
        isLive: phStatusObj.isLive,
        notes: phStatusObj.notes,
      },

      // Backward-compatibility aliases for existing components
      dht22: {
        name: 'DHT22 Environmental Sensor',
        tempC: dhtTempStatus.isLive ? dhtTempStatus.value : null,
        humidityPct: dhtHumStatus.isLive ? dhtHumStatus.value : null,
        status: dhtTempStatus.status,
        unitTemp: '°C',
        unitHum: '%',
        tempLastKnown: dhtTempStatus.lastKnown,
        humLastKnown: dhtHumStatus.lastKnown,
      },
      temperatureProbe: {
        name: 'Temperature in the Soil',
        tempC: probeTempStatus.isLive ? probeTempStatus.value : null,
        status: probeTempStatus.status,
        unit: '°C',
        lastKnown: probeTempStatus.lastKnown,
      },
      rainDetector: {
        name: 'Rain Detection',
        isRainDetected: rainStatus.isLive ? rainStatus.isRainDetected : false,
        rawAdc: rainStatus.isLive ? rainStatus.rawAdc : null,
        status: rainStatus.status,
        unit: 'ADC (0-4095)',
        lastKnown: rainStatus.lastKnown,
      },
      phSensor: {
        name: 'pH of the Soil',
        phValue: phStatusObj.isLive ? phStatusObj.value : null,
        rawAdc: phStatusObj.rawAdc,
        status: phStatusObj.status,
        unit: 'pH',
        lastKnown: phStatusObj.lastKnown,
      },
    };

    const connectedSensorsCount = Object.values({
      dhtTempStatus,
      dhtHumStatus,
      probeTempStatus,
      rainStatus,
      soilMoistureStatus,
      phStatusObj,
    }).filter((s) => s.isLive).length;

    return NextResponse.json(
      {
        success: true,
        deviceId: latest.device_id,
        deviceName: latest.device_name,
        connectionStatus,
        connectionMode: latest.connection_mode || 'WIFI_HTTP',
        isLiveHardware: isLive,
        dataSource: isLive
          ? (latest.connection_mode === 'WIFI_HTTP'
              ? 'ESP32 Physical Hardware via Wi-Fi HTTP'
              : 'ESP32 Physical Hardware via USB Serial')
          : connectionStatus === 'STALE'
          ? 'Stale Hardware Telemetry (Awaiting recent packet)'
          : 'Hardware Offline',
        lastUpdated: latest.created_at,
        lastUpdatedRelative: formatRelativeTime(new Date(latest.created_at)),
        elapsedSeconds: elapsedSec,
        batteryPct: Number(latest.battery_pct || 98.0),
        signalRssi: Number(latest.signal_rssi || -60),
        sensors,
        connectedSensorsCount,
        totalSensorsCount: 6,
        diagnostics: telemetryTracker.getDiagnostics(),
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        },
      }
    );
  } catch (error: any) {
    console.error('Error fetching live IoT telemetry:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Database error' },
      { status: 500 }
    );
  }
}

function formatRelativeTime(date: Date): string {
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSec < 5) return 'Just now';
  if (diffSec < 60) return `${diffSec} seconds ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} min${diffMin > 1 ? 's' : ''} ago`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
}
