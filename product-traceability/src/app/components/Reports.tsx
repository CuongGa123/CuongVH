/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { TrendingUp, Package, Truck, CheckCircle2, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useAuth } from '../context/AuthContext';

const monthlyProductData = [
  { name: 'T1', farm: 400, imported: 450 },
  { name: 'T2', farm: 480, imported: 440 },
  { name: 'T3', farm: 620, imported: 480 },
  { name: 'T4', farm: 520, imported: 460 },
  { name: 'T5', farm: 580, imported: 470 },
  { name: 'T6', farm: 700, imported: 500 },
];

const deliveryPerformance = [
  { name: 'T1', onTime: 95, delayed: 5 },
  { name: 'T2', onTime: 96, delayed: 4 },
  { name: 'T3', onTime: 97, delayed: 3 },
  { name: 'T4', onTime: 94, delayed: 6 },
  { name: 'T5', onTime: 98, delayed: 2 },
  { name: 'T6', onTime: 97, delayed: 3 },
];

const supplierPerformance = [
  { name: 'TT Đà Lạt', score: 98 },
  { name: 'NM Bình Dương', score: 95 },
  { name: 'PP TP.HCM', score: 92 },
  { name: 'TT Mộc Châu', score: 97 },
  { name: 'ST Hà Nội', score: 94 },
];

const categoryDistribution = [
  { name: 'Rau củ quả', value: 520, color: '#10b981' },
  { name: 'Trái cây', value: 380, color: '#f59e0b' },
  { name: 'Ngũ cốc', value: 245, color: '#3b82f6' },
  { name: 'Chế biến', value: 100, color: '#8b5cf6' },
];

export function Reports() {
  const { currentUser } = useAuth();

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Báo cáo và Thống kê</h1>
        <p className="text-gray-500 mt-1">
          Phân tích dữ liệu chuỗi cung ứng và hiệu suất vận hành
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-blue-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm text-gray-500">Sản phẩm tháng này</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">1,200</p>
            <p className="text-sm text-green-600 mt-2">+14% so với tháng trước</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm text-gray-500">Tỷ lệ giao đúng hạn</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">97.8%</p>
            <p className="text-sm text-green-600 mt-2">+1.2% so với tháng trước</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 text-orange-600" />
              </div>
              <Calendar className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-sm text-gray-500">TB thời gian giao</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">2.3 ngày</p>
            <p className="text-sm text-green-600 mt-2">-0.4 ngày cải thiện</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-purple-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm text-gray-500">Mức độ hài lòng</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">4.8/5.0</p>
            <p className="text-sm text-green-600 mt-2">+0.2 điểm</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Sản lượng theo tháng</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyProductData} id="rpt-monthly-bar">
                <XAxis key="xaxis" dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} />
                <YAxis key="yaxis" stroke="#6b7280" fontSize={12} tickLine={false} />
                <Tooltip key="tooltip" />
                <Legend key="legend" />
                <Bar key="bar-farm" dataKey="farm" fill="#10b981" name="Trong nước" radius={[4, 4, 0, 0]} id="rpt-bar-farm" />
                <Bar key="bar-imported" dataKey="imported" fill="#3b82f6" name="Nhập khẩu" radius={[4, 4, 0, 0]} id="rpt-bar-imported" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hiệu suất giao hàng</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={deliveryPerformance} id="rpt-delivery-line">
                <XAxis key="xaxis" dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} />
                <YAxis key="yaxis" stroke="#6b7280" fontSize={12} tickLine={false} />
                <Tooltip key="tooltip" />
                <Legend key="legend" />
                <Line
                  key="line-ontime"
                  type="monotone"
                  dataKey="onTime"
                  stroke="#10b981"
                  strokeWidth={3}
                  name="Đúng hạn (%)"
                  dot={{ r: 4 }}
                  id="rpt-line-ontime"
                />
                <Line
                  key="line-delayed"
                  type="monotone"
                  dataKey="delayed"
                  stroke="#ef4444"
                  strokeWidth={3}
                  name="Trễ hạn (%)"
                  dot={{ r: 4 }}
                  id="rpt-line-delayed"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Hiệu suất nhà cung cấp</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={supplierPerformance} layout="vertical" id="rpt-supplier-bar">
                <XAxis key="xaxis" type="number" domain={[80, 100]} stroke="#6b7280" fontSize={12} tickLine={false} />
                <YAxis key="yaxis" dataKey="name" type="category" width={110} stroke="#6b7280" fontSize={12} tickLine={false} />
                <Tooltip key="tooltip" />
                <Bar key="bar-score" dataKey="score" name="Điểm hiệu suất" radius={[0, 4, 4, 0]} id="rpt-bar-score">
                  {supplierPerformance.map((entry) => (
                    <Cell
                      key={`supplier-${entry.name}`}
                      fill={
                        entry.score >= 95
                          ? '#10b981'
                          : entry.score >= 90
                            ? '#f59e0b'
                            : '#ef4444'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Phân bố danh mục sản phẩm</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart id="rpt-category-pie">
                <Pie
                  key="pie-category"
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={85}
                  innerRadius={45}
                  dataKey="value"
                  paddingAngle={3}
                  id="rpt-pie-category"
                >
                  {categoryDistribution.map((entry) => (
                    <Cell key={`cat-${entry.name}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip key="tooltip" />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {categoryDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3.5 h-3.5 rounded"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.value} sản phẩm</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}