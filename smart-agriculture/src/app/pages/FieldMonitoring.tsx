/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState, useMemo } from "react";
import { Card } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { 
  Droplets, 
  Thermometer, 
  Leaf, 
  Activity,
  MapPin,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { soilSensors, weatherStation, generateHistoricalData } from "../data/mockSensorData";

export function FieldMonitoring() {
  const [selectedSensor, setSelectedSensor] = useState(soilSensors[0].id);
  const sensor = soilSensors.find(s => s.id === selectedSensor) || soilSensors[0];

  // Generate historical data for charts - aggregate to daily averages
  const moistureHistory = useMemo(() => {
    const rawHistory = generateHistoricalData(7);
    const dailyMap = new Map<string, { sum: number; count: number; dateNum: number }>();
    rawHistory.forEach((d) => {
      const date = new Date(d.timestamp);
      const dayKey = `${date.getDate()}/${date.getMonth() + 1}`;
      const existing = dailyMap.get(dayKey);
      if (existing) {
        existing.sum += d.value;
        existing.count += 1;
      } else {
        dailyMap.set(dayKey, { sum: d.value, count: 1, dateNum: date.getTime() });
      }
    });
    return Array.from(dailyMap.entries()).map(([day, { sum, count, dateNum }]) => ({
      time: day,
      value: Math.round((sum / count) * 10) / 10,
      dateNum,
    })).sort((a, b) => a.dateNum - b.dateNum);
  }, []);

  const nutrientData = [
    { nutrient: 'Nitơ (N)', value: sensor.nitrogen, unit: 'mg/kg', optimal: [35, 60], status: sensor.nitrogen >= 35 && sensor.nitrogen <= 60 ? 'good' : 'warning' },
    { nutrient: 'Phốt pho (P)', value: sensor.phosphorus, unit: 'mg/kg', optimal: [15, 30], status: sensor.phosphorus >= 15 && sensor.phosphorus <= 30 ? 'good' : 'warning' },
    { nutrient: 'Kali (K)', value: sensor.potassium, unit: 'mg/kg', optimal: [150, 200], status: sensor.potassium >= 150 && sensor.potassium <= 200 ? 'good' : 'warning' },
  ];

  // SVG Line Chart component
  const MoistureChart = ({ data, height = 300 }: { data: typeof moistureHistory; height?: number }) => {
    const padding = { top: 20, right: 20, bottom: 40, left: 50 };
    const chartWidth = 600;
    const chartHeight = height;
    const innerWidth = chartWidth - padding.left - padding.right;
    const innerHeight = chartHeight - padding.top - padding.bottom;

    const minVal = 0;
    const maxVal = 100;

    const points = data.map((d, i) => ({
      x: padding.left + (i / Math.max(data.length - 1, 1)) * innerWidth,
      y: padding.top + innerHeight - ((d.value - minVal) / (maxVal - minVal)) * innerHeight,
      value: d.value,
      label: d.time,
    }));

    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

    const yTicks = [0, 20, 40, 60, 80, 100];

    return (
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full" style={{ height }}>
        {/* Grid lines */}
        {yTicks.map((tick) => {
          const y = padding.top + innerHeight - ((tick - minVal) / (maxVal - minVal)) * innerHeight;
          return (
            <g key={`y-${tick}`}>
              <line x1={padding.left} y1={y} x2={chartWidth - padding.right} y2={y} stroke="#f0f0f0" strokeWidth={1} />
              <text x={padding.left - 8} y={y + 4} textAnchor="end" className="text-[11px] fill-gray-500">{tick}</text>
            </g>
          );
        })}
        {/* Line */}
        <path d={pathD} fill="none" stroke="#3b82f6" strokeWidth={2.5} strokeLinejoin="round" />
        {/* Dots and labels */}
        {points.map((p, i) => (
          <g key={`point-${i}`}>
            <circle cx={p.x} cy={p.y} r={4} fill="#3b82f6" stroke="white" strokeWidth={2} />
            <text x={p.x} y={chartHeight - 10} textAnchor="middle" className="text-[10px] fill-gray-500">{p.label}</text>
          </g>
        ))}
        {/* Y-axis label */}
        <text x={12} y={chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 12, ${chartHeight / 2})`} className="text-[11px] fill-gray-500">Độ ẩm (%)</text>
      </svg>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-1">Giám sát thực địa</h2>
        <p className="text-sm text-gray-500">
          Dữ liệu cảm biến đất và điều kiện môi trường thời gian thực
        </p>
      </div>

      {/* Sensor Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {soilSensors.map((s) => (
          <Card
            key={s.id}
            className={`p-4 cursor-pointer transition-all ${
              selectedSensor === s.id 
                ? 'ring-2 ring-green-600 bg-green-50' 
                : 'hover:shadow-md'
            }`}
            onClick={() => setSelectedSensor(s.id)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <MapPin className="text-green-600" size={18} />
                <span className="font-medium text-sm text-gray-900">{s.id}</span>
              </div>
              <Badge variant={
                s.status === 'normal' ? 'default' : 
                s.status === 'warning' ? 'secondary' : 
                'destructive'
              }>
                {s.status === 'normal' ? 'OK' : 
                 s.status === 'warning' ? '!' : 
                 '!!'}
              </Badge>
            </div>
            <p className="text-xs text-gray-600 mb-2">{s.location}</p>
            <div className="flex items-center gap-2 text-sm">
              <Droplets size={14} className="text-blue-600" />
              <span className="text-gray-900">{s.moisture}%</span>
              <span className="text-gray-400">|</span>
              <Thermometer size={14} className="text-orange-600" />
              <span className="text-gray-900">{s.temperature}°C</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Detailed Information */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="nutrients">Dinh dưỡng</TabsTrigger>
          <TabsTrigger value="history">Lịch sử</TabsTrigger>
          <TabsTrigger value="weather">Thời tiết</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Droplets className="text-blue-600" size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Độ ẩm đất</p>
                  <p className="text-2xl font-semibold text-gray-900">{sensor.moisture}%</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {sensor.moisture >= 40 && sensor.moisture <= 70 ? (
                  <>
                    <TrendingUp className="text-green-600" size={16} />
                    <span className="text-sm text-green-600">Trong ngưỡng tối ưu</span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="text-amber-600" size={16} />
                    <span className="text-sm text-amber-600">Ngoài ngưỡng (40-70%)</span>
                  </>
                )}
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Activity className="text-purple-600" size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Độ pH</p>
                  <p className="text-2xl font-semibold text-gray-900">{sensor.ph}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {sensor.ph >= 6.0 && sensor.ph <= 7.5 ? (
                  <>
                    <TrendingUp className="text-green-600" size={16} />
                    <span className="text-sm text-green-600">Trong ngưỡng tối ưu</span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="text-amber-600" size={16} />
                    <span className="text-sm text-amber-600">Ngoài ngưỡng (6.0-7.5)</span>
                  </>
                )}
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Thermometer className="text-orange-600" size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Nhiệt độ đất</p>
                  <p className="text-2xl font-semibold text-gray-900">{sensor.temperature}°C</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {sensor.temperature <= 35 ? (
                  <>
                    <TrendingUp className="text-green-600" size={16} />
                    <span className="text-sm text-green-600">Nhiệt độ bình thường</span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="text-red-600" size={16} />
                    <span className="text-sm text-red-600">Quá nóng (&gt;35°C)</span>
                  </>
                )}
              </div>
            </Card>
          </div>

          <Card className="p-6">
            <h3 className="font-medium text-gray-900 mb-4">Xu hướng độ ẩm đất (7 ngày)</h3>
            <MoistureChart data={moistureHistory} height={300} />
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="text-gray-600" size={20} />
              <div>
                <p className="font-medium text-gray-900">Vị trí cảm biến</p>
                <p className="text-sm text-gray-500">{sensor.location}</p>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-3 text-sm text-gray-600">
              <p>Tọa độ: {sensor.coordinates.lat.toFixed(4)}, {sensor.coordinates.lng.toFixed(4)}</p>
              <p className="mt-1">Cập nhật lần cuối: {new Date(sensor.lastUpdate).toLocaleString('vi-VN')}</p>
            </div>
          </Card>
        </TabsContent>

        {/* Nutrients Tab */}
        <TabsContent value="nutrients" className="space-y-4">
          <Card className="p-6">
            <h3 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
              <Leaf className="text-green-600" />
              Phân tích dinh dưỡng đất
            </h3>
            <div className="space-y-6">
              {nutrientData.map((nutrient) => (
                <div key={nutrient.nutrient}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{nutrient.nutrient}</span>
                    <span className="text-gray-600">{nutrient.value} {nutrient.unit}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-3 rounded-full transition-all ${
                        nutrient.status === 'good' ? 'bg-green-600' : 'bg-amber-600'
                      }`}
                      style={{ width: `${Math.min((nutrient.value / nutrient.optimal[1]) * 100, 100)}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1 text-xs text-gray-500">
                    <span>Tối ưu: {nutrient.optimal[0]} - {nutrient.optimal[1]} {nutrient.unit}</span>
                    <Badge variant={nutrient.status === 'good' ? 'default' : 'secondary'}>
                      {nutrient.status === 'good' ? 'Tốt' : 'Cần bổ sung'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-medium text-gray-900 mb-4">Khuyến nghị</h3>
            <div className="space-y-3">
              {sensor.nitrogen < 35 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="font-medium text-amber-900">Thiếu Nitơ (N)</p>
                  <p className="text-sm text-amber-700 mt-1">
                    Nên bổ sung phân đạm để tăng hàm lượng nitơ lên mức tối ưu.
                  </p>
                </div>
              )}
              {sensor.phosphorus < 15 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="font-medium text-amber-900">Thiếu Phốt pho (P)</p>
                  <p className="text-sm text-amber-700 mt-1">
                    Nên bổ sung phân lân để cải thiện hàm lượng phốt pho.
                  </p>
                </div>
              )}
              {sensor.potassium < 150 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="font-medium text-amber-900">Thiếu Kali (K)</p>
                  <p className="text-sm text-amber-700 mt-1">
                    Nên bổ sung phân kali để tăng độ bền của cây trồng.
                  </p>
                </div>
              )}
              {sensor.nitrogen >= 35 && sensor.phosphorus >= 15 && sensor.potassium >= 150 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="font-medium text-green-900">Dinh dưỡng cân đối</p>
                  <p className="text-sm text-green-700 mt-1">
                    Tất cả các chỉ số dinh dưỡng đều trong ngưỡng tối ưu. Tiếp tục duy trì chế độ bón phân hiện tại.
                  </p>
                </div>
              )}
            </div>
          </Card>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card className="p-6">
            <h3 className="font-medium text-gray-900 mb-4">Lịch sử đo lường (7 ngày qua)</h3>
            <MoistureChart data={moistureHistory} height={400} />
          </Card>
        </TabsContent>

        {/* Weather Tab */}
        <TabsContent value="weather" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-6">
              <h3 className="font-medium text-gray-900 mb-4">Thời tiết hiện tại</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Nhiệt độ không khí</span>
                  <span className="font-semibold text-gray-900">{weatherStation.temperature}°C</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Độ ẩm không khí</span>
                  <span className="font-semibold text-gray-900">{weatherStation.humidity}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Lượng mưa</span>
                  <span className="font-semibold text-gray-900">{weatherStation.rainfall} mm</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Tốc độ gió</span>
                  <span className="font-semibold text-gray-900">{weatherStation.windSpeed} km/h</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Bức xạ mặt trời</span>
                  <span className="font-semibold text-gray-900">{weatherStation.solarRadiation} W/m²</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-medium text-gray-900 mb-4">Ảnh hưởng đến canh tác</h3>
              <div className="space-y-3">
                {weatherStation.temperature > 35 && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-sm font-medium text-red-900">Nhiệt độ cao</p>
                    <p className="text-xs text-red-700 mt-1">Cần tăng cường tưới tiêu và che phủ.</p>
                  </div>
                )}
                {weatherStation.rainfall > 5 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-sm font-medium text-blue-900">Mưa lớn</p>
                    <p className="text-xs text-blue-700 mt-1">Tạm dừng tưới tiêu, kiểm tra thoát nước.</p>
                  </div>
                )}
                {weatherStation.solarRadiation > 800 && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <p className="text-sm font-medium text-yellow-900">Bức xạ mặt trời cao</p>
                    <p className="text-xs text-yellow-700 mt-1">Điều kiện tốt cho quang hợp.</p>
                  </div>
                )}
                {weatherStation.temperature <= 35 && weatherStation.rainfall <= 5 && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-sm font-medium text-green-900">Điều kiện lý tưởng</p>
                    <p className="text-xs text-green-700 mt-1">Thời tiết thuận lợi cho sinh trưởng.</p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
