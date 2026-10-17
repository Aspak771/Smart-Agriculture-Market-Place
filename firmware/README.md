# Smart Agriculture Marketplace — Hardware & Sensor Setup Guide

This guide details how to wire, configure, flash, and connect your physical Arduino/ESP32 hardware to the Smart Agriculture Marketplace real-time IoT monitoring platform via direct Wi-Fi HTTP or USB Serial.

---

## 1. Supported Sensors & Specifications

| Sensor | Measurements | Range | Output Type | Default Pin (Uno/Nano) | Default Pin (ESP32) |
|---|---|---|---|---|---|
| **DHT22 (AM2302)** | Ambient Temperature (°C), Humidity (%) | -40 to 80°C, 0-100% RH | Digital 1-Wire protocol | **D4** | **GPIO 4** |
| **DS18B20 Temp Probe** | Soil / Liquid Temperature (°C) | -55 to 125°C (±0.5°C) | Dallas 1-Wire Digital | **D2** (4.7kΩ pullup) | **GPIO 15** (4.7kΩ pullup) |
| **Rain Detector (FC-37)** | Precipitation Status & Raw ADC | Digital (0/1) & Analog (0-1023 / 0-4095) | Digital Active-LOW + Analog | **D7 (DO)** & **A1 (AO)** | **GPIO 13 (DO)** & **GPIO 34 (AO)** |
| **Analog pH Sensor** | Soil / Liquid Reaction (pH) | 0.0 to 14.0 pH | Analog Voltage (0–5V or 0–3.3V) | **A0** | **GPIO 35** |
| **Soil Moisture Sensor** | Volumetric Soil Moisture (%) | 0% (Air Dry) to 100% (Saturated) | Analog Voltage | **A2** | **GPIO 32** |

---

## 2. Wiring Connections

### A. Arduino Uno / Nano / Mega
1. **DHT22**:
   - VCC -> 5V
   - DATA -> **Pin D4** (connect 10kΩ resistor between VCC and DATA if module has no built-in pullup)
   - GND -> GND
2. **DS18B20 Waterproof Temperature Probe**:
   - RED (VCC) -> 5V
   - YELLOW / BLUE (DATA) -> **Pin D2**
   - BLACK (GND) -> GND
   - *Important:* Connect a 4.7kΩ resistor between RED (5V) and YELLOW (DATA).
3. **Rain Detector (FC-37 Module)**:
   - VCC -> 5V
   - GND -> GND
   - D0 -> **Pin D7**
   - A0 -> **Pin A1**
4. **Analog pH Sensor**:
   - VCC -> 5V
   - GND -> GND
   - AOUT (Signal) -> **Pin A0**
5. **Soil Moisture Sensor (Capacitive v1.2 / Resistive)**:
   - VCC -> 5V
   - GND -> GND
   - AOUT (Signal) -> **Pin A2**

---

### B. ESP32 (3.3V Logic)
1. **DHT22**: VCC -> 3.3V, GND -> GND, DATA -> **GPIO 4**
2. **DS18B20**: VCC -> 3.3V, GND -> GND, DATA -> **GPIO 15** (with 4.7kΩ pullup to 3.3V)
3. **Rain Detector**: VCC -> 3.3V, GND -> GND, D0 -> **GPIO 13**, A0 -> **GPIO 34**
4. **pH Sensor**: VCC -> 5V (or 3.3V module), GND -> GND, Signal -> **GPIO 35**
5. **Soil Moisture**: VCC -> 3.3V, GND -> GND, Signal -> **GPIO 32**

---

## 3. ESP32 Wi-Fi HTTP Integration Guide

The ESP32 communicates directly with the backend API via Wi-Fi HTTP POST requests containing real-time JSON telemetry.

### Critical Network Rule:
> **IMPORTANT:** Do NOT use `http://localhost:3000` on the ESP32.
> On an ESP32 micro-controller, `localhost` refers to the ESP32 chip itself, NOT your computer.
> The ESP32 must target your computer's local LAN IP address on your Wi-Fi network.

### Finding Your Computer's Local IP Address:
1. Open PowerShell or Command Prompt on your computer.
2. Run:
   ```powershell
   ipconfig
   ```
3. Look for your active Wi-Fi or Ethernet adapter's **IPv4 Address** (e.g., `192.168.1.150`).
4. Set the `SERVER_URL` in `firmware/smart_agriculture_esp32/smart_agriculture_esp32.ino`:
   ```cpp
   const char* WIFI_SSID = "Your_WiFi_Network_Name";
   const char* WIFI_PASSWORD = "Your_WiFi_Password";
   const char* SERVER_URL = "http://192.168.1.150:3000/api/iot/telemetry";
   ```

### Firewall Note:
Ensure Windows Defender Firewall allows incoming connections on port `3000` (Node.js/Next.js) from the local network, or temporarily test on a private home network.

---

