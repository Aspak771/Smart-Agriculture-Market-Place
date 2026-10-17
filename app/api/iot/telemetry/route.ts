import { NextRequest, NextResponse } from 'next/server';
import { getDbPool } from '@/lib/db/mysql';
import { telemetryTracker } from '@/lib/services/telemetryTracker';
import { farmRepository } from '@/lib/db/repository';

interface ValidationResult {
  value: number | null;
  error?: string;
}

function validateBoundedNumber(
  raw: any,
  min: number,
  max: number,
  fieldName: string
): ValidationResult {
  if (raw === undefined || raw === null || raw === '') {
    return { value: null };
  }
  const num = Number(raw);
  if (isNaN(num) || !isFinite(num)) {
    return { value: null, error: `${fieldName} must be a valid finite number` };
  }
  if (num < min || num > max) {
    return { value: null, error: `${fieldName} (${num}) is out of acceptable physical range [${min}, ${max}]` };
  }
  return { value: num };
}

export async function POST(req: NextRequest) {
  let body: any = null;

  // 1. JSON parsing & body validation
  try {
    body = await req.json();
  } catch (parseError: any) {
    return NextResponse.json(
      {
        success: false,
        error: 'Malformed JSON payload: request body could not be parsed as valid JSON',
      },
      { status: 400 }
    );
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json(
      {
        success: false,
        error: 'Invalid request body: expected a JSON object',
      },
      { status: 400 }
    );
  }

  // 2. Device identification validation
  const deviceId = body.device_id || body.deviceId;
  if (!deviceId || typeof deviceId !== 'string' || deviceId.trim().length === 0) {
    return NextResponse.json(
      {
        success: false,
        error: 'Missing or invalid required field: "device_id" must be a non-empty string',
      },
      { status: 400 }
    );
  }

  const sanitizedDeviceId = deviceId.trim().slice(0, 64);
  const deviceName = (body.device_name || body.deviceName || 'ESP32 Precision Station').toString().slice(0, 128);
  const isLiveHardware = body.is_live_hardware !== undefined ? (Number(body.is_live_hardware) ? 1 : 0) : 1;
  const connectionMode = (body.connection_mode || body.connectionMode || 'WIFI_HTTP').toString().toUpperCase();
  const validModes = ['WIFI_HTTP', 'USB_SERIAL', 'MQTT', 'SIMULATED'];
  const sanitizedConnectionMode = validModes.includes(connectionMode) ? connectionMode : 'WIFI_HTTP';

  // 3. Sensor values extraction & validation
  const validationErrors: string[] = [];

  // A. DHT22 Ambient Temperature (-40°C to 80°C)
  const rawDhtTemp = body.dht22_temp_c ?? body.sensors?.dht22?.temp_c ?? body.dht22?.temp ?? null;
  const dhtTempCheck = validateBoundedNumber(rawDhtTemp, -40.0, 80.0, 'dht22_temp_c');
  if (dhtTempCheck.error) validationErrors.push(dhtTempCheck.error);
  const dhtTemp = dhtTempCheck.value;

  // B. DHT22 Ambient Humidity (0% to 100%)
  const rawDhtHum = body.dht22_humidity_pct ?? body.sensors?.dht22?.humidity_pct ?? body.dht22?.humidity ?? null;
  const dhtHumCheck = validateBoundedNumber(rawDhtHum, 0.0, 100.0, 'dht22_humidity_pct');
  if (dhtHumCheck.error) validationErrors.push(dhtHumCheck.error);
  const dhtHumidity = dhtHumCheck.value;

  // C. DS18B20 Temperature Probe (-55°C to 125°C)
  const rawProbeTemp = body.probe_temp_c ?? body.sensors?.temp_probe?.temp_c ?? body.temp_probe?.temp ?? body.probeTemp ?? null;
  const probeTempCheck = validateBoundedNumber(rawProbeTemp, -55.0, 125.0, 'probe_temp_c');
  if (probeTempCheck.error) validationErrors.push(probeTempCheck.error);
  const probeTemp = probeTempCheck.value;

  // D. Rain Detector (ADC: 0 to 4095)
  const rawRainAdc = body.rain_raw_adc ?? body.sensors?.rain?.raw_adc ?? body.rainRaw ?? null;
  const rainAdcCheck = validateBoundedNumber(rawRainAdc, 0, 4095, 'rain_raw_adc');
  if (rainAdcCheck.error) validationErrors.push(rainAdcCheck.error);
  const rainRaw = rainAdcCheck.value;

  let rainDetected = body.rain_detected ?? body.sensors?.rain?.detected ?? (rainRaw !== null && rainRaw < 500 ? 1 : 0);
  if (typeof rainDetected === 'boolean') {
    rainDetected = rainDetected ? 1 : 0;
  } else if (rainDetected !== null) {
    const rainDetNum = Number(rainDetected);
    if (isNaN(rainDetNum)) {
      validationErrors.push('rain_detected must be a boolean or integer (0 or 1)');
    } else {
      rainDetected = rainDetNum ? 1 : 0;
    }
  }

  // E. pH Sensor (0.0 to 14.0 pH, ADC 0 to 4095)
  const rawPhVal = body.ph_value ?? body.sensors?.ph?.ph_value ?? body.phValue ?? null;
  const phValCheck = validateBoundedNumber(rawPhVal, 0.0, 14.0, 'ph_value');
  if (phValCheck.error) validationErrors.push(phValCheck.error);
  let phVal = phValCheck.value;

  const rawPhAdc = body.ph_raw_adc ?? body.sensors?.ph?.raw_adc ?? body.phRaw ?? null;
  const phAdcCheck = validateBoundedNumber(rawPhAdc, 0, 4095, 'ph_raw_adc');
  if (phAdcCheck.error) validationErrors.push(phAdcCheck.error);
  const phRaw = phAdcCheck.value;

  // Calibrate pH if value not given but raw ADC is available
  if (phVal === null && phRaw !== null && phRaw > 0) {
    const voltage = (phRaw / (phRaw > 1023 ? 4095.0 : 1023.0)) * 3.3;
    phVal = Number(Math.max(0, Math.min(14, 7.0 + ((1.65 - voltage) / 0.12))).toFixed(2));
  }

  let phStatus = (body.ph_status || '').toString().toLowerCase();
  if (phVal !== null) {
    if (phVal < 6.5) phStatus = 'acidic';
    else if (phVal > 7.5) phStatus = 'alkaline';
    else phStatus = 'neutral';
  } else if (!['acidic', 'neutral', 'alkaline'].includes(phStatus)) {
    phStatus = 'neutral';
  }

  // F. Soil Moisture Sensor (0.0% to 100.0%, ADC 0 to 4095)
  const rawSoilMoist = body.soil_moisture_pct ?? body.sensors?.soil_moisture?.moisture_pct ?? body.soilMoisturePct ?? null;
  const soilMoistCheck = validateBoundedNumber(rawSoilMoist, 0.0, 100.0, 'soil_moisture_pct');
  if (soilMoistCheck.error) validationErrors.push(soilMoistCheck.error);
  let soilMoisture = soilMoistCheck.value;

  const rawSoilAdc = body.soil_moisture_raw_adc ?? body.sensors?.soil_moisture?.raw_adc ?? body.soilRaw ?? null;
  const soilAdcCheck = validateBoundedNumber(rawSoilAdc, 0, 4095, 'soil_moisture_raw_adc');
  if (soilAdcCheck.error) validationErrors.push(soilAdcCheck.error);
  const soilMoistureRaw = soilAdcCheck.value;

  // Calibrate soil moisture if percentage not given but raw ADC is available
  if (soilMoisture === null && soilMoistureRaw !== null && soilMoistureRaw > 0) {
    const airVal = soilMoistureRaw > 1023 ? 3300 : 950;
    const waterVal = soilMoistureRaw > 1023 ? 1350 : 320;
    const pct = ((airVal - soilMoistureRaw) / (airVal - waterVal)) * 100;
    soilMoisture = Number(Math.max(0, Math.min(100, pct)).toFixed(1));
  }

  let soilCondition = body.soil_condition || 'Optimal';
  if (soilMoisture !== null) {
    if (soilMoisture < 30) soilCondition = 'Dry';
    else if (soilMoisture < 45) soilCondition = 'Low';
    else if (soilMoisture <= 70) soilCondition = 'Optimal';
    else if (soilMoisture <= 85) soilCondition = 'High';
    else soilCondition = 'Excessive';
  }

  // G. Battery & Signal RSSI
  const batteryCheck = validateBoundedNumber(body.battery_pct ?? 98.0, 0.0, 100.0, 'battery_pct');
  const batteryPct = batteryCheck.value ?? 98.0;

  const signalCheck = validateBoundedNumber(body.signal_rssi ?? -60, -130, 0, 'signal_rssi');
  const signalRssi = signalCheck.value ?? -60;

  // 4. Check for validation errors
  if (validationErrors.length > 0) {
    return NextResponse.json(
      {
        success: false,
        error: 'Validation failed for one or more sensor readings',
        details: validationErrors,
      },
      { status: 400 }
    );
  }

  // 5. Ensure at least one actual sensor reading is present
  const hasSensorReading =
    dhtTemp !== null ||
    dhtHumidity !== null ||
    probeTemp !== null ||
    rainRaw !== null ||
    phVal !== null ||
    phRaw !== null ||
    soilMoisture !== null ||
    soilMoistureRaw !== null;

  if (!hasSensorReading) {
    return NextResponse.json(
      {
        success: false,
        error: 'Payload rejected: must contain at least one valid sensor measurement or raw ADC reading',
      },
      { status: 400 }
    );
  }

  // 6. Database persistence (MySQL)
  try {
    const pool = getDbPool();
    const query = `
      INSERT INTO sensor_readings (
        device_id, device_name, dht22_temp_c, dht22_humidity_pct, probe_temp_c,
        rain_detected, rain_raw_adc, ph_value, ph_raw_adc, ph_status,
        soil_moisture_pct, soil_moisture_raw_adc, soil_condition,
        is_live_hardware, connection_mode, battery_pct, signal_rssi, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
    `;

    const [result]: any = await pool.execute(query, [
      sanitizedDeviceId,
      deviceName,
      dhtTemp,
      dhtHumidity,
      probeTemp,
      rainDetected,
      rainRaw,
      phVal,
      phRaw,
      phStatus,
      soilMoisture,
      soilMoistureRaw,
      soilCondition,
      isLiveHardware,
      sanitizedConnectionMode,
      batteryPct,
      signalRssi,
    ]);

    const readingId = result.insertId;

    const responsePayload = {
      success: true,
      message: 'Sensor readings recorded successfully',
      readingId,
      timestamp: new Date().toISOString(),
      reading: {
        deviceId: sanitizedDeviceId,
        deviceName,
        connectionMode: sanitizedConnectionMode,
        isLiveHardware: Boolean(isLiveHardware),
        batteryPct,
        signalRssi,
        dht22: { tempC: dhtTemp, humidityPct: dhtHumidity },
        tempProbe: { tempC: probeTemp },
        rain: { detected: Boolean(rainDetected), rawAdc: rainRaw },
        ph: { value: phVal, status: phStatus, rawAdc: phRaw },
        soilMoisture: { percentage: soilMoisture, condition: soilCondition, rawAdc: soilMoistureRaw },
      },
    };

    // Update in-memory device fleet repository
    try {
      let currentReadingStr = 'Active';
      if (dhtTemp !== null && dhtHumidity !== null) {
        currentReadingStr = `${dhtTemp}°C / ${dhtHumidity}% RH`;
      } else if (soilMoisture !== null) {
        currentReadingStr = `${soilMoisture}% VWC`;
      } else if (probeTemp !== null) {
        currentReadingStr = `${probeTemp}°C`;
      }

      await farmRepository.updateDeviceTelemetry(sanitizedDeviceId, {
        name: deviceName,
        status: 'ONLINE',
        batteryLevel: Math.round(batteryPct),
        signalStrength: Math.round(signalRssi),
        currentReading: currentReadingStr,
        readingUnit: dhtTemp !== null ? 'Dual' : '%',
        lastSeen: 'Just now',
      });
    } catch (repoErr) {
      console.warn('Non-fatal: could not update in-memory farmRepository device:', repoErr);
    }

    // Record server-side telemetry log for diagnostics
    telemetryTracker.recordSuccess(
      {
        device_id: sanitizedDeviceId,
        device_name: deviceName,
        is_live_hardware: isLiveHardware,
        connection_mode: sanitizedConnectionMode,
        dht22_temp_c: dhtTemp,
        dht22_humidity_pct: dhtHumidity,
        probe_temp_c: probeTemp,
        rain_detected: rainDetected,
        rain_raw_adc: rainRaw,
        ph_value: phVal,
        ph_raw_adc: phRaw,
        soil_moisture_pct: soilMoisture,
        soil_moisture_raw_adc: soilMoistureRaw,
        battery_pct: batteryPct,
      },
      readingId,
      responsePayload
    );

    return NextResponse.json(responsePayload, { status: 200 });
  } catch (dbError: any) {
    console.error('Database error in /api/iot/telemetry:', dbError);
    telemetryTracker.recordError(dbError.message || 'Database error processing sensor telemetry', body);
    return NextResponse.json(
      {
        success: false,
        error: 'Database persistence error: failed to store sensor telemetry',
        details: process.env.NODE_ENV === 'development' ? dbError.message : undefined,
      },
      { status: 500 }
    );
  }
}
