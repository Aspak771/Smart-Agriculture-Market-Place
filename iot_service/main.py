"""
Smart Agriculture Marketplace — Python FastAPI IoT Service
Validates, timestamps, and persists sensor telemetry to MySQL.
Provides live & historical APIs and runs the USB serial bridge.
"""
import os
import time
import math
from typing import Optional, Dict, Any, List
from datetime import datetime, timedelta
from fastapi import FastAPI, HTTPException, Query, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import pymysql
from dotenv import load_dotenv

from .bridge import bridge_instance

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "mysql://root:Nayana%401488@localhost:3306/smart_agriculture")

def get_db_connection():
    # format: mysql://user:password@host:port/dbname
    url = DATABASE_URL.replace("mysql://", "")
    auth, rest = url.split("@")
    user, password = auth.split(":")
    import urllib.parse
    user = urllib.parse.unquote(user)
    password = urllib.parse.unquote(password)
    host_port, dbname = rest.split("/")
    if ":" in host_port:
        host, port = host_port.split(":")
        port = int(port)
    else:
        host = host_port
        port = 3306
    return pymysql.connect(
        host=host,
        user=user,
        password=password,
        port=port,
        database=dbname,
        charset='utf8mb4',
        cursorclass=pymysql.cursors.DictCursor
    )

app = FastAPI(
    title="Smart Agriculture IoT Monitoring Service",
    description="FastAPI service for DHT22, Temp Probe, Rain Detector, pH and Soil Moisture sensors.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TelemetryPayload(BaseModel):
    device_id: Optional[str] = "arduino-iot-01"
    device_name: Optional[str] = "Smart Agri Hub"
    dht22_temp_c: Optional[float] = None
    dht22_humidity_pct: Optional[float] = None
    probe_temp_c: Optional[float] = None
    rain_detected: Optional[int] = 0
    rain_raw_adc: Optional[int] = None
    ph_value: Optional[float] = None
    ph_raw_adc: Optional[int] = None
    soil_moisture_pct: Optional[float] = None
    soil_moisture_raw_adc: Optional[int] = None
    is_live_hardware: Optional[int] = 1
    connection_mode: Optional[str] = "WIFI_HTTP"
    battery_pct: Optional[float] = 95.0
    signal_rssi: Optional[int] = -65
    sensors: Optional[Dict[str, Any]] = None

@app.on_event("startup")
def startup_event():
    # Start hardware bridge thread on startup
    bridge_instance.start()

@app.on_event("shutdown")
def shutdown_event():
    bridge_instance.stop()

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "Smart Agriculture IoT FastAPI Service",
        "timestamp": datetime.utcnow().isoformat(),
        "bridgeConnected": bridge_instance.is_connected,
        "connectedPort": bridge_instance.connected_port_name
    }

@app.get("/api/iot/ports")
def list_ports():
    return {
        "ports": bridge_instance.list_available_ports(),
        "connectedPort": bridge_instance.connected_port_name,
        "isConnected": bridge_instance.is_connected
    }

