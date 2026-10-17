import {
  Farm,
  Field,
  Crop,
  Device,
  IrrigationZone,
  IrrigationEvent,
  WeatherCurrent,
  WeatherForecastDay,
  SoilHealthData,
  CropHealthAnalysis,
  DiseasePrediction,
  PestPrediction,
  Task,
  HarvestRecord,
  FarmExpense,
  FarmIncome,
  FarmNotification,
  AIInsight,
  DashboardSummary,
  TaskStatus,
  TaskPriority,
  PumpStatus,
  IrrigationMode,
} from '../types';

import {
  INITIAL_FARMS,
  INITIAL_FIELDS,
  INITIAL_CROPS,
  INITIAL_DEVICES,
  INITIAL_IRRIGATION_ZONES,
  INITIAL_IRRIGATION_EVENTS,
  CURRENT_WEATHER,
  WEATHER_FORECAST,
  SOIL_HEALTH_RECORDS,
  CROP_HEALTH_ANALYSES,
  DISEASE_PREDICTIONS,
  PEST_PREDICTIONS,
  INITIAL_TASKS,
  INITIAL_HARVESTS,
  INITIAL_EXPENSES,
  INITIAL_INCOMES,
  INITIAL_NOTIFICATIONS,
  INITIAL_AI_INSIGHTS,
} from '../data/seedData';

// In-memory persistent state during server runtime
let farms: Farm[] = [...INITIAL_FARMS];
let fields: Field[] = [...INITIAL_FIELDS];
let crops: Crop[] = [...INITIAL_CROPS];
let devices: Device[] = [...INITIAL_DEVICES];
let irrigationZones: IrrigationZone[] = [...INITIAL_IRRIGATION_ZONES];
let irrigationEvents: IrrigationEvent[] = [...INITIAL_IRRIGATION_EVENTS];
let tasks: Task[] = [...INITIAL_TASKS];
let harvests: HarvestRecord[] = [...INITIAL_HARVESTS];
let expenses: FarmExpense[] = [...INITIAL_EXPENSES];
let incomes: FarmIncome[] = [...INITIAL_INCOMES];
let notifications: FarmNotification[] = [...INITIAL_NOTIFICATIONS];
let activeFarmId: string = 'farm-01';

