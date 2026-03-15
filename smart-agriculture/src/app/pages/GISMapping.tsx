/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from "react";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
  Map, 
  Layers, 
  Satellite,
  MapPin,
  TrendingUp,
  TrendingDown,
  Download,
  RefreshCw
} from "lucide-react";
import { fieldZones, soilSensors } from "../data/mockSensorData";
import { toast } from "sonner";

export function GISMapping() {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [mapLayer, setMapLayer] = useState<'satellite' | 'ndvi' | 'sensors'>('ndvi');

  const zone = selectedZone ? fieldZones.find(z => z.id === selectedZone) : null;

  // NDVI color scale
  const getNDVIColor = (ndvi: number) => {
    if (ndvi >= 0.7) return '#10b981'; // Excellent - Green
    if (ndvi >= 0.6) return '#84cc16'; // Good - Lime
    if (ndvi >= 0.5) return '#f59e0b'; // Fair - Amber
    return '#ef4444'; // Poor - Red
  };

  const getHealthLabel = (health: string) => {
    switch (health) {
      case 'excellent': return 'Xuất sắc';
      case 'good': return 'Tốt';
      case 'fair': return 'Trung bình';
      case 'poor': return 'Kém';
      default: return health;
    }
  };

  const ndviChartData = fieldZones.map((z) => ({
    id: z.id,
    name: z.name,
    ndvi: z.ndvi,
    area: z.area,
  }));

  const refreshData = () => {
    toast.success('Đã làm mới dữ liệu bản đồ');
  };

  const exportData = () => {
    toast.success('Đang xuất dữ liệu GIS...');
  };

  const avgNDVI = (fieldZones.reduce((sum, z) => sum + z.ndvi, 0) / fieldZones.length).toFixed(2);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-gray-900 mb-1">Bản đồ GIS & NDVI</h2>
          <p className="text-sm text-gray-500">
            Phân tích sức khỏe cây trồng từ dữ liệu vệ tinh và drone
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={refreshData}>
            <RefreshCw size={16} className="mr-2" />
            Làm mới
          </Button>
          <Button variant="outline" size="sm" onClick={exportData}>
            <Download size={16} className="mr-2" />
            Xuất dữ liệu
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">NDVI trung bình</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">{avgNDVI}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Layers className="text-green-600" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Vùng canh tác</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">{fieldZones.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Map className="text-blue-600" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Vùng tốt/xuất sắc</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">
                {fieldZones.filter(z => z.health === 'good' || z.health === 'excellent').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-green-600" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Vùng cần chú ý</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">
                {fieldZones.filter(z => z.health === 'fair' || z.health === 'poor').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <TrendingDown className="text-amber-600" size={24} />
            </div>
          </div>
        </Card>
      </div>

      {/* Map View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900 flex items-center gap-2">
              <Satellite className="text-blue-600" />
              Bản đồ thực địa
            </h3>
            <div className="flex gap-2">
              <Button
                variant={mapLayer === 'satellite' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMapLayer('satellite')}
              >
                <Satellite size={14} className="mr-1" />
                Vệ tinh
              </Button>
              <Button
                variant={mapLayer === 'ndvi' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMapLayer('ndvi')}
              >
                <Layers size={14} className="mr-1" />
                NDVI
              </Button>
              <Button
                variant={mapLayer === 'sensors' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMapLayer('sensors')}
              >
                <MapPin size={14} className="mr-1" />
                Cảm biến
              </Button>
            </div>
          </div>

          {/* Simulated Map */}
          <div className="relative bg-gradient-to-br from-green-100 to-green-200 rounded-lg overflow-hidden" style={{ height: '500px' }}>
            {/* Grid Background */}
            <div className="absolute inset-0 opacity-20">
              <div className="grid grid-cols-10 grid-rows-10 h-full">
                {Array.from({ length: 100 }).map((_, i) => (
                  <div key={i} className="border border-gray-400" />
                ))}
              </div>
            </div>

            {/* Field Zones */}
            {mapLayer === 'ndvi' && (
              <div className="absolute inset-0 p-8">
                <div className="grid grid-cols-2 gap-4 h-full">
                  {fieldZones.map((zone, index) => (
                    <button
                      key={zone.id}
                      onClick={() => setSelectedZone(zone.id)}
                      className={`relative rounded-lg border-2 transition-all ${
                        selectedZone === zone.id 
                          ? 'border-white shadow-lg scale-105 z-10' 
                          : 'border-transparent hover:border-white/50'
                      }`}
                      style={{ 
                        backgroundColor: getNDVIColor(zone.ndvi),
                        opacity: 0.85
                      }}
                    >
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                        <span className="font-semibold text-sm mb-1">{zone.name}</span>
                        <span className="text-xs bg-black/30 px-2 py-1 rounded">
                          NDVI: {zone.ndvi.toFixed(2)}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sensor Markers */}
            {mapLayer === 'sensors' && (
              <div className="absolute inset-0">
                {soilSensors.map((sensor, index) => (
                  <div
                    key={sensor.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `${20 + (index % 2) * 50}%`,
                      top: `${20 + Math.floor(index / 2) * 30}%`,
                    }}
                  >
                    <div className="relative">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
                        sensor.status === 'normal' ? 'bg-green-500' :
                        sensor.status === 'warning' ? 'bg-amber-500' :
                        'bg-red-500'
                      }`}>
                        <MapPin className="text-white" size={18} />
                      </div>
                      <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded px-2 py-1 text-xs whitespace-nowrap">
                        {sensor.id}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Satellite View */}
            {mapLayer === 'satellite' && (
              <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-green-200 to-blue-100">
                <div className="absolute inset-0 opacity-30">
                  {Array.from({ length: 50 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute rounded-full bg-green-600"
                      style={{
                        width: `${Math.random() * 40 + 10}px`,
                        height: `${Math.random() * 40 + 10}px`,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
              <p className="text-xs font-medium text-gray-900 mb-2">Chỉ số NDVI</p>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: '#10b981' }} />
                  <span className="text-xs text-gray-700">0.70-1.00 Xuất sắc</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: '#84cc16' }} />
                  <span className="text-xs text-gray-700">0.60-0.69 Tốt</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: '#f59e0b' }} />
                  <span className="text-xs text-gray-700">0.50-0.59 Trung bình</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: '#ef4444' }} />
                  <span className="text-xs text-gray-700">&lt;0.50 Kém</span>
                </div>
              </div>
            </div>

            {/* Coordinates */}
            <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-2 rounded text-xs">
              21.0275°N, 105.8542°E
            </div>
          </div>
        </Card>

        {/* Zone Details */}
        <Card className="p-6">
          <h3 className="font-medium text-gray-900 mb-4">Chi tiết vùng canh tác</h3>
          
          {zone ? (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Tên vùng</p>
                <p className="font-semibold text-gray-900">{zone.name}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Loại cây trồng</p>
                <p className="font-semibold text-gray-900">{zone.cropType}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Diện tích</p>
                <p className="font-semibold text-gray-900">{zone.area} hecta</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Chỉ số NDVI</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="h-3 rounded-full transition-all"
                        style={{
                          width: `${zone.ndvi * 100}%`,
                          backgroundColor: getNDVIColor(zone.ndvi),
                        }}
                      />
                    </div>
                  </div>
                  <span className="font-semibold text-gray-900">{zone.ndvi.toFixed(2)}</span>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Tình trạng sức khỏe</p>
                <Badge
                  variant={
                    zone.health === 'excellent' || zone.health === 'good' ? 'default' :
                    zone.health === 'fair' ? 'secondary' :
                    'destructive'
                  }
                  className="text-sm"
                >
                  {getHealthLabel(zone.health)}
                </Badge>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-900 mb-2">Khuyến nghị</p>
                {zone.health === 'excellent' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
                    Cây trồng đang phát triển rất tốt. Tiếp tục duy trì chế độ chăm sóc hiện tại.
                  </div>
                )}
                {zone.health === 'good' && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
                    Cây trồng trong tình trạng tốt. Theo dõi thường xuyên để duy trì.
                  </div>
                )}
                {zone.health === 'fair' && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
                    Cần tăng cường chăm sóc. Kiểm tra độ ẩm, dinh dưỡng và ánh sáng.
                  </div>
                )}
                {zone.health === 'poor' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-800">
                    Cây trồng đang gặp vấn đề. Cần can thiệp ngay: kiểm tra sâu bệnh, nước tưới, và dinh dưỡng.
                  </div>
                )}
              </div>

              <Button className="w-full mt-4" onClick={() => setSelectedZone(null)}>
                Đóng
              </Button>
            </div>
          ) : (
            <div className="text-center py-12">
              <Map className="mx-auto text-gray-400 mb-3" size={48} />
              <p className="text-sm text-gray-500">
                Chọn một vùng trên bản đồ để xem chi tiết
              </p>
            </div>
          )}
        </Card>
      </div>

      {/* Analysis */}
      <Tabs defaultValue="ndvi" className="w-full">
        <TabsList>
          <TabsTrigger value="ndvi">Phân tích NDVI</TabsTrigger>
          <TabsTrigger value="comparison">So sánh vùng</TabsTrigger>
          <TabsTrigger value="timeline">Theo dõi thời gian</TabsTrigger>
        </TabsList>

        <TabsContent value="ndvi" className="space-y-4">
          <Card className="p-6">
            <h3 className="font-medium text-gray-900 mb-4">Chỉ số NDVI theo vùng canh tác</h3>
            <div className="space-y-4">
              {ndviChartData.map((entry) => (
                <div key={entry.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">{entry.name}</span>
                    <span className="text-sm font-medium text-gray-900">{entry.ndvi.toFixed(2)}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-8 overflow-hidden">
                    <div
                      className="h-8 rounded-full transition-all flex items-center justify-end pr-3"
                      style={{
                        width: `${entry.ndvi * 100}%`,
                        backgroundColor: getNDVIColor(entry.ndvi),
                      }}
                    >
                      <span className="text-xs text-white font-medium">{entry.ndvi.toFixed(2)}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Diện tích: {entry.area} ha</p>
                </div>
              ))}
              <div className="flex items-center gap-3 mt-2 pt-2 border-t border-gray-100 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#10b981' }} />
                  <span className="text-xs text-gray-500">≥0.70 Xuất sắc</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#84cc16' }} />
                  <span className="text-xs text-gray-500">≥0.60 Tốt</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#f59e0b' }} />
                  <span className="text-xs text-gray-500">≥0.50 TB</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#ef4444' }} />
                  <span className="text-xs text-gray-500">&lt;0.50 Kém</span>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-6">
              <h3 className="font-medium text-gray-900 mb-4">Thông tin NDVI</h3>
              <div className="space-y-3 text-sm">
                <p className="text-gray-600">
                  <strong>NDVI (Normalized Difference Vegetation Index)</strong> là chỉ số đo lường sức khỏe thực vật dựa trên lượng ánh sáng hồng ngoại gần mà cây trồng phản chiếu.
                </p>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="font-medium text-gray-900 mb-2">Giải thích chỉ số:</p>
                  <ul className="space-y-1 text-gray-600">
                    <li>• 0.70-1.00: Thực vật rất khỏe mạnh</li>
                    <li>• 0.60-0.69: Thực vật khỏe mạnh</li>
                    <li>• 0.50-0.59: Thực vật trung bình</li>
                    <li>• &lt;0.50: Thực vật yếu hoặc bị stress</li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-medium text-gray-900 mb-4">Nguồn dữ liệu</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Satellite className="text-blue-600" size={18} />
                    <span className="text-sm font-medium text-gray-900">Vệ tinh Sentinel-2</span>
                  </div>
                  <Badge variant="default">Hoạt động</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Satellite className="text-green-600" size={18} />
                    <span className="text-sm font-medium text-gray-900">Drone khảo sát</span>
                  </div>
                  <Badge variant="default">Hoạt động</Badge>
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  Dữ liệu được cập nhật mỗi 3 ngày với độ phân giải 10m/pixel
                </p>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-4">
          <Card className="p-6">
            <h3 className="font-medium text-gray-900 mb-4">So sánh các vùng canh tác</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Vùng</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Cây trồng</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Diện tích</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">NDVI</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Tình trạng</th>
                  </tr>
                </thead>
                <tbody>
                  {fieldZones.map((zone) => (
                    <tr key={zone.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{zone.name}</td>
                      <td className="py-3 px-4 text-gray-600">{zone.cropType}</td>
                      <td className="py-3 px-4 text-gray-600">{zone.area} ha</td>
                      <td className="py-3 px-4">
                        <span
                          className="inline-block px-2 py-1 rounded text-white text-xs font-medium"
                          style={{ backgroundColor: getNDVIColor(zone.ndvi) }}
                        >
                          {zone.ndvi.toFixed(2)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Badge
                          variant={
                            zone.health === 'excellent' || zone.health === 'good' ? 'default' :
                            zone.health === 'fair' ? 'secondary' :
                            'destructive'
                          }
                        >
                          {getHealthLabel(zone.health)}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <Card className="p-6">
            <h3 className="font-medium text-gray-900 mb-4">Biến động NDVI theo thời gian</h3>
            <p className="text-sm text-gray-500 mb-4">
              Dữ liệu lịch sử 30 ngày qua (mô phỏng)
            </p>
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <p className="text-gray-600">Biểu đồ thời gian sẽ hiển thị ở đây</p>
              <p className="text-sm text-gray-500 mt-2">
                Theo dõi xu hướng thay đổi NDVI để dự đoán sức khỏe cây trồng
              </p>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}