@app.post("/api/iot/telemetry")
def ingest_telemetry(payload: TelemetryPayload):
    # Extract values from either flattened or nested structure
    dht_temp = payload.dht22_temp_c
    dht_hum = payload.dht22_humidity_pct
    probe_temp = payload.probe_temp_c
    rain_det = payload.rain_detected
    rain_raw = payload.rain_raw_adc
    ph_val = payload.ph_value
    ph_raw = payload.ph_raw_adc
    soil_moist = payload.soil_moisture_pct
    soil_raw = payload.soil_moisture_raw_adc

    if payload.sensors:
        s = payload.sensors
        if 'dht22' in s:
            dht_temp = s['dht22'].get('temp_c', dht_temp)
            dht_hum = s['dht22'].get('humidity_pct', dht_hum)
        if 'temp_probe' in s:
            probe_temp = s['temp_probe'].get('temp_c', probe_temp)
        if 'rain' in s:
            rain_det = 1 if s['rain'].get('detected') else 0
            rain_raw = s['rain'].get('raw_adc', rain_raw)
        if 'ph' in s:
            ph_val = s['ph'].get('ph_value', ph_val)
            ph_raw = s['ph'].get('raw_adc', ph_raw)
        if 'soil_moisture' in s:
            soil_moist = s['soil_moisture'].get('moisture_pct', soil_moist)
            soil_raw = s['soil_moisture'].get('raw_adc', soil_raw)

    if not payload.device_id or not payload.device_id.strip():
        raise HTTPException(status_code=400, detail="Missing or invalid required field: device_id")

    # 1. Validation & Range Checks
    if dht_temp is not None and not (-40.0 <= dht_temp <= 80.0):
        raise HTTPException(status_code=400, detail="dht22_temp_c is out of acceptable physical range [-40, 80]")
    if dht_hum is not None and not (0.0 <= dht_hum <= 100.0):
        raise HTTPException(status_code=400, detail="dht22_humidity_pct is out of acceptable physical range [0, 100]")
    if probe_temp is not None and not (-55.0 <= probe_temp <= 125.0):
        raise HTTPException(status_code=400, detail="probe_temp_c is out of acceptable physical range [-55, 125]")
    if ph_val is not None and not (0.0 <= ph_val <= 14.0):
        raise HTTPException(status_code=400, detail="ph_value is out of acceptable physical range [0, 14]")
    if soil_moist is not None and not (0.0 <= soil_moist <= 100.0):
        raise HTTPException(status_code=400, detail="soil_moisture_pct is out of acceptable physical range [0, 100]")

    if (dht_temp is None and dht_hum is None and probe_temp is None and 
        rain_det is None and rain_raw is None and ph_val is None and 
        ph_raw is None and soil_moist is None and soil_raw is None):
        raise HTTPException(status_code=400, detail="Payload must contain at least one valid sensor reading")

    # 2. Calibration for pH
    if ph_val is None and ph_raw is not None:
        voltage = (ph_raw / (4095.0 if ph_raw > 1023 else 1023.0)) * 5.0
        ph_val = round(max(0.0, min(14.0, 7.0 + ((2.5 - voltage) / 0.18))), 2)

    ph_status = "neutral"
    if ph_val is not None:
        if ph_val < 6.5:
            ph_status = "acidic"
        elif ph_val > 7.5:
            ph_status = "alkaline"

    # 3. Calibration for Soil Moisture
    if soil_moist is None and soil_raw is not None:
        air_val = 3500 if soil_raw > 1023 else 950
        water_val = 1200 if soil_raw > 1023 else 320
        calc_pct = ((air_val - soil_raw) / (air_val - water_val)) * 100.0
        soil_moist = round(max(0.0, min(100.0, calc_pct)), 1)

    soil_cond = "Optimal"
    if soil_moist is not None:
        if soil_moist < 30.0:
            soil_cond = "Dry"
        elif soil_moist < 45.0:
            soil_cond = "Low"
        elif soil_moist <= 70.0:
            soil_cond = "Optimal"
        elif soil_moist <= 85.0:
            soil_cond = "High"
        else:
            soil_cond = "Excessive"

    # Rain status
    if rain_det is None and rain_raw is not None:
        rain_det = 1 if rain_raw < 500 else 0

    conn = get_db_connection()
    try:
        with conn.cursor() as cursor:
            sql = """
            INSERT INTO sensor_readings (
                device_id, device_name, dht22_temp_c, dht22_humidity_pct, probe_temp_c,
                rain_detected, rain_raw_adc, ph_value, ph_raw_adc, ph_status,
                soil_moisture_pct, soil_moisture_raw_adc, soil_condition,
                is_live_hardware, connection_mode, battery_pct, signal_rssi, created_at
            ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, NOW())
            """
            cursor.execute(sql, (
                payload.device_id,
                payload.device_name,
                dht_temp,
                dht_hum,
                probe_temp,
                rain_det,
                rain_raw,
                ph_val,
                ph_raw,
                ph_status,
                soil_moist,
                soil_raw,
                soil_cond,
                payload.is_live_hardware,
                payload.connection_mode,
                payload.battery_pct,
                payload.signal_rssi
            ))
            conn.commit()
            insert_id = cursor.lastrowid
        return {
            "success": True,
            "id": insert_id,
            "message": "Telemetry received, calibrated and saved to MySQL",
            "timestamp": datetime.utcnow().isoformat()
        }
    finally:
        conn.close()

