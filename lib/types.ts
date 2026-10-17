export type UserRole = 'ADMIN' | 'FARM_OWNER' | 'MANAGER' | 'WORKER' | 'VIEWER';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  phoneNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export type FarmStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';

export interface Farm {
  id: string;
  name: string;
  location: string;
  latitude: number;
  longitude: number;
  totalArea: number; // acres
  farmType: string; // Commercial, Organic, Hydroponic, etc.
  status: FarmStatus;
  healthScore: number;
  ownerId: string;
  ownerName?: string;
  createdAt: string;
  updatedAt: string;
}

export type FieldStatus = 'PLANTED' | 'FALLOW' | 'PREPARATION' | 'HARVESTED';

export interface Field {
  id: string;
  farmId: string;
  name: string;
  area: number; // acres
  soilType: string;
  boundaryGeoJson?: string;
  status: FieldStatus;
  healthScore: number;
  currentCropId?: string;
  currentCropName?: string;
  irrigationZoneId?: string;
  soilMoisturePct: number;
  soilTemperatureC: number;
  soilPh: number;
  createdAt: string;
  updatedAt: string;
}

export type GrowthStage =
  | 'Seed'
  | 'Germination'
  | 'Seedling'
  | 'Vegetative'
  | 'Flowering'
  | 'Fruiting'
  | 'Maturity'
  | 'Harvest';

export interface Crop {
  id: string;
  fieldId: string;
  fieldName?: string;
  name: string;
  variety: string;
  plantingDate: string;
  expectedHarvestDate: string;
  actualHarvestDate?: string;
  area: number; // acres
  growthStage: GrowthStage;
  growthProgress: number; // 0 - 100%
  healthScore: number;
  irrigationReqDaily: number; // Liters / mm per day
  fertilizerReq?: string;
  expectedYield: number; // kg or tons
  actualYield?: number;
  status: 'PLANNED' | 'GROWING' | 'HARVESTED' | 'FAILED';
  createdAt: string;
  updatedAt: string;
}

export type DeviceType =
  | 'Soil moisture sensor'
  | 'Temperature sensor'
  | 'Humidity sensor'
  | 'Rain sensor'
  | 'pH sensor'
  | 'NPK sensor'
  | 'Light sensor'
  | 'Water flow meter'
  | 'Weather station'
  | 'Pump controller'
  | 'Irrigation controller';

export type DeviceStatus = 'ONLINE' | 'OFFLINE' | 'WARNING' | 'MAINTENANCE';

export interface Device {
  id: string;
  farmId: string;
  fieldId?: string;
  fieldName?: string;
  name: string;
  deviceId: string;
  deviceType: DeviceType;
  status: DeviceStatus;
  batteryLevel: number; // %
  signalStrength: number; // dBm
  firmwareVersion: string;
  ipAddress?: string;
  latitude?: number;
  longitude?: number;
  lastSeen: string;
  createdAt: string;
  updatedAt: string;
  currentReading?: string | number;
  readingUnit?: string;
}

export interface SensorReading {
  id: string;
  sensorId: string;
  deviceId: string;
  sensorType: string;
  value: number;
  unit: string;
  isAnomaly: boolean;
  timestamp: string;
}

export interface SoilHealthData {
  fieldId: string;
  fieldName: string;
  depthCm: number;
  moisture: number; // %
  temperature: number; // °C
  ph: number; // 0 - 14
  nitrogen: number; // mg/kg
  phosphorus: number; // mg/kg
  potassium: number; // mg/kg
  organicMatter: number; // %
  electricalCond: number; // dS/m
  healthScore: number; // 0 - 100
  category: 'Excellent' | 'Good' | 'Moderate' | 'Poor' | 'Critical';
  recommendations: string[];
  recordedAt: string;
}

export type IrrigationMode = 'AUTO' | 'MANUAL' | 'SCHEDULED';
export type PumpStatus = 'ON' | 'OFF' | 'IDLE' | 'FAULT';
export type ValveStatus = 'OPEN' | 'CLOSED';

