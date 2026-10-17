/*
 * =================================================================================
 * Smart Agriculture Marketplace — Arduino Multi-Sensor Firmware
 * =================================================================================
 * Supported Boards: Arduino Uno, Arduino Nano, Arduino Mega 2560
 * Communication: USB Serial (Baud: 115200) streaming JSON packets
 *
 * Connected Sensors:
 * 1. DHT22: Ambient Temperature (°C) & Relative Humidity (%)
 *    - Pin: Digital D4
 *    - Library: DHT sensor library by Adafruit
 *
 * 2. Temperature Probe: DS18B20 Waterproof 1-Wire Digital Sensor
 *    - Pin: Digital D2 (with 4.7kΩ pull-up resistor to 5V)
 *    - Libraries: OneWire, DallasTemperature
 *
 * 3. Rain Detector: FC-37 / YL-83 Rain Sensor Module
 *    - Digital Pin: D7 (LOW = Rain Detected, HIGH = No Rain)
 *    - Analog Pin: A1 (Raw ADC: 1023 Dry, <500 Wet)
 *
 * 4. pH Sensor: Analog pH Electrode Module (e.g. DFRobot Analog pH Meter)
 *    - Analog Pin: A0 (0 - 5V output)
 *    - Calibrated: pH = 7.0 + ((2.50 - Voltage) / 0.18)
 *
 * 5. Soil Moisture Sensor: Capacitive v1.2 or Resistive Soil Moisture Probe
 *    - Analog Pin: A2 (Air Dry ~ 850-1023, Water Saturated ~ 300-400)
 *    - Calibrated: 0% to 100% Volumetric Water Content
 * =================================================================================
 */

#include <DHT.h>
#include <OneWire.h>
#include <DallasTemperature.h>

// --- PIN DEFINITIONS ---
#define DHTPIN 4
#define DHTTYPE DHT22

#define ONE_WIRE_BUS 2

#define RAIN_DIGITAL_PIN 7
#define RAIN_ANALOG_PIN A1

#define PH_ANALOG_PIN A0

#define SOIL_ANALOG_PIN A2

// --- CALIBRATION CONSTANTS ---
// Soil Moisture ADC thresholds (Measure in air and in a glass of water)
const int SOIL_AIR_VALUE = 950;    // Dry sensor reading in air (0%)
const int SOIL_WATER_VALUE = 320;  // Submerged in water (100%)

// pH Sensor calibration (Voltage at pH 7.0 buffer is typically ~2.50V)
const float PH_NEUTRAL_VOLTAGE = 2.50;
const float PH_SLOPE = 0.18; // Volts per pH unit change

// --- OBJECT INITIALIZATION ---
DHT dht(DHTPIN, DHTTYPE);
OneWire oneWire(ONE_WIRE_BUS);
DallasTemperature probeSensors(&oneWire);

// Buffer for moving average filters
const int NUM_SAMPLES = 10;
unsigned long lastReadTime = 0;
const unsigned long READ_INTERVAL_MS = 2500; // Send telemetry every 2.5 seconds

void setup() {
  Serial.begin(115200);
  while (!Serial) {
    ; // Wait for serial port to connect (needed for native USB)
  }

  // Configure digital input pins
  pinMode(RAIN_DIGITAL_PIN, INPUT);

  // Initialize sensors
  dht.begin();
  probeSensors.begin();

  Serial.println(F("{\"status\":\"INITIALIZED\",\"device_id\":\"arduino-uno-01\",\"board\":\"Arduino Uno/Nano\"}"));
}

float readFilteredAnalog(int pin) {
  long sum = 0;
  for (int i = 0; i < NUM_SAMPLES; i++) {
    sum += analogRead(pin);
    delay(5);
  }
  return (float)sum / NUM_SAMPLES;
}

void loop() {
  unsigned long now = millis();
  if (now - lastReadTime >= READ_INTERVAL_MS) {
    lastReadTime = now;
    readAndTransmitSensors();
  }
}

