/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { Card } from "../components/ui/card";
import { 
  Droplets, 
  Thermometer, 
  Wind, 
  CloudRain, 
  Activity,
  AlertTriangle,
  CheckCircle2,
  Sprout
} from "lucide-react";
import { soilSensors, weatherStation, irrigationZones, fieldZones } from "../data/mockSensorData";

export function Dashboard() {
  // Calculate statistics
  const activeSensors = soilSensors.length;
  const criticalAlerts = soilSensors.filter(s => s.status === 'critical').length;
  const warningAlerts = soilSensors.filter(s => s.status === 'warning').length;
  const activeIrrigation = irrigationZones.filter(z => z.status === 'active').length;
  const totalArea = fieldZones.reduce((sum, zone) => sum + zone.area, 0);

  // Chart data
  const moistureData = soilSensors.map((sensor) => ({
    id: sensor.id,
    name: sensor.location.split(' - ')[1],
    value: sensor.moisture,
  }));

  const ndviData = fieldZones.map(zone => ({
    id: zone.id,
    name: zone.name,
    ndvi: zone.ndvi,
  }));

  const healthDistribution = [
    { name: 'Xuất sắc', value: fieldZones.filter(z => z.health === 'excellent').length, color: '#10b981' },
    { name: 'Tốt', value: fieldZones.filter(z => z.health === 'good').length, color: '#84cc16' },
    { name: 'Trung bình', value: fieldZones.filter(z => z.health === 'fair').length, color: '#f59e0b' },
    { name: 'Kém', value: fieldZones.filter(z => z.health === 'poor').length, color: '#ef4444' },
  ];

  const maxMoisture = Math.max(...moistureData.map(d => d.value), 100);
  const totalHealth = healthDistribution.reduce((s, d) => s + d.value, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-1">Tổng Quan Hệ Thống</h2>
        <p className="text-sm text-gray-500">
          Cập nhật lúc {new Date().toLocaleTimeString('vi-VN')}
        </p>
      </div>

      {/* Alert Banner */}
      {(criticalAlerts > 0 || warningAlerts > 0) && (
        <Card className="bg-amber-50 border-amber-200 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-amber-600 mt-0.5" size={20} />
            <div>
              <p className="font-medium text-amber-900">Cảnh báo hệ thống</p>
              <p className="text-sm text-amber-700 mt-1">
                {criticalAlerts > 0 && `${criticalAlerts} cảnh báo nghiêm trọng. `}
                {warningAlerts > 0 && `${warningAlerts} cảnh báo cần chú ý.`}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Cảm biến hoạt động</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">{activeSensors}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Activity className="text-green-600" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Nhiệt độ trung bình</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">{weatherStation.temperature}°C</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Thermometer className="text-orange-600" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Khu tưới hoạt động</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">{activeIrrigation}/{irrigationZones.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Droplets className="text-blue-600" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Tổng diện tích</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">{totalArea.toFixed(1)} ha</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Sprout className="text-purple-600" size={24} />
            </div>
          </div>
        </Card>
      </div>

      {/* Weather Info */}
      <Card className="p-6">
        <h3 className="font-medium text-gray-900 mb-4">Điều kiện thời tiết hiện tại</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          <div className="text-center">
            <Thermometer className="mx-auto text-orange-600 mb-2" size={32} />
            <p className="text-2xl font-semibold text-gray-900">{weatherStation.temperature}°C</p>
            <p className="text-sm text-gray-500 mt-1">Nhiệt độ</p>
          </div>
          <div className="text-center">
            <Droplets className="mx-auto text-blue-600 mb-2" size={32} />
            <p className="text-2xl font-semibold text-gray-900">{weatherStation.humidity}%</p>
            <p className="text-sm text-gray-500 mt-1">Độ ẩm</p>
          </div>
          <div className="text-center">
            <CloudRain className="mx-auto text-indigo-600 mb-2" size={32} />
            <p className="text-2xl font-semibold text-gray-900">{weatherStation.rainfall} mm</p>
            <p className="text-sm text-gray-500 mt-1">Lượng mưa</p>
          </div>
          <div className="text-center">
            <Wind className="mx-auto text-teal-600 mb-2" size={32} />
            <p className="text-2xl font-semibold text-gray-900">{weatherStation.windSpeed} km/h</p>
            <p className="text-sm text-gray-500 mt-1">Gió</p>
          </div>
          <div className="text-center">
            <Activity className="mx-auto text-yellow-600 mb-2" size={32} />
            <p className="text-2xl font-semibold text-gray-900">{weatherStation.solarRadiation} W/m²</p>
            <p className="text-sm text-gray-500 mt-1">Bức xạ mặt trời</p>
          </div>
        </div>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Moisture Chart - CSS Bar Chart */}
        <Card className="p-6">
          <h3 className="font-medium text-gray-900 mb-4">Độ ẩm đất theo khu vực</h3>
          <div className="space-y-4">
            {moistureData.map((d) => (
              <div key={d.id}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700">{d.name}</span>
                  <span className="text-sm font-medium text-gray-900">{d.value}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-6 overflow-hidden">
                  <div
                    className="h-6 rounded-full bg-blue-500 transition-all flex items-center justify-end pr-2"
                    style={{ width: `${(d.value / maxMoisture) * 100}%` }}
                  >
                    {d.value > 20 && (
                      <span className="text-xs text-white">{d.value}%</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-4 mt-2 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-xs text-gray-500">Độ ẩm (%)</span>
              </div>
              <span className="text-xs text-gray-400">Ngưỡng tối ưu: 40-70%</span>
            </div>
          </div>
        </Card>

        {/* NDVI Chart - CSS Bar Chart */}
        <Card className="p-6">
          <h3 className="font-medium text-gray-900 mb-4">Chỉ số NDVI theo vùng</h3>
          <div className="space-y-4">
            {ndviData.map((d) => {
              const color = d.ndvi >= 0.7 ? '#10b981' : d.ndvi >= 0.6 ? '#84cc16' : d.ndvi >= 0.5 ? '#f59e0b' : '#ef4444';
              return (
                <div key={d.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">{d.name}</span>
                    <span className="text-sm font-medium text-gray-900">{d.ndvi.toFixed(2)}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-6 overflow-hidden">
                    <div
                      className="h-6 rounded-full transition-all flex items-center justify-end pr-2"
                      style={{ width: `${d.ndvi * 100}%`, backgroundColor: color }}
                    >
                      {d.ndvi > 0.3 && (
                        <span className="text-xs text-white">{d.ndvi.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="flex items-center gap-3 mt-2 pt-2 border-t border-gray-100 flex-wrap">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#10b981' }} />
                <span className="text-xs text-gray-500">Xuất sắc</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#84cc16' }} />
                <span className="text-xs text-gray-500">Tốt</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#f59e0b' }} />
                <span className="text-xs text-gray-500">Trung bình</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#ef4444' }} />
                <span className="text-xs text-gray-500">Kém</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Health Distribution - CSS Chart */}
        <Card className="p-6">
          <h3 className="font-medium text-gray-900 mb-4">Phân bố sức khỏe cây trồng</h3>
          <div className="flex items-center justify-center py-6">
            <div className="relative w-48 h-48">
              {/* Donut chart using conic-gradient */}
              <div
                className="w-full h-full rounded-full"
                style={{
                  background: (() => {
                    const segments: string[] = [];
                    let cumPercent = 0;
                    healthDistribution.forEach((d) => {
                      const percent = totalHealth > 0 ? (d.value / totalHealth) * 100 : 0;
                      segments.push(`${d.color} ${cumPercent}% ${cumPercent + percent}%`);
                      cumPercent += percent;
                    });
                    return `conic-gradient(${segments.join(', ')})`;
                  })(),
                }}
              >
                <div className="absolute inset-6 bg-white rounded-full flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-semibold text-gray-900">{totalHealth}</p>
                    <p className="text-xs text-gray-500">Vùng</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {healthDistribution.map((d) => (
              <div key={d.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-sm text-gray-700">{d.name}: {d.value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Alerts */}
        <Card className="p-6">
          <h3 className="font-medium text-gray-900 mb-4">Trạng thái cảm biến</h3>
          <div className="space-y-3">
            {soilSensors.map((sensor) => (
              <div key={sensor.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  {sensor.status === 'normal' && <CheckCircle2 className="text-green-600" size={20} />}
                  {sensor.status === 'warning' && <AlertTriangle className="text-amber-600" size={20} />}
                  {sensor.status === 'critical' && <AlertTriangle className="text-red-600" size={20} />}
                  <div>
                    <p className="text-sm font-medium text-gray-900">{sensor.location}</p>
                    <p className="text-xs text-gray-500">Độ ẩm: {sensor.moisture}% | pH: {sensor.ph}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  sensor.status === 'normal' ? 'bg-green-100 text-green-700' :
                  sensor.status === 'warning' ? 'bg-amber-100 text-amber-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {sensor.status === 'normal' ? 'Bình thường' :
                   sensor.status === 'warning' ? 'Cảnh báo' :
                   'Nghiêm trọng'}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
