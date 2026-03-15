/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
// Mock data for IoT sensors and field monitoring

export interface SensorReading {
  timestamp: string;
  value: number;
}

export interface SoilSensor {
  id: string;
  location: string;
  coordinates: { lat: number; lng: number };
  moisture: number; // %
  ph: number;
  nitrogen: number; // mg/kg
  phosphorus: number; // mg/kg
  potassium: number; // mg/kg
  temperature: number; // °C
  lastUpdate: string;
  status: 'normal' | 'warning' | 'critical';
}

export interface WeatherStation {
  id: string;
  location: string;
  temperature: number; // °C
  humidity: number; // %
  rainfall: number; // mm
  windSpeed: number; // km/h
  solarRadiation: number; // W/m²
  lastUpdate: string;
}

export interface IrrigationZone {
  id: string;
  name: string;
  area: number; // hectares
  status: 'active' | 'inactive' | 'scheduled';
  waterFlow: number; // L/min
  nextScheduled?: string;
  autoMode: boolean;
}

export interface FieldZone {
  id: string;
  name: string;
  area: number; // hectares
  cropType: string;
  ndvi: number; // 0-1
  health: 'excellent' | 'good' | 'fair' | 'poor';
  coordinates: { lat: number; lng: number }[];
}

// Generate mock historical data
export function generateHistoricalData(days: number = 7): SensorReading[] {
  const data: SensorReading[] = [];
  const now = new Date();
  
  for (let i = days * 24; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    data.push({
      timestamp: timestamp.toISOString(),
      value: Math.random() * 30 + 40 + Math.sin(i / 12) * 10, // Simulated pattern
    });
  }
  
  return data;
}

// Mock soil sensors
export const soilSensors: SoilSensor[] = [
  {
    id: 'SS001',
    location: 'Khu A - Đông Bắc',
    coordinates: { lat: 21.0285, lng: 105.8542 },
    moisture: 65,
    ph: 6.5,
    nitrogen: 45,
    phosphorus: 22,
    potassium: 180,
    temperature: 28,
    lastUpdate: new Date().toISOString(),
    status: 'normal',
  },
  {
    id: 'SS002',
    location: 'Khu B - Trung Tâm',
    coordinates: { lat: 21.0275, lng: 105.8532 },
    moisture: 42,
    ph: 7.2,
    nitrogen: 38,
    phosphorus: 18,
    potassium: 165,
    temperature: 29,
    lastUpdate: new Date().toISOString(),
    status: 'warning',
  },
  {
    id: 'SS003',
    location: 'Khu C - Tây Nam',
    coordinates: { lat: 21.0265, lng: 105.8522 },
    moisture: 55,
    ph: 6.8,
    nitrogen: 52,
    phosphorus: 25,
    potassium: 195,
    temperature: 27,
    lastUpdate: new Date().toISOString(),
    status: 'normal',
  },
  {
    id: 'SS004',
    location: 'Khu D - Đông Nam',
    coordinates: { lat: 21.0255, lng: 105.8552 },
    moisture: 35,
    ph: 5.8,
    nitrogen: 28,
    phosphorus: 12,
    potassium: 145,
    temperature: 30,
    lastUpdate: new Date().toISOString(),
    status: 'critical',
  },
];

// Mock weather station
export const weatherStation: WeatherStation = {
  id: 'WS001',
  location: 'Trạm Thời Tiết Trung Tâm',
  temperature: 32,
  humidity: 68,
  rainfall: 2.5,
  windSpeed: 12,
  solarRadiation: 850,
  lastUpdate: new Date().toISOString(),
};

// Mock irrigation zones
export const irrigationZones: IrrigationZone[] = [
  {
    id: 'IZ001',
    name: 'Khu Tưới A',
    area: 5.2,
    status: 'active',
    waterFlow: 450,
    autoMode: true,
  },
  {
    id: 'IZ002',
    name: 'Khu Tưới B',
    area: 3.8,
    status: 'inactive',
    waterFlow: 0,
    nextScheduled: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    autoMode: true,
  },
  {
    id: 'IZ003',
    name: 'Khu Tưới C',
    area: 4.5,
    status: 'scheduled',
    waterFlow: 0,
    nextScheduled: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    autoMode: false,
  },
  {
    id: 'IZ004',
    name: 'Khu Tưới D',
    area: 6.0,
    status: 'active',
    waterFlow: 520,
    autoMode: true,
  },
];

// Mock field zones with NDVI data
export const fieldZones: FieldZone[] = [
  {
    id: 'FZ001',
    name: 'Vùng Lúa A',
    area: 5.2,
    cropType: 'Lúa',
    ndvi: 0.78,
    health: 'excellent',
    coordinates: [
      { lat: 21.0290, lng: 105.8540 },
      { lat: 21.0290, lng: 105.8550 },
      { lat: 21.0280, lng: 105.8550 },
      { lat: 21.0280, lng: 105.8540 },
    ],
  },
  {
    id: 'FZ002',
    name: 'Vùng Rau B',
    area: 3.8,
    cropType: 'Rau',
    ndvi: 0.62,
    health: 'good',
    coordinates: [
      { lat: 21.0280, lng: 105.8540 },
      { lat: 21.0280, lng: 105.8550 },
      { lat: 21.0270, lng: 105.8550 },
      { lat: 21.0270, lng: 105.8540 },
    ],
  },
  {
    id: 'FZ003',
    name: 'Vùng Ngô C',
    area: 4.5,
    cropType: 'Ngô',
    ndvi: 0.55,
    health: 'fair',
    coordinates: [
      { lat: 21.0270, lng: 105.8540 },
      { lat: 21.0270, lng: 105.8550 },
      { lat: 21.0260, lng: 105.8550 },
      { lat: 21.0260, lng: 105.8540 },
    ],
  },
  {
    id: 'FZ004',
    name: 'Vùng Lúa D',
    area: 6.0,
    cropType: 'Lúa',
    ndvi: 0.42,
    health: 'poor',
    coordinates: [
      { lat: 21.0260, lng: 105.8540 },
      { lat: 21.0260, lng: 105.8550 },
      { lat: 21.0250, lng: 105.8550 },
      { lat: 21.0250, lng: 105.8540 },
    ],
  },
];

// Thresholds for automation
export const automationThresholds = {
  moisture: {
    min: 40,
    max: 70,
  },
  ph: {
    min: 6.0,
    max: 7.5,
  },
  nitrogen: {
    min: 35,
    max: 60,
  },
  temperature: {
    max: 35,
  },
};