export const farmRepository = {
  // Farm Operations
  async getFarms(): Promise<Farm[]> {
    return farms;
  },

  async getFarmById(id: string): Promise<Farm | undefined> {
    return farms.find((f) => f.id === id);
  },

  async getActiveFarm(): Promise<Farm> {
    const found = farms.find((f) => f.id === activeFarmId);
    return found || farms[0];
  },

  async setActiveFarmId(id: string): Promise<Farm> {
    activeFarmId = id;
    return this.getActiveFarm();
  },

  async createFarm(data: Omit<Farm, 'id' | 'createdAt' | 'updatedAt'>): Promise<Farm> {
    const newFarm: Farm = {
      ...data,
      id: `farm-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    farms.unshift(newFarm);
    return newFarm;
  },

  // Field Operations
  async getFields(farmId?: string): Promise<Field[]> {
    const fid = farmId || activeFarmId;
    return fields.filter((f) => f.farmId === fid);
  },

  async getFieldById(id: string): Promise<Field | undefined> {
    return fields.find((f) => f.id === id);
  },

  // Crop Operations
  async getCrops(fieldId?: string): Promise<Crop[]> {
    if (fieldId) {
      return crops.filter((c) => c.fieldId === fieldId);
    }
    return crops;
  },

  async getCropById(id: string): Promise<Crop | undefined> {
    return crops.find((c) => c.id === id);
  },

  // IoT Device Operations
  async getDevices(farmId?: string): Promise<Device[]> {
    const fid = farmId || activeFarmId;
    return devices.filter((d) => d.farmId === fid);
  },

  async getDeviceById(id: string): Promise<Device | undefined> {
    return devices.find((d) => d.id === id);
  },

  async updateDeviceTelemetry(deviceId: string, updateData: Partial<Device>): Promise<Device | undefined> {
    let dev = devices.find((d) => d.deviceId === deviceId || d.id === deviceId);
    if (!dev) {
      dev = {
        id: `dev-${deviceId}`,
        farmId: activeFarmId,
        fieldName: 'Precision Sensor Hub A1',
        name: updateData.name || 'ESP32 Precision Station',
        deviceId,
        deviceType: (updateData.deviceType as any) || 'Weather station',
        status: updateData.status || 'ONLINE',
        batteryLevel: updateData.batteryLevel ?? 98,
        signalStrength: updateData.signalStrength ?? -65,
        firmwareVersion: updateData.firmwareVersion || 'v2.1.0-http',
        ipAddress: updateData.ipAddress,
        lastSeen: 'Just now',
        currentReading: updateData.currentReading || 'Active',
        readingUnit: updateData.readingUnit || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      devices.unshift(dev);
      return dev;
    }

    if (updateData.status) dev.status = updateData.status;
    if (updateData.batteryLevel !== undefined) dev.batteryLevel = updateData.batteryLevel;
    if (updateData.signalStrength !== undefined) dev.signalStrength = updateData.signalStrength;
    if (updateData.currentReading !== undefined) dev.currentReading = updateData.currentReading;
    if (updateData.readingUnit !== undefined) dev.readingUnit = updateData.readingUnit;
    if (updateData.lastSeen) dev.lastSeen = updateData.lastSeen;
    if (updateData.ipAddress) dev.ipAddress = updateData.ipAddress;
    dev.updatedAt = new Date().toISOString();
    return dev;
  },

  // Irrigation Operations
  async getIrrigationZones(farmId?: string): Promise<IrrigationZone[]> {
    const fid = farmId || activeFarmId;
    return irrigationZones.filter((z) => z.farmId === fid);
  },

  async getIrrigationZoneById(id: string): Promise<IrrigationZone | undefined> {
    return irrigationZones.find((z) => z.id === id);
  },

  async setPumpStatus(zoneId: string, status: PumpStatus): Promise<IrrigationZone | undefined> {
    const zone = irrigationZones.find((z) => z.id === zoneId);
    if (!zone) return undefined;

    zone.pumpStatus = status;
    zone.valveStatus = status === 'ON' ? 'OPEN' : 'CLOSED';
    zone.currentFlowRate = status === 'ON' ? 220.0 : 0.0;
    zone.updatedAt = new Date().toISOString();

    if (status === 'ON') {
      zone.lastIrrigatedAt = new Date().toISOString();
      const newEvent: IrrigationEvent = {
        id: `irrev-${Date.now()}`,
        zoneId: zone.id,
        zoneName: zone.name,
        startTime: new Date().toISOString(),
        durationMinutes: 30,
        waterUsedLiters: 6600,
        mode: zone.mode,
        triggerReason: 'Manual operator override command',
        status: 'IN_PROGRESS',
      };
      irrigationEvents.unshift(newEvent);
    } else {
      // mark event completed
      const activeEvent = irrigationEvents.find((e) => e.zoneId === zone.id && e.status === 'IN_PROGRESS');
      if (activeEvent) {
        activeEvent.status = 'COMPLETED';
        activeEvent.endTime = new Date().toISOString();
      }
    }

    return zone;
  },

  async setZoneMode(zoneId: string, mode: IrrigationMode): Promise<IrrigationZone | undefined> {
    const zone = irrigationZones.find((z) => z.id === zoneId);
    if (!zone) return undefined;
    zone.mode = mode;
    zone.updatedAt = new Date().toISOString();
    return zone;
  },

  async getIrrigationEvents(zoneId?: string): Promise<IrrigationEvent[]> {
    if (zoneId) {
      return irrigationEvents.filter((e) => e.zoneId === zoneId);
    }
    return irrigationEvents;
  },

  // Weather Operations
  async getCurrentWeather(): Promise<WeatherCurrent> {
    return CURRENT_WEATHER;
  },

  async getWeatherForecast(): Promise<WeatherForecastDay[]> {
    return WEATHER_FORECAST;
  },

  // Soil Health
  async getSoilHealthRecords(): Promise<SoilHealthData[]> {
    return SOIL_HEALTH_RECORDS;
  },

  // AI Crop Health & Diseases
  async getCropHealthAnalyses(): Promise<CropHealthAnalysis[]> {
    return CROP_HEALTH_ANALYSES;
  },

  async getDiseasePredictions(): Promise<DiseasePrediction[]> {
    return DISEASE_PREDICTIONS;
  },

  async getPestPredictions(): Promise<PestPrediction[]> {
    return PEST_PREDICTIONS;
  },

  // Tasks (Kanban)
  async getTasks(farmId?: string): Promise<Task[]> {
    const fid = farmId || activeFarmId;
    return tasks.filter((t) => t.farmId === fid);
  },

  async createTask(data: {
    title: string;
    description?: string;
    fieldId?: string;
    fieldName?: string;
    priority: TaskPriority;
    assignedTo?: string;
    dueDate: string;
  }): Promise<Task> {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      farmId: activeFarmId,
      ...data,
      status: 'TODO',
      createdAt: new Date().toISOString(),
    };
    tasks.unshift(newTask);
    return newTask;
  },

  async updateTaskStatus(taskId: string, status: TaskStatus): Promise<Task | undefined> {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return undefined;
    task.status = status;
    if (status === 'COMPLETED') {
      task.completedAt = new Date().toISOString();
    }
    return task;
  },

  async deleteTask(taskId: string): Promise<boolean> {
    const index = tasks.findIndex((t) => t.id === taskId);
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
  },

  // Harvest Operations
  async getHarvests(): Promise<HarvestRecord[]> {
    return harvests;
  },

  // Financials
  async getExpenses(farmId?: string): Promise<FarmExpense[]> {
    const fid = farmId || activeFarmId;
    return expenses.filter((e) => e.farmId === fid);
  },

  async getIncomes(farmId?: string): Promise<FarmIncome[]> {
    const fid = farmId || activeFarmId;
    return incomes.filter((i) => i.farmId === fid);
  },

  // Notifications
  async getNotifications(farmId?: string): Promise<FarmNotification[]> {
    const fid = farmId || activeFarmId;
    return notifications.filter((n) => n.farmId === fid);
  },

  async markNotificationRead(id: string): Promise<void> {
    const n = notifications.find((item) => item.id === id);
    if (n) n.isRead = true;
  },

  async markAllNotificationsRead(): Promise<void> {
    notifications.forEach((n) => (n.isRead = true));
  },

  // AI Insights
  async getAIInsights(): Promise<AIInsight[]> {
    return INITIAL_AI_INSIGHTS;
  },

  // Global Dashboard KPIs
  async getDashboardSummary(): Promise<DashboardSummary> {
    const currentFields = await this.getFields();
    const currentDevices = await this.getDevices();
    const currentNotifications = await this.getNotifications();

    const moistureAvg =
      currentFields.length > 0
        ? currentFields.reduce((acc, f) => acc + f.soilMoisturePct, 0) / currentFields.length
        : 68.0;

    const onlineDevices = currentDevices.filter((d) => d.status === 'ONLINE').length;
    const activeAlerts = currentNotifications.filter((n) => !n.isRead && (n.severity === 'HIGH' || n.severity === 'CRITICAL')).length;

    return {
      farmHealthScore: 92.4,
      soilMoistureAvg: Number(moistureAvg.toFixed(1)),
      temperatureC: CURRENT_WEATHER.temperature,
      humidityPct: CURRENT_WEATHER.humidity,
      rainProbabilityPct: CURRENT_WEATHER.rainProbability,
      waterSavedLiters: 1240,
      waterUsageTodayLiters: 43900,
      energyUsageKwh: 312.5,
      devicesOnlineCount: onlineDevices,
      devicesTotalCount: currentDevices.length,
      activeAlertsCount: activeAlerts || 3,
    };
  },
};
