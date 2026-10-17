"""
Smart Agriculture Marketplace — Hardware Serial Bridge
Scans and communicates with connected Arduino/ESP32 via USB Serial.
"""
import os
import sys
import time
import json
import logging
import threading
import requests
import serial
import serial.tools.list_ports
from dotenv import load_dotenv

load_dotenv()

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s [%(levelname)s] [IoT-Bridge] %(message)s'
)
logger = logging.getLogger("IoTBridge")

NEXT_API_URL = os.getenv("NEXT_PUBLIC_APP_URL", "http://localhost:3000")
TELEMETRY_ENDPOINT = f"{NEXT_API_URL}/api/iot/telemetry"
BAUD_RATES = [115200, 9600]

class ArduinoSerialBridge:
    def __init__(self, target_port=None, baud_rate=115200):
        self.target_port = target_port
        self.baud_rate = baud_rate
        self.serial_conn = None
        self.is_running = False
        self.is_connected = False
        self.connected_port_name = None
        self.last_reading = None
        self.last_packet_time = None
        self._thread = None

    def list_available_ports(self):
        ports = serial.tools.list_ports.comports()
        detected = []
        for p in ports:
            is_likely_arduino = any(k in (p.description + p.manufacturer + p.hwid).lower() for k in [
                'arduino', 'ch340', 'cp210', 'ftdi', 'usb-serial', 'silicon labs', 'wch'
            ])
            detected.append({
                'device': p.device,
                'description': p.description,
                'manufacturer': p.manufacturer or 'Unknown',
                'isLikelyArduino': is_likely_arduino
            })
        return detected

    def auto_detect_port(self):
        ports = self.list_available_ports()
        if not ports:
            return None
        # Prioritize likely Arduino/ESP32 boards
        for p in ports:
            if p['isLikelyArduino']:
                return p['device']
        # Fallback to first COM port if available
        return ports[0]['device']

    def start(self):
        if self.is_running:
            return
        self.is_running = True
        self._thread = threading.Thread(target=self._run_loop, daemon=True)
        self._thread.start()
        logger.info("Serial bridge background listener started.")

    def stop(self):
        self.is_running = False
        if self.serial_conn and self.serial_conn.is_open:
            try:
                self.serial_conn.close()
            except Exception:
                pass
        self.is_connected = False
        logger.info("Serial bridge stopped.")

    def _run_loop(self):
        while self.is_running:
            port_to_try = self.target_port or self.auto_detect_port()
            if not port_to_try:
                self.is_connected = False
                self.connected_port_name = None
                time.sleep(3)
                continue

            # Attempt connection
            try:
                logger.info(f"Attempting to open serial connection on {port_to_try} at {self.baud_rate} baud...")
                self.serial_conn = serial.Serial(
                    port=port_to_try,
                    baudrate=self.baud_rate,
                    timeout=2.0
                )
                self.is_connected = True
                self.connected_port_name = port_to_try
                logger.info(f"Connected to Arduino hardware on {port_to_try}!")

                # Reading loop
                while self.is_running and self.serial_conn.is_open:
                    try:
                        line = self.serial_conn.readline().decode('utf-8', errors='replace').strip()
                        if not line:
                            continue

                        # Check if line is JSON
                        if line.startswith('{') and line.endswith('}'):
                            self._handle_sensor_json(line)
                        else:
                            # Debug log non-JSON log messages from Arduino (e.g. "Starting DHT22...")
                            logger.info(f"[Arduino Log] {line}")
                    except serial.SerialException as se:
                        logger.warning(f"Serial communication error on {port_to_try}: {se}")
                        break
                    except Exception as e:
                        logger.error(f"Error parsing serial data: {e}")

            except (serial.SerialException, FileNotFoundError, PermissionError) as e:
                self.is_connected = False
                self.connected_port_name = None
                # Wait before retry
                time.sleep(3)
            finally:
                if self.serial_conn and self.serial_conn.is_open:
                    try:
                        self.serial_conn.close()
                    except Exception:
                        pass
                self.is_connected = False
                self.connected_port_name = None

    def _handle_sensor_json(self, json_str):
        try:
            payload = json.loads(json_str)
            payload['is_live_hardware'] = 1
            payload['connection_mode'] = 'USB_SERIAL'
            self.last_reading = payload
            self.last_packet_time = time.time()
            logger.info(f"Received valid hardware telemetry: {payload}")

            # Relay to Next.js API
            try:
                res = requests.post(TELEMETRY_ENDPOINT, json=payload, timeout=3.0)
                if res.status_code == 200:
                    logger.info("Successfully pushed hardware reading to database via Next.js API.")
                else:
                    logger.warning(f"API responded with status {res.status_code}: {res.text}")
            except Exception as req_err:
                logger.error(f"Failed to forward reading to {TELEMETRY_ENDPOINT}: {req_err}")

        except json.JSONDecodeError:
            logger.debug(f"Ignored non-JSON line: {json_str}")

# Global bridge instance
bridge_instance = ArduinoSerialBridge()

if __name__ == "__main__":
    print("==================================================")
    print("  Smart Agriculture Marketplace — Serial Bridge   ")
    print("==================================================")
    ports = bridge_instance.list_available_ports()
    print("Detected COM Ports:")
    for p in ports:
        print(f"  - {p['device']}: {p['description']} (Likely Arduino: {p['isLikelyArduino']})")
    if not ports:
        print("  [Notice] No active COM ports detected. Connect your Arduino board via USB.")

    bridge_instance.start()
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        bridge_instance.stop()
        print("\nBridge stopped.")
