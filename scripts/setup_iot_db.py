import os
import pymysql
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "mysql://root:Nayana%401488@localhost:3306/smart_agriculture")

def parse_db_url(url: str):
    # format: mysql://user:password@host:port/dbname
    without_prefix = url.replace("mysql://", "")
    auth, rest = without_prefix.split("@")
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
    return user, password, host, port, dbname

def setup_iot_table():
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

    ddl = """
    CREATE TABLE IF NOT EXISTS sensor_readings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      device_id VARCHAR(64) NOT NULL DEFAULT 'arduino-iot-01',
      device_name VARCHAR(128) NOT NULL DEFAULT 'Smart Agri Hub',
      dht22_temp_c DECIMAL(5, 2) NULL,
      dht22_humidity_pct DECIMAL(5, 2) NULL,
      probe_temp_c DECIMAL(5, 2) NULL,
      rain_detected TINYINT(1) NOT NULL DEFAULT 0,
      rain_raw_adc INT NULL,
      ph_value DECIMAL(4, 2) NULL,
      ph_raw_adc INT NULL,
      ph_status ENUM('acidic', 'neutral', 'alkaline') NULL,
      soil_moisture_pct DECIMAL(5, 2) NULL,
      soil_moisture_raw_adc INT NULL,
      soil_condition ENUM('Dry', 'Low', 'Optimal', 'High', 'Excessive') NULL,
      is_live_hardware TINYINT(1) NOT NULL DEFAULT 0,
      connection_mode ENUM('USB_SERIAL', 'WIFI_HTTP', 'MQTT', 'SIMULATED') NOT NULL DEFAULT 'SIMULATED',
      battery_pct DECIMAL(5, 2) NULL DEFAULT 100.0,
      signal_rssi INT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_device_time (device_id, created_at),
      INDEX idx_created_at (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """

    with conn.cursor() as cursor:
        cursor.execute(ddl)
        conn.commit()
        cursor.execute("DESCRIBE sensor_readings;")
        cols = [row['Field'] for row in cursor.fetchall()]
        print("sensor_readings table ready. Columns:", cols)
    conn.close()

if __name__ == "__main__":
    setup_iot_table()
