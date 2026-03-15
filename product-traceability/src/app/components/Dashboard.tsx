/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { stats, activityLogs, roleLabels, roleIcons } from '../data/mockData';
import { Link } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  Package,
  TrendingUp,
  Truck,
  CheckCircle2,
  Building2,
  Clock,
  Leaf,
  AlertTriangle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const monthlyData = [
  { name: 'T1', products: 850, delivered: 820 },
  { name: 'T2', products: 920, delivered: 890 },
  { name: 'T3', products: 1100, delivered: 1050 },
  { name: 'T4', products: 980, delivered: 945 },
  { name: 'T5', products: 1050, delivered: 1020 },
  { name: 'T6', products: 1200, delivered: 1180 },
  { name: 'T7', products: 1150, delivered: 1100 },
  { name: 'T8', products: 1250, delivered: 1210 },
  { name: 'T9', products: 1180, delivered: 1140 },
  { name: 'T10', products: 1300, delivered: 1270 },
  { name: 'T11', products: 1220, delivered: 1190 },
  { name: 'T12', products: 1280, delivered: 1250 },
];

const categoryData = [
  { name: 'Rau củ quả', value: 520, color: '#10b981' },
  { name: 'Trái cây', value: 380, color: '#f59e0b' },
  { name: 'Ngũ cốc', value: 245, color: '#3b82f6' },
  { name: 'Khác', value: 100, color: '#8b5cf6' },
];

const recentActivity = activityLogs.slice(0, 5);

export function Dashboard() {
  const { currentUser } = useAuth();
  const { products } = useData();
  const role = currentUser?.role || 'admin';

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Chào buổi sáng';
    if (hour < 18) return 'Chào buổi chiều';
    return 'Chào buổi tối';
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
          {greeting()}, {currentUser?.name} {roleIcons[role]}
        </h1>
        <p className="text-gray-500 mt-1">
          {role === 'admin' && 'Tổng quan hệ thống truy xuất nguồn gốc nông sản'}
          {role === 'farm' && 'Theo dõi trang trại và lô hàng của bạn'}
          {role === 'processor' && 'Quản lý quy trình chế biến và đóng gói'}
          {role === 'distributor' && 'Theo dõi vận chuyển và logistics'}
          {role === 'retailer' && 'Quản lý hàng nhận và truy xuất nguồn gốc'}
          {role === 'inspector' && 'Giám sát chất lượng và chuỗi cung ứng'}
        </p>
      </div>

      {/* Role-specific Quick Actions */}
      {role === 'farm' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border-green-200 bg-green-50 cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-green-900">Tạo lô thu hoạch mới</p>
                <p className="text-sm text-green-700">Ghi nhận sản phẩm từ trang trại</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-blue-50 cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-blue-900">Lô hàng đang xử lý</p>
                <p className="text-sm text-blue-700">
                  {products.filter((p) => p.status === 'processing').length} lô
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-orange-200 bg-orange-50 cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-orange-900">Cảnh báo</p>
                <p className="text-sm text-orange-700">1 cảnh báo nhiệt độ kho</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {role === 'processor' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-blue-900">Đang chế biến</p>
                <p className="text-2xl font-bold text-blue-800">
                  {products.filter((p) => p.status === 'processing').length}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-green-900">Hoàn thành hôm nay</p>
                <p className="text-2xl font-bold text-green-800">3</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-orange-900">Chờ tiếp nhận</p>
                <p className="text-2xl font-bold text-orange-800">2</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {role === 'distributor' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-orange-900">Đang vận chuyển</p>
                <p className="text-2xl font-bold text-orange-800">{stats.inTransit}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-green-900">Giao thành công</p>
                <p className="text-2xl font-bold text-green-800">{stats.delivered}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-blue-900">TB thời gian giao</p>
                <p className="text-2xl font-bold text-blue-800">2.3 ngày</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Admin / Inspector Stats */}
      {(role === 'admin' || role === 'inspector') && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Tổng sản phẩm</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalProducts}</p>
                </div>
                <div className="w-11 h-11 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-green-600 font-medium">12.5%</span>
                <span className="text-gray-500">vs tháng trước</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Nhà cung cấp</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stats.activeSuppliers}</p>
                </div>
                <div className="w-11 h-11 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-green-600 font-medium">8.2%</span>
                <span className="text-gray-500">đang hoạt động</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Đang vận chuyển</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stats.inTransit}</p>
                </div>
                <div className="w-11 h-11 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Truck className="w-5 h-5 text-orange-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm">
                <span className="text-gray-500">TB 2-3 ngày</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Đã giao hàng</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stats.delivered}</p>
                </div>
                <div className="w-11 h-11 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm">
                <span className="text-green-600 font-medium">97.8%</span>
                <span className="text-gray-500">đúng hạn</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Tỷ lệ truy xuất</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {stats.traceabilityRate}%
                  </p>
                </div>
                <div className="w-11 h-11 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm">
                <span className="text-emerald-600 font-medium">Xuất sắc</span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Retailer stats */}
      {role === 'retailer' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-green-900">Đã nhận hàng</p>
                <p className="text-2xl font-bold text-green-800">
                  {products.filter((p) => p.status === 'delivered').length}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-blue-900">Đang chờ nhận</p>
                <p className="text-2xl font-bold text-blue-800">
                  {products.filter((p) => p.status === 'in-transit').length}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-purple-200 bg-purple-50">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-purple-900">Tổng SKU</p>
                <p className="text-2xl font-bold text-purple-800">{products.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Charts - Show for admin/inspector */}
      {(role === 'admin' || role === 'inspector') && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Số lượng sản phẩm theo tháng</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={monthlyData} id="dash-monthly-area">
                  <XAxis key="xaxis" dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} />
                  <YAxis key="yaxis" stroke="#6b7280" fontSize={12} tickLine={false} />
                  <Tooltip key="tooltip" />
                  <Area
                    key="area-products"
                    type="monotone"
                    dataKey="products"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.15}
                    name="Sản phẩm"
                    id="dash-area-products"
                  />
                  <Area
                    key="area-delivered"
                    type="monotone"
                    dataKey="delivered"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.15}
                    name="Đã giao"
                    id="dash-area-delivered"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Phân loại sản phẩm</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart id="dash-category-pie">
                  <Pie
                    key="pie-category"
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                    id="dash-pie-category"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`pie-${entry.name}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip key="tooltip" />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-3 space-y-2">
                {categoryData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-gray-700">{item.name}</span>
                    </div>
                    <span className="font-medium text-gray-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Hoạt động gần đây</CardTitle>
            {(role === 'admin' || role === 'inspector') && (
              <Link to="/activity" className="text-sm text-green-600 hover:underline">
                Xem tất cả
              </Link>
            )}
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((log) => (
                <div key={log.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 text-sm">
                    {roleIcons[log.userRole]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{log.userName}</span>{' '}
                      <span className="text-gray-500">{log.action}</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5 truncate">{log.target}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{log.timestamp}</p>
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