void readAndTransmitSensors() {
  // 1. DHT22 Readings
  float dhtHumidity = dht.readHumidity();
  float dhtTempC = dht.readTemperature();
  bool dhtValid = !isnan(dhtHumidity) && !isnan(dhtTempC) && dhtTempC >= -40.0 && dhtTempC <= 80.0;

  // 2. Temperature Probe (DS18B20)
  probeSensors.requestTemperatures();
  float probeTempC = probeSensors.getTempCByIndex(0);
  bool probeValid = (probeTempC != DEVICE_DISCONNECTED_C) && (probeTempC >= -55.0 && probeTempC <= 125.0);

  // 3. Rain Detector
  int rainDigital = digitalRead(RAIN_DIGITAL_PIN);
  bool isRainDetected = (rainDigital == LOW); // Active-low on most LM393 comparator modules
  float rainRawAdc = readFilteredAnalog(RAIN_ANALOG_PIN);

  // 4. Analog pH Sensor
  float phRawAdc = readFilteredAnalog(PH_ANALOG_PIN);
  float phVoltage = (phRawAdc / 1023.0) * 5.0;
  // Convert voltage to pH: pH 7 = 2.5V
  float phValue = 7.0 + ((PH_NEUTRAL_VOLTAGE - phVoltage) / PH_SLOPE);
  if (phValue < 0.0) phValue = 0.0;
  if (phValue > 14.0) phValue = 14.0;

  const char* phStatus = "neutral";
  if (phValue < 6.5) phStatus = "acidic";
  else if (phValue > 7.5) phStatus = "alkaline";

  // 5. Soil Moisture Sensor
  float soilRawAdc = readFilteredAnalog(SOIL_ANALOG_PIN);
  // Map raw ADC to 0 - 100%
  float moisturePct = ((SOIL_AIR_VALUE - soilRawAdc) / (float)(SOIL_AIR_VALUE - SOIL_WATER_VALUE)) * 100.0;
  if (moisturePct < 0.0) moisturePct = 0.0;
  if (moisturePct > 100.0) moisturePct = 100.0;

  const char* soilCondition = "Optimal";
  if (moisturePct < 30.0) soilCondition = "Dry";
  else if (moisturePct < 45.0) soilCondition = "Low";
  else if (moisturePct <= 70.0) soilCondition = "Optimal";
  else if (moisturePct <= 85.0) soilCondition = "High";
  else soilCondition = "Excessive";

  // --- BUILD & TRANSMIT STRUCTURED JSON PACKET ---
  Serial.print(F("{\"device_id\":\"arduino-uno-01\","));
  Serial.print(F("\"device_name\":\"Arduino Uno Farm Node\","));
  Serial.print(F("\"is_live_hardware\":1,"));
  Serial.print(F("\"connection_mode\":\"USB_SERIAL\","));
  Serial.print(F("\"uptime_ms\":"));
  Serial.print(millis());
  Serial.print(F(",\"battery_pct\":98.5,"));

  // 1. DHT22
  Serial.print(F("\"dht22_temp_c\":"));
  if (dhtValid) Serial.print(dhtTempC, 2); else Serial.print(F("null"));
  Serial.print(F(",\"dht22_humidity_pct\":"));
  if (dhtValid) Serial.print(dhtHumidity, 1); else Serial.print(F("null"));

  // 2. Temp Probe
  Serial.print(F(",\"probe_temp_c\":"));
  if (probeValid) Serial.print(probeTempC, 2); else Serial.print(F("null"));

  // 3. Rain Sensor
  Serial.print(F(",\"rain_detected\":"));
  Serial.print(isRainDetected ? 1 : 0);
  Serial.print(F(",\"rain_raw_adc\":"));
  Serial.print((int)rainRawAdc);

  // 4. pH Sensor
  Serial.print(F(",\"ph_value\":"));
  Serial.print(phValue, 2);
  Serial.print(F(",\"ph_raw_adc\":"));
  Serial.print((int)phRawAdc);
  Serial.print(F(",\"ph_status\":\""));
  Serial.print(phStatus);
  Serial.print(F("\""));

  // 5. Soil Moisture
  Serial.print(F(",\"soil_moisture_pct\":"));
  Serial.print(moisturePct, 1);
  Serial.print(F(",\"soil_moisture_raw_adc\":"));
  Serial.print((int)soilRawAdc);
  Serial.print(F(",\"soil_condition\":\""));
  Serial.print(soilCondition);
  Serial.print(F("\"}"));
  Serial.println(); // Trailing newline
}
