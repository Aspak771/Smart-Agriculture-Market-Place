import os
import pymysql
import math
from datetime import datetime, timedelta
from dotenv import load_dotenv
from setup_iot_db import parse_db_url

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL", "mysql://root:Nayana%401488@localhost:3306/smart_agriculture")

def seed_history():
    user, password, host, port, dbname = parse_db_url(DATABASE_URL)
    conn = pymysql.connect(
        host=host,
        user=user,
        password=password,
        port=port,
        database=dbname,
        charset='utf8mb4',
        cursorclass=pymysql.cursors.DictCursor
    )

    with conn.cursor() as cursor:
        cursor.execute("SELECT COUNT(*) as cnt FROM sensor_readings;")
        cnt = cursor.fetchone()['cnt']
        if cnt > 10:
            print(f"Table already has {cnt} rows. Skipping initial seed.")
            conn.close()
            return

        print("Seeding baseline historical sensor readings (past 7 days)...")
        now = datetime.now()
        records = []
        
        # Generate 1 reading every 30 minutes for the past 7 days (~336 readings)
        total_steps = 7 * 48
        for i in range(total_steps, -1, -1):
            ts = now - timedelta(minutes=i * 30)
            hour = ts.hour + ts.minute / 60.0
            
            # Diurnal temperature cycle: min 18C at 06:00, max 32C at 15:00
            dht22_temp = round(25.0 + 7.0 * math.sin((hour - 9) / 24.0 * 2 * math.pi), 1)
            # Temperature probe in soil / water: smoother, slightly cooler
            probe_temp = round(22.0 + 4.5 * math.sin((hour - 11) / 24.0 * 2 * math.pi), 1)
            # Humidity inversely proportional to temp: 40% to 85%
            humidity = round(65.0 - 20.0 * math.sin((hour - 9) / 24.0 * 2 * math.pi), 1)
            
            # Rain detection: occasional rain event (e.g. 2 days ago in the afternoon)
            days_ago = (now - ts).days
            is_rain_window = (days_ago == 2 and 14 <= ts.hour <= 16) or (days_ago == 5 and 18 <= ts.hour <= 20)
            if is_rain_window:
                rain_detected = 1
                rain_raw = 380 # lower ADC = more conductive rain detected
            else:
                rain_detected = 0
                rain_raw = 890 # dry sensor
            
            # pH: healthy soil oscillates slightly between 6.5 and 7.1
            ph_val = round(6.75 + 0.15 * math.sin(i * 0.1), 2)
            ph_raw = int(1850 + (ph_val - 7.0) * 120)
            if ph_val < 6.5:
                ph_status = 'acidic'
            elif ph_val > 7.5:
                ph_status = 'alkaline'
            else:
                ph_status = 'neutral'
            
            # Soil moisture: drops slowly, jumps after rain or irrigation
            base_moisture = 58.0 + 8.0 * math.cos(i * 0.05)
            if is_rain_window:
                base_moisture = min(82.0, base_moisture + 15.0)
            soil_moist = round(max(30.0, min(85.0, base_moisture)), 1)
            # Soil moisture raw ADC (10-bit: 1023 dry, 300 wet)
            moist_raw = int(1023 - (soil_moist / 100.0) * 650)
            
            if soil_moist < 35:
                condition = 'Dry'
            elif soil_moist < 48:
                condition = 'Low'
            elif soil_moist <= 72:
                condition = 'Optimal'
            elif soil_moist <= 82:
                condition = 'High'
            else:
                condition = 'Excessive'
            
            records.append((
                'arduino-iot-01',
                'Smart Agri Edge Node 1',
                dht22_temp,
                humidity,
                probe_temp,
                rain_detected,
                rain_raw,
                ph_val,
                ph_raw,
                ph_status,
                soil_moist,
                moist_raw,
                condition,
                0, # is_live_hardware (0 = baseline history, clearly labelled)
                'SIMULATED',
                94.0,
                -68,
                ts.strftime('%Y-%m-%d %H:%M:%S')
            ))

        sql = """
        INSERT INTO sensor_readings (
            device_id, device_name, dht22_temp_c, dht22_humidity_pct, probe_temp_c,
            rain_detected, rain_raw_adc, ph_value, ph_raw_adc, ph_status,
            soil_moisture_pct, soil_moisture_raw_adc, soil_condition,
            is_live_hardware, connection_mode, battery_pct, signal_rssi, created_at
        ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """
        cursor.executemany(sql, records)
        conn.commit()
        print(f"Successfully inserted {len(records)} historical sensor records.")
    
    conn.close()

if __name__ == "__main__":
    seed_history()
