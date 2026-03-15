/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { DollarSign, TrendingUp, TrendingDown, Calendar } from "lucide-react";

const monthlyData = [
  { id: "fin-1", month: "T1", revenue: 45000000, expense: 32000000, profit: 13000000 },
  { id: "fin-2", month: "T2", revenue: 52000000, expense: 35000000, profit: 17000000 },
  { id: "fin-3", month: "T3", revenue: 48000000, expense: 33000000, profit: 15000000 },
  { id: "fin-4", month: "T4", revenue: 61000000, expense: 38000000, profit: 23000000 },
  { id: "fin-5", month: "T5", revenue: 55000000, expense: 36000000, profit: 19000000 },
  { id: "fin-6", month: "T6", revenue: 67000000, expense: 42000000, profit: 25000000 },
];

const expenseBreakdown = [
  { id: "exp-1", name: "Nhân công", value: 45 },
  { id: "exp-2", name: "Vật tư", value: 30 },
  { id: "exp-3", name: "Điện nước", value: 12 },
  { id: "exp-4", name: "Khác", value: 13 },
];

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444"];

interface Transaction {
  id: string;
  date: string;
  type: "revenue" | "expense";
  category: string;
  amount: number;
  description: string;
  relatedTo: string;
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    date: "2026-03-14",
    type: "revenue",
    category: "Bán sản phẩm",
    amount: 12500000,
    description: "Thu hoạch cà chua",
    relatedTo: "Lô A1 - 850kg",
  },
  {
    id: "2",
    date: "2026-03-13",
    type: "expense",
    category: "Vật tư",
    amount: 2500000,
    description: "Mua giống cà chua F1",
    relatedTo: "5000 hạt",
  },
  {
    id: "3",
    date: "2026-03-13",
    type: "expense",
    category: "Nhân công",
    amount: 1500000,
    description: "Tiền công xuống giống",
    relatedTo: "3 công nhân x 2 ngày",
  },
  {
    id: "4",
    date: "2026-03-12",
    type: "revenue",
    category: "Bán sản phẩm",
    amount: 8200000,
    description: "Thu hoạch dưa leo",
    relatedTo: "Lô B3 - 650kg",
  },
  {
    id: "5",
    date: "2026-03-11",
    type: "expense",
    category: "Vật tư",
    amount: 1800000,
    description: "Mua phân NPK",
    relatedTo: "150kg",
  },
];

export default function Finance() {
  const [selectedPeriod, setSelectedPeriod] = useState("6months");

  const totalRevenue = monthlyData.reduce((sum, item) => sum + item.revenue, 0);
  const totalExpense = monthlyData.reduce((sum, item) => sum + item.expense, 0);
  const totalProfit = totalRevenue - totalExpense;
  const profitMargin = ((totalProfit / totalRevenue) * 100).toFixed(1);

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Quản lý tài chính</h1>
            <p className="text-gray-600">Theo dõi chi phí, doanh thu và lợi nhuận</p>
          </div>
          <select 
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <option value="6months">6 tháng gần đây</option>
            <option value="3months">3 tháng gần đây</option>
            <option value="1year">12 tháng gần đây</option>
          </select>
        </div>

        {/* Financial Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-green-50 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 mb-1">Tổng doanh thu</h3>
            <p className="text-2xl font-bold text-gray-900 mb-1">
              {new Intl.NumberFormat("vi-VN", {
                style: "currency",
                currency: "VND",
              }).format(totalRevenue)}
            </p>
            <p className="text-sm text-green-600">+12.5% so với kỳ trước</p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-red-50 rounded-lg">
                <TrendingDown className="h-6 w-6 text-red-600" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 mb-1">Tổng chi phí</h3>
            <p className="text-2xl font-bold text-gray-900 mb-1">
              {new Intl.NumberFormat("vi-VN", {
                style: "currency",
                currency: "VND",
              }).format(totalExpense)}
            </p>
            <p className="text-sm text-red-600">+8.3% so với kỳ trước</p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-50 rounded-lg">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 mb-1">Lợi nhuận</h3>
            <p className="text-2xl font-bold text-gray-900 mb-1">
              {new Intl.NumberFormat("vi-VN", {
                style: "currency",
                currency: "VND",
              }).format(totalProfit)}
            </p>
            <p className="text-sm text-blue-600">+18.2% so với kỳ trước</p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-purple-50 rounded-lg">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 mb-1">Tỷ suất lợi nhuận</h3>
            <p className="text-2xl font-bold text-gray-900 mb-1">{profitMargin}%</p>
            <p className="text-sm text-purple-600">Khá tốt</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue/Expense Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Doanh thu - Chi phí - Lợi nhuận</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData} id="finance-chart">
              <CartesianGrid strokeDasharray="3 3" key="grid" />
              <XAxis dataKey="month" key="xaxis" />
              <YAxis key="yaxis" />
              <Tooltip 
                key="tooltip"
                formatter={(value: number) => new Intl.NumberFormat("vi-VN", {
                  style: "currency",
                  currency: "VND"
                }).format(value)}
              />
              <Legend key="legend" />
              <Bar dataKey="revenue" fill="#10b981" name="Doanh thu" key="revenue-bar" />
              <Bar dataKey="expense" fill="#ef4444" name="Chi phí" key="expense-bar" />
              <Bar dataKey="profit" fill="#3b82f6" name="Lợi nhuận" key="profit-bar" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Expense Breakdown Pie Chart */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Cơ cấu chi phí</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart id="expense-pie-chart">
              <Pie
                data={expenseBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {expenseBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} key="tooltip" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Giao dịch gần đây</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loại</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Danh mục</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mô tả</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Liên quan</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Số tiền</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(transaction.date).toLocaleDateString("vi-VN")}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                      transaction.type === "revenue" 
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}>
                      {transaction.type === "revenue" ? "Thu" : "Chi"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {transaction.category}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {transaction.description}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {transaction.relatedTo}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <span className={`font-semibold ${
                      transaction.type === "revenue" ? "text-green-600" : "text-red-600"
                    }`}>
                      {transaction.type === "revenue" ? "+" : "-"}
                      {new Intl.NumberFormat("vi-VN", {
                        style: "currency",
                        currency: "VND",
                      }).format(transaction.amount)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}