export interface IrrigationZone {
  id: string;
  farmId: string;
  name: string;
  area: number;
  mode: IrrigationMode;
  pumpStatus: PumpStatus;
  valveStatus: ValveStatus;
  currentFlowRate: number; // L/min
  dailyWaterUsed: number; // Liters
  waterSavedLiters: number;
  targetMoistureMin: number;
  targetMoistureMax: number;
  lastIrrigatedAt?: string;
  assignedFields: string[];
  recommendation?: {
    action: 'IRRIGATE' | 'HOLD' | 'DELAY';
    reason: string;
    estimatedWaterSavingLiters: number;
    recommendedDurationMinutes: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface IrrigationEvent {
  id: string;
  zoneId: string;
  zoneName: string;
  startTime: string;
  endTime?: string;
  durationMinutes: number;
  waterUsedLiters: number;
  mode: IrrigationMode;
  triggerReason: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'CANCELLED' | 'FAILED';
}

export interface WeatherCurrent {
  temperature: number;
  feelsLike: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  windDirection: string;
  rainfall: number;
  rainProbability: number;
  uvIndex: number;
  solarRadiation: number;
  condition: string;
  sunrise: string;
  sunset: string;
  sprayCondition: 'OPTIMAL' | 'MODERATE' | 'POOR';
  sprayAdvice: string;
}

export interface WeatherForecastDay {
  date: string;
  dayName: string;
  tempMax: number;
  tempMin: number;
  humidity: number;
  rainProbability: number;
  rainfallMm: number;
  condition: string;
  windSpeedKmH: number;
  icon: string;
}

export interface CropHealthAnalysis {
  id: string;
  cropId: string;
  cropName: string;
  fieldId: string;
  fieldName: string;
  healthScore: number;
  vegetationIndex: number; // NDVI 0.0 - 1.0
  waterStress: 'Low' | 'Medium' | 'High';
  nutrientStress: 'Low' | 'Medium' | 'High';
  heatStress: 'Low' | 'Medium' | 'High';
  diseaseRisk: 'Low' | 'Medium' | 'High';
  isSimulated: boolean;
  summary: string;
  analyzedAt: string;
}

export interface DiseasePrediction {
  id: string;
  fieldId: string;
  fieldName: string;
  cropId: string;
  cropName: string;
  diseaseName: string;
  pathogenType: 'Fungal' | 'Bacterial' | 'Viral';
  probability: number;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  affectedAreaPct: number;
  recommendedAction: string;
  isSimulated: boolean;
  detectedDate: string;
}

export interface PestPrediction {
  id: string;
  fieldId: string;
  fieldName: string;
  cropId: string;
  cropName: string;
  pestName: string;
  probability: number;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  riskLevel: string;
  recommendedAction: string;
  isSimulated: boolean;
  detectedDate: string;
}

export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface Task {
  id: string;
  farmId: string;
  fieldId?: string;
  fieldName?: string;
  title: string;
  description?: string;
  assignedTo?: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  completedAt?: string;
  createdAt: string;
}

export interface HarvestRecord {
  id: string;
  fieldId: string;
  fieldName: string;
  cropId: string;
  cropName: string;
  variety: string;
  harvestDate: string;
  quantityKg: number;
  qualityGrade: string;
  expectedYieldKg: number;
  actualYieldKg: number;
  variancePct: number;
  pricePerKg: number;
  totalValue: number;
  notes?: string;
}

export interface FarmExpense {
  id: string;
  farmId: string;
  category:
    | 'Seeds'
    | 'Fertilizer'
    | 'Pesticides'
    | 'Labor'
    | 'Irrigation'
    | 'Electricity'
    | 'Fuel'
    | 'Equipment'
    | 'Maintenance';
  amount: number;
  description: string;
  date: string;
}

export interface FarmIncome {
  id: string;
  farmId: string;
  source: string;
  amount: number;
  description: string;
  date: string;
}

export type NotificationSeverity = 'INFO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface FarmNotification {
  id: string;
  farmId: string;
  title: string;
  message: string;
  type: string;
  severity: NotificationSeverity;
  isRead: boolean;
  linkUrl?: string;
  createdAt: string;
}

export interface AIInsight {
  id: string;
  category: 'Irrigation' | 'Soil' | 'Weather' | 'Disease' | 'Nutrient' | 'Harvest';
  title: string;
  description: string;
  confidence: number;
  actionUrl?: string;
  actionText?: string;
  createdAt: string;
}

export interface DashboardSummary {
  farmHealthScore: number;
  soilMoistureAvg: number;
  temperatureC: number;
  humidityPct: number;
  rainProbabilityPct: number;
  waterSavedLiters: number;
  waterUsageTodayLiters: number;
  energyUsageKwh: number;
  devicesOnlineCount: number;
  devicesTotalCount: number;
  activeAlertsCount: number;
}
