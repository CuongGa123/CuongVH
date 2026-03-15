/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Switch } from "../components/ui/switch";
import { Slider } from "../components/ui/slider";
import { Badge } from "../components/ui/badge";
import { 
  Droplets, 
  Play, 
  Pause, 
  Settings, 
  Clock,
  AlertCircle,
  CheckCircle2,
  Leaf
} from "lucide-react";
import { irrigationZones, automationThresholds } from "../data/mockSensorData";
import { toast } from "sonner";

export function AutomationControl() {
  const [zones, setZones] = useState(irrigationZones);
  const [thresholds, setThresholds] = useState(automationThresholds);

  const toggleZone = (zoneId: string) => {
    setZones(zones.map(zone => {
      if (zone.id === zoneId) {
        const newStatus = zone.status === 'active' ? 'inactive' : 'active';
        toast.success(
          newStatus === 'active' 
            ? `Đã kích hoạt ${zone.name}` 
            : `Đã tạm dừng ${zone.name}`
        );
        return { 
          ...zone, 
          status: newStatus,
          waterFlow: newStatus === 'active' ? 400 + Math.random() * 200 : 0
        };
      }
      return zone;
    }));
  };

  const toggleAutoMode = (zoneId: string) => {
    setZones(zones.map(zone => {
      if (zone.id === zoneId) {
        const newAutoMode = !zone.autoMode;
        toast.info(
          newAutoMode 
            ? `Đã bật chế độ tự động cho ${zone.name}` 
            : `Đã tắt chế độ tự động cho ${zone.name}`
        );
        return { ...zone, autoMode: newAutoMode };
      }
      return zone;
    }));
  };

  const updateMoistureThreshold = (values: number[]) => {
    setThresholds({
      ...thresholds,
      moisture: {
        min: values[0],
        max: values[1],
      },
    });
  };

  const updatePhThreshold = (values: number[]) => {
    setThresholds({
      ...thresholds,
      ph: {
        min: values[0],
        max: values[1],
      },
    });
  };

  const applyThresholds = () => {
    toast.success('Đã cập nhật ngưỡng tự động hóa');
  };

  const activeZones = zones.filter(z => z.status === 'active').length;
  const autoZones = zones.filter(z => z.autoMode).length;
  const totalWaterFlow = zones.reduce((sum, zone) => sum + zone.waterFlow, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-1">Điều khiển tự động</h2>
        <p className="text-sm text-gray-500">
          Quản lý hệ thống tưới tiêu và bón phân tự động
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Khu vực hoạt động</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">{activeZones}/{zones.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Play className="text-green-600" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Chế độ tự động</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">{autoZones}/{zones.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Settings className="text-blue-600" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Lưu lượng nước</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">{totalWaterFlow.toFixed(0)}</p>
            </div>
            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
              <Droplets className="text-cyan-600" size={24} />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-1">L/phút</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Trạng thái hệ thống</p>
              <p className="text-sm font-semibold text-green-600 mt-1">Hoạt động bình thường</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="text-green-600" size={24} />
            </div>
          </div>
        </Card>
      </div>

      {/* Irrigation Zones */}
      <Card className="p-6">
        <h3 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
          <Droplets className="text-blue-600" />
          Quản lý khu vực tưới tiêu
        </h3>
        
        <div className="space-y-4">
          {zones.map((zone) => (
            <div key={zone.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    zone.status === 'active' ? 'bg-green-500' :
                    zone.status === 'scheduled' ? 'bg-amber-500' :
                    'bg-gray-300'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900">{zone.name}</p>
                    <p className="text-sm text-gray-500">
                      Diện tích: {zone.area} ha | Lưu lượng: {zone.waterFlow} L/phút
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={
                    zone.status === 'active' ? 'default' :
                    zone.status === 'scheduled' ? 'secondary' :
                    'outline'
                  }>
                    {zone.status === 'active' ? 'Đang tưới' :
                     zone.status === 'scheduled' ? 'Đã lên lịch' :
                     'Tắt'}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={zone.status === 'active'}
                      onCheckedChange={() => toggleZone(zone.id)}
                    />
                    <span className="text-sm text-gray-700">
                      {zone.status === 'active' ? 'Đang hoạt động' : 'Tắt'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pl-4 border-l border-gray-300">
                    <Switch
                      checked={zone.autoMode}
                      onCheckedChange={() => toggleAutoMode(zone.id)}
                    />
                    <span className="text-sm text-gray-700">Tự động</span>
                  </div>
                </div>

                {zone.nextScheduled && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock size={16} />
                    <span>Lịch tiếp theo: {new Date(zone.nextScheduled).toLocaleTimeString('vi-VN')}</span>
                  </div>
                )}
              </div>

              {zone.autoMode && (
                <div className="mt-3 bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">
                  <p className="text-blue-900">
                    <AlertCircle className="inline mr-1" size={14} />
                    Hệ thống sẽ tự động kích hoạt tưới khi độ ẩm đất &lt; {thresholds.moisture.min}%
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Automation Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
            <Settings className="text-gray-600" />
            Ngưỡng tưới tiêu tự động
          </h3>
          
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-gray-700">Độ ẩm đất (%)</label>
                <span className="text-sm text-gray-600">
                  {thresholds.moisture.min}% - {thresholds.moisture.max}%
                </span>
              </div>
              <Slider
                min={0}
                max={100}
                step={5}
                value={[thresholds.moisture.min, thresholds.moisture.max]}
                onValueChange={updateMoistureThreshold}
              />
              <p className="text-xs text-gray-500 mt-2">
                Hệ thống sẽ tưới khi độ ẩm &lt; {thresholds.moisture.min}% và dừng khi đạt {thresholds.moisture.max}%
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-gray-700">Độ pH</label>
                <span className="text-sm text-gray-600">
                  {thresholds.ph.min.toFixed(1)} - {thresholds.ph.max.toFixed(1)}
                </span>
              </div>
              <Slider
                min={4}
                max={9}
                step={0.1}
                value={[thresholds.ph.min, thresholds.ph.max]}
                onValueChange={updatePhThreshold}
              />
              <p className="text-xs text-gray-500 mt-2">
                Cảnh báo khi pH ngoài khoảng tối ưu
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-gray-700">Nitơ (N) mg/kg</label>
                <span className="text-sm text-gray-600">
                  {thresholds.nitrogen.min} - {thresholds.nitrogen.max}
                </span>
              </div>
              <Slider
                min={0}
                max={100}
                step={5}
                value={[thresholds.nitrogen.min, thresholds.nitrogen.max]}
                onValueChange={(values) => setThresholds({
                  ...thresholds,
                  nitrogen: { min: values[0], max: values[1] }
                })}
              />
              <p className="text-xs text-gray-500 mt-2">
                Cảnh báo bón phân đạm khi hàm lượng &lt; {thresholds.nitrogen.min} mg/kg
              </p>
            </div>

            <Button onClick={applyThresholds} className="w-full">
              Áp dụng cài đặt
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
            <Leaf className="text-green-600" />
            Lịch trình bón phân tự động
          </h3>

          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">Phân đạm (N)</span>
                <Badge variant="secondary">Tự động</Badge>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Bón khi hàm lượng nitơ &lt; {thresholds.nitrogen.min} mg/kg
              </p>
              <div className="flex items-center gap-2">
                <Switch defaultChecked />
                <span className="text-sm text-gray-700">Kích hoạt</span>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">Phân lân (P)</span>
                <Badge variant="outline">Thủ công</Badge>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Bón theo lịch định kỳ hoặc khi có cảnh báo
              </p>
              <div className="flex items-center gap-2">
                <Switch />
                <span className="text-sm text-gray-700">Kích hoạt</span>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">Phân kali (K)</span>
                <Badge variant="outline">Thủ công</Badge>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Bón theo lịch định kỳ hoặc khi có cảnh báo
              </p>
              <div className="flex items-center gap-2">
                <Switch />
                <span className="text-sm text-gray-700">Kích hoạt</span>
              </div>
            </div>
          </div>

          <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-sm font-medium text-amber-900">
              <AlertCircle className="inline mr-1" size={14} />
              Lưu ý
            </p>
            <p className="text-xs text-amber-700 mt-1">
              Hệ thống tự động sẽ gửi cảnh báo trước khi thực hiện bón phân. Vui lòng kiểm tra và xác nhận.
            </p>
          </div>
        </Card>
      </div>

      {/* Activity Log */}
      <Card className="p-6">
        <h3 className="font-medium text-gray-900 mb-4">Nhật ký hoạt động gần đây</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 pb-3 border-b border-gray-200">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
            <div className="flex-1">
              <p className="text-sm text-gray-900">Khu Tưới A đã được kích hoạt tự động</p>
              <p className="text-xs text-gray-500">5 phút trước • Độ ẩm: 38%</p>
            </div>
          </div>
          <div className="flex items-start gap-3 pb-3 border-b border-gray-200">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
            <div className="flex-1">
              <p className="text-sm text-gray-900">Ngưỡng độ ẩm được cập nhật</p>
              <p className="text-xs text-gray-500">1 giờ trước • 40-70%</p>
            </div>
          </div>
          <div className="flex items-start gap-3 pb-3 border-b border-gray-200">
            <div className="w-2 h-2 bg-amber-500 rounded-full mt-2" />
            <div className="flex-1">
              <p className="text-sm text-gray-900">Cảnh báo: Độ ẩm khu B dưới ngưỡng</p>
              <p className="text-xs text-gray-500">2 giờ trước • Độ ẩm: 35%</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-gray-400 rounded-full mt-2" />
            <div className="flex-1">
              <p className="text-sm text-gray-900">Khu Tưới D hoàn thành lịch tưới</p>
              <p className="text-xs text-gray-500">3 giờ trước • Thời gian: 45 phút</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