## 4. Flashing the Firmware

### Required Arduino IDE Libraries:
Open Arduino IDE -> **Tools** -> **Manage Libraries...** and install:
1. `DHT sensor library` by Adafruit
2. `Adafruit Unified Sensor`
3. `OneWire` by Paul Stoffregen
4. `DallasTemperature` by Miles Burton

### Board Support:
In Arduino IDE -> **Tools** -> **Board** -> **Boards Manager...**, install `esp32` by Espressif Systems.

### Uploading:
- **For ESP32 (Wi-Fi HTTP Mode)**:
  1. Open `firmware/smart_agriculture_esp32/smart_agriculture_esp32.ino`.
  2. Set `WIFI_SSID`, `WIFI_PASSWORD`, and `SERVER_URL`.
  3. Select **ESP32 Dev Module** under **Tools -> Board -> esp32**.
  4. Select your ESP32 COM port under **Tools -> Port**.
  5. Click **Upload**.
  6. Open **Tools -> Serial Monitor** and set baud rate to **115200**.

- **For Arduino Uno / Nano (USB Serial Mode)**:
  1. Open `firmware/smart_agriculture_arduino/smart_agriculture_arduino.ino`.
  2. Select your board under **Tools -> Board** (e.g., Arduino Uno) and the COM Port.
  3. Click **Upload**.

---

## 5. HTTP Telemetry Data Format

The ESP32 transmits structured JSON telemetry to `POST /api/iot/telemetry`:

```json
{
  "device_id": "esp32-agri-01",
  "device_name": "ESP32 Precision Station",
  "firmware_version": "v2.1.0-http",
  "is_live_hardware": 1,
  "connection_mode": "WIFI_HTTP",
  "uptime_ms": 34500,
  "battery_pct": 98.0,
  "signal_rssi": -65,
  "dht22_temp_c": 26.50,
  "dht22_humidity_pct": 62.0,
  "probe_temp_c": 24.20,
  "rain_detected": 0,
  "rain_raw_adc": 890,
  "ph_value": 6.85,
  "ph_raw_adc": 2045,
  "ph_status": "neutral",
  "soil_moisture_pct": 58.4,
  "soil_moisture_raw_adc": 2150,
  "soil_condition": "Optimal",
  "sensors": {
    "dht22": { "sensor_id": "dht22-canopy", "temp_c": 26.50, "humidity_pct": 62.0 },
    "temp_probe": { "sensor_id": "ds18b20-probe", "temp_c": 24.20 },
    "rain": { "sensor_id": "fc37-rain", "detected": false, "raw_adc": 890 },
    "ph": { "sensor_id": "ph-probe", "ph_value": 6.85, "raw_adc": 2045, "status": "neutral" },
    "soil_moisture": { "sensor_id": "soil-vwc", "moisture_pct": 58.4, "raw_adc": 2150, "condition": "Optimal" }
  }
}
```

### Backend Ingestion Response (`200 OK`):
```json
{
  "success": true,
  "message": "Sensor readings recorded successfully",
  "readingId": 342,
  "timestamp": "2026-10-16T13:50:00.000Z",
  "reading": {
    "deviceId": "esp32-agri-01",
    "deviceName": "ESP32 Precision Station",
    "connectionMode": "WIFI_HTTP",
    "isLiveHardware": true,
    "batteryPct": 98,
    "signalRssi": -65,
    "dht22": { "tempC": 26.5, "humidityPct": 62 },
    "tempProbe": { "tempC": 24.2 },
    "rain": { "detected": false, "rawAdc": 890 },
    "ph": { "value": 6.85, "status": "neutral", "rawAdc": 2045 },
    "soilMoisture": { "percentage": 58.4, "condition": "Optimal", "rawAdc": 2150 }
  }
}
```

---

## 6. Starting the Backend & Dashboard

1. Navigate to the project directory:
   ```bash
   cd "smart agricutural marketplace"
   ```
2. Start the Next.js server:
   ```bash
   npm run dev
   ```
   The backend API and UI will be available at `http://localhost:3000`.
3. Open your browser and navigate to:
   - Primary IoT Dashboard: `http://localhost:3000/farmer/iot`
   - Fleet Overview: `http://localhost:3000/iot`
   - Sensors Page: `http://localhost:3000/sensors`

---

## 7. Connection States & Dashboard Indicators

- **HARDWARE LIVE (Green):** Telemetry packet received via Wi-Fi HTTP or USB Serial within the last 15 seconds. Displays real-time sensor cards, live charts, and "Wi-Fi HTTP" transmission mode badge.
- **HARDWARE STALE (Amber):** Last telemetry packet was received between 15 and 120 seconds ago. Waiting for the next transmission cycle.
- **DEVICE OFFLINE (Gray):** No telemetry packet received for more than 120 seconds. The dashboard displays the last stored readings or baseline historical data with clear "Hardware Offline" labeling.
