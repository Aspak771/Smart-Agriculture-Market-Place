import { NextResponse } from 'next/server';
import { telemetryTracker } from '@/lib/services/telemetryTracker';
import { getDbPool } from '@/lib/db/mysql';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const memoryDiagnostics = telemetryTracker.getDiagnostics();

    // Also get the latest real hardware reading from database
    const pool = getDbPool();
    const [latestHardwareRows]: any = await pool.query(`
      SELECT * FROM sensor_readings
      WHERE is_live_hardware = 1
      ORDER BY created_at DESC
      LIMIT 1
    `);

    const [hardwareCountRows]: any = await pool.query(`
      SELECT COUNT(*) as totalLiveReadings FROM sensor_readings
      WHERE is_live_hardware = 1
    `);

    const latestHardware = latestHardwareRows && latestHardwareRows.length > 0 ? latestHardwareRows[0] : null;
    const totalLiveReadings = hardwareCountRows && hardwareCountRows.length > 0 ? hardwareCountRows[0].totalLiveReadings : 0;

    let computedStatus: 'ONLINE' | 'STALE' | 'OFFLINE' = 'OFFLINE';
    let lastHardwareElapsedSec: number | null = null;

    if (latestHardware) {
      const elapsedMs = Date.now() - new Date(latestHardware.created_at).getTime();
      lastHardwareElapsedSec = Math.floor(elapsedMs / 1000);
      if (elapsedMs < 15000) {
        computedStatus = 'ONLINE';
      } else if (elapsedMs < 120000) {
        computedStatus = 'STALE';
      } else {
        computedStatus = 'OFFLINE';
      }
    }

    return NextResponse.json({
      success: true,
      serverTimestamp: new Date().toISOString(),
      connectionStatus: computedStatus,
      totalLiveReadingsInDb: Number(totalLiveReadings),
      lastHardwareElapsedSeconds: lastHardwareElapsedSec,
      lastHardwareStoredAt: latestHardware ? latestHardware.created_at : null,
      latestHardwareRecord: latestHardware
        ? {
            id: latestHardware.id,
            deviceId: latestHardware.device_id,
            connectionMode: latestHardware.connection_mode,
            createdAt: latestHardware.created_at,
            dht22TempC: latestHardware.dht22_temp_c,
            dht22HumidityPct: latestHardware.dht22_humidity_pct,
            probeTempC: latestHardware.probe_temp_c,
            rainDetected: Boolean(latestHardware.rain_detected),
            rainRawAdc: latestHardware.rain_raw_adc,
            phValue: latestHardware.ph_value,
            phRawAdc: latestHardware.ph_raw_adc,
            soilMoisturePct: latestHardware.soil_moisture_pct,
            soilMoistureRawAdc: latestHardware.soil_moisture_raw_adc,
          }
        : null,
      tracker: memoryDiagnostics,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch diagnostics' },
      { status: 500 }
    );
  }
}