@app.get("/api/iot/live")
def get_live_readings():
    conn = get_db_connection()
    try:
        with conn.cursor() as cursor:
            # Check for live hardware reading in last 60 seconds
            cursor.execute("""
                SELECT * FROM sensor_readings
                WHERE is_live_hardware = 1 AND created_at >= NOW() - INTERVAL 60 SECOND
                ORDER BY created_at DESC LIMIT 1
            """)
            live_row = cursor.fetchone()

            cursor.execute("SELECT * FROM sensor_readings ORDER BY created_at DESC LIMIT 1")
            latest = cursor.fetchone()

        if not latest:
            raise HTTPException(status_code=404, detail="No sensor readings available")

        is_live = bool(live_row or (latest['is_live_hardware'] and (datetime.now() - latest['created_at']).total_seconds() < 60))
        status = "ONLINE" if is_live else "OFFLINE"

        return {
            "success": True,
            "deviceId": latest['device_id'],
            "deviceName": latest['device_name'],
            "connectionStatus": status,
            "connectionMode": latest.get('connection_mode', 'WIFI_HTTP'),
            "isLiveHardware": is_live,
            "dataSource": "ESP32 Physical Hardware via Wi-Fi HTTP" if (is_live and latest.get('connection_mode') == 'WIFI_HTTP') else ("Actual Arduino Hardware Bus" if is_live else "Historical / Demonstration Baseline"),
            "lastUpdated": latest['created_at'].isoformat(),
            "batteryPct": float(latest['battery_pct'] or 95.0),
            "signalRssi": latest['signal_rssi'] or -68,
            "sensors": {
                "dht22": {
                    "tempC": float(latest['dht22_temp_c']) if latest['dht22_temp_c'] is not None else None,
                    "humidityPct": float(latest['dht22_humidity_pct']) if latest['dht22_humidity_pct'] is not None else None,
                    "status": "HEALTHY" if latest['dht22_temp_c'] is not None else "UNAVAILABLE",
                    "unitTemp": "°C",
                    "unitHum": "%"
                },
                "temperatureProbe": {
                    "tempC": float(latest['probe_temp_c']) if latest['probe_temp_c'] is not None else None,
                    "status": "HEALTHY" if latest['probe_temp_c'] is not None else "UNAVAILABLE",
                    "unit": "°C"
                },
                "rainDetector": {
                    "isRainDetected": bool(latest['rain_detected']),
                    "rawAdc": latest['rain_raw_adc'],
                    "status": "RAIN_DETECTED" if latest['rain_detected'] else "NO_RAIN",
                    "unit": "ADC"
                },
                "phSensor": {
                    "phValue": float(latest['ph_value']) if latest['ph_value'] is not None else None,
                    "rawAdc": latest['ph_raw_adc'],
                    "status": latest['ph_status'] or "neutral",
                    "unit": "pH"
                },
                "soilMoisture": {
                    "moisturePct": float(latest['soil_moisture_pct']) if latest['soil_moisture_pct'] is not None else None,
                    "rawAdc": latest['soil_moisture_raw_adc'],
                    "condition": latest['soil_condition'] or "Optimal",
                    "status": "HEALTHY" if latest['soil_moisture_pct'] is not None else "UNAVAILABLE",
                    "unit": "%"
                }
            }
        }
    finally:
        conn.close()

@app.get("/api/iot/history")
def get_historical_telemetry(range: str = Query("24h", pattern="^(1h|24h|7d|30d)$")):
    interval_map = {
        "1h": "INTERVAL 1 HOUR",
        "24h": "INTERVAL 24 HOUR",
        "7d": "INTERVAL 7 DAY",
        "30d": "INTERVAL 30 DAY"
    }
    limit_map = {"1h": 60, "24h": 96, "7d": 168, "30d": 200}

    conn = get_db_connection()
    try:
        with conn.cursor() as cursor:
            sql = f"""
            SELECT * FROM sensor_readings
            WHERE created_at >= NOW() - {interval_map[range]}
            ORDER BY created_at ASC
            LIMIT {limit_map[range]}
            """
            cursor.execute(sql)
            rows = cursor.fetchall()
            if not rows:
                cursor.execute("SELECT * FROM sensor_readings ORDER BY created_at DESC LIMIT 48")
                rows = list(reversed(cursor.fetchall()))

        data = []
        for r in rows:
            dt = r['created_at']
            time_label = dt.strftime("%H:%M") if range in ["1h", "24h"] else dt.strftime("%b %d %H:%M")
            data.append({
                "timestamp": dt.isoformat(),
                "time": time_label,
                "dht22Temp": float(r['dht22_temp_c']) if r['dht22_temp_c'] is not None else None,
                "dht22Humidity": float(r['dht22_humidity_pct']) if r['dht22_humidity_pct'] is not None else None,
                "probeTemp": float(r['probe_temp_c']) if r['probe_temp_c'] is not None else None,
                "rainDetected": 1 if r['rain_detected'] else 0,
                "rainRawAdc": r['rain_raw_adc'],
                "phValue": float(r['ph_value']) if r['ph_value'] is not None else None,
                "phStatus": r['ph_status'],
                "soilMoisture": float(r['soil_moisture_pct']) if r['soil_moisture_pct'] is not None else None,
                "soilCondition": r['soil_condition'],
                "isLiveHardware": bool(r['is_live_hardware'])
            })

        return {
            "success": True,
            "range": range,
            "count": len(data),
            "data": data
        }
    finally:
        conn.close()
