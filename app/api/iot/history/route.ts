import { NextRequest, NextResponse } from 'next/server';
import { getDbPool } from '@/lib/db/mysql';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const range = searchParams.get('range') || '24h';

    let intervalSql = 'INTERVAL 24 HOUR';
    let sampleLimit = 100;

    switch (range) {
      case '1h':
        intervalSql = 'INTERVAL 1 HOUR';
        sampleLimit = 60;
        break;
      case '24h':
        intervalSql = 'INTERVAL 24 HOUR';
        sampleLimit = 96;
        break;
      case '7d':
        intervalSql = 'INTERVAL 7 DAY';
        sampleLimit = 168;
        break;
      case '30d':
        intervalSql = 'INTERVAL 30 DAY';
        sampleLimit = 200;
        break;
      default:
        intervalSql = 'INTERVAL 24 HOUR';
        sampleLimit = 96;
    }

    const pool = getDbPool();

    // Query records within the specified time range
    const [rows]: any = await pool.query(`
      SELECT 
        id,
        device_id,
        dht22_temp_c,
        dht22_humidity_pct,
        probe_temp_c,
        rain_detected,
        rain_raw_adc,
        ph_value,
        ph_raw_adc,
        ph_status,
        soil_moisture_pct,
        soil_moisture_raw_adc,
        soil_condition,
        is_live_hardware,
        created_at
      FROM sensor_readings
      WHERE created_at >= NOW() - ${intervalSql}
      ORDER BY created_at ASC
      LIMIT ?
    `, [sampleLimit]);

    // If no recent rows in window, fetch the latest rows available so graphs are never blank
    let records = rows;
    if (!records || records.length === 0) {
      const [fallback]: any = await pool.query(`
        SELECT 
          id,
          device_id,
          dht22_temp_c,
          dht22_humidity_pct,
          probe_temp_c,
          rain_detected,
          rain_raw_adc,
          ph_value,
          ph_raw_adc,
          ph_status,
          soil_moisture_pct,
          soil_moisture_raw_adc,
          soil_condition,
          is_live_hardware,
          created_at
        FROM sensor_readings
        ORDER BY created_at DESC
        LIMIT 48
      `);
      records = (fallback || []).reverse();
    }

    const series = records.map((r: any) => {
      const date = new Date(r.created_at);
      const timeLabel = range === '1h' || range === '24h'
        ? date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        : `${date.toLocaleDateString([], { month: 'short', day: 'numeric' })} ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

      return {
        timestamp: r.created_at,
        time: timeLabel,
        // 1. DHT22
        dht22Temp: r.dht22_temp_c != null ? Number(r.dht22_temp_c) : null,
        dht22Humidity: r.dht22_humidity_pct != null ? Number(r.dht22_humidity_pct) : null,
        // 2. Temp Probe
        probeTemp: r.probe_temp_c != null ? Number(r.probe_temp_c) : null,
        // 3. Rain Detector
        rainDetected: r.rain_detected ? 1 : 0,
        rainRawAdc: r.rain_raw_adc != null ? Number(r.rain_raw_adc) : null,
        // 4. pH Sensor
        phValue: r.ph_value != null ? Number(r.ph_value) : null,
        phStatus: r.ph_status,
        // 5. Soil Moisture
        soilMoisture: r.soil_moisture_pct != null ? Number(r.soil_moisture_pct) : null,
        soilCondition: r.soil_condition,
        // Hardware flag
        isLiveHardware: Boolean(r.is_live_hardware),
      };
    });

    return NextResponse.json({
      success: true,
      range,
      count: series.length,
      data: series,
    });
  } catch (error: any) {
    console.error('Error fetching historical IoT data:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Database error' },
      { status: 500 }
    );
  }
}
