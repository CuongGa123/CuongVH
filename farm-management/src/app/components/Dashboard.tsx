/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { TrendingUp, TrendingDown, Sprout, Package, DollarSign, AlertTriangle } from "lucide-react";

const revenueData = [
  { month: "T1", revenue: 45000000, expense: 32000000 },
  { month: "T2", revenue: 52000000, expense: 35000000 },
  { month: "T3", revenue: 48000000, expense: 33000000 },
  { month: "T4", revenue: 61000000, expense: 38000000 },
  { month: "T5", revenue: 55000000, expense: 36000000 },
  { month: "T6", revenue: 67000000, expense: 42000000 },
];

const cropYieldData = [
  { name: "Tuần 1", yield: 2400 },
  { name: "Tuần 2", yield: 2800 },
  { name: "Tuần 3", yield: 3200 },
  { name: "Tuần 4", yield: 3500 },
];

function formatVND(value: number): string {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value);
}

function SimpleBarChart({ data }: { data: typeof revenueData }) {
  const maxVal = Math.max(...data.flatMap((d) => [d.revenue, d.expense]));
  const chartHeight = 260;
  const barAreaHeight = 220;
  const barGroupWidth = 100 / data.length;

  return (
    <div className="w-full">
      <svg viewBox={`0 0 600 ${chartHeight}`} className="w-full h-[300px]" preserveAspectRatio="xMidYMid meet">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
          const y = barAreaHeight - frac * barAreaHeight + 10;
          return (
            <g key={`grid-${frac}`}>
              <line x1="60" y1={y} x2="580" y2={y} stroke="#e5e7eb" strokeWidth="1" strokeDasharray="4 4" />
              <text x="55" y={y + 4} textAnchor="end" fill="#9ca3af" fontSize="10">
                {(maxVal * frac / 1000000).toFixed(0)}M
              </text>
            </g>
          );
        })}

        {/* Bars */}
        {data.map((d, i) => {
          const groupX = 60 + (i * 520) / data.length;
          const groupW = 520 / data.length;
          const barW = groupW * 0.3;
          const revH = (d.revenue / maxVal) * barAreaHeight;
          const expH = (d.expense / maxVal) * barAreaHeight;
          const baseY = barAreaHeight + 10;

          return (
            <g key={`bar-group-${d.month}`}>
              <rect x={groupX + groupW * 0.15} y={baseY - revH} width={barW} height={revH} fill="#10b981" rx="2">
                <title>{`Doanh thu ${d.month}: ${formatVND(d.revenue)}`}</title>
              </rect>
              <rect x={groupX + groupW * 0.5} y={baseY - expH} width={barW} height={expH} fill="#ef4444" rx="2">
                <title>{`Chi phí ${d.month}: ${formatVND(d.expense)}`}</title>
              </rect>
              <text x={groupX + groupW / 2} y={baseY + 18} textAnchor="middle" fill="#6b7280" fontSize="11">
                {d.month}
              </text>
            </g>
          );
        })}

        {/* Baseline */}
        <line x1="60" y1={barAreaHeight + 10} x2="580" y2={barAreaHeight + 10} stroke="#d1d5db" strokeWidth="1" />
      </svg>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-[#10b981]"></div>
          <span className="text-sm text-gray-600">Doanh thu</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-[#ef4444]"></div>
          <span className="text-sm text-gray-600">Chi phí</span>
        </div>
      </div>
    </div>
  );
}

function SimpleLineChart({ data }: { data: typeof cropYieldData }) {
  const maxVal = Math.max(...data.map((d) => d.yield)) * 1.1;
  const minVal = Math.min(...data.map((d) => d.yield)) * 0.9;
  const range = maxVal - minVal;
  const chartHeight = 260;
  const plotH = 220;
  const plotLeft = 60;
  const plotRight = 580;
  const plotWidth = plotRight - plotLeft;
  const baseY = plotH + 10;

  const points = data.map((d, i) => ({
    x: plotLeft + (i / (data.length - 1)) * plotWidth,
    y: baseY - ((d.yield - minVal) / range) * plotH,
    ...d,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <div className="w-full">
      <svg viewBox={`0 0 600 ${chartHeight}`} className="w-full h-[300px]" preserveAspectRatio="xMidYMid meet">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
          const y = baseY - frac * plotH;
          const val = minVal + frac * range;
          return (
            <g key={`grid-line-${frac}`}>
              <line x1={plotLeft} y1={y} x2={plotRight} y2={y} stroke="#e5e7eb" strokeWidth="1" strokeDasharray="4 4" />
              <text x={plotLeft - 5} y={y + 4} textAnchor="end" fill="#9ca3af" fontSize="10">
                {val.toFixed(0)}
              </text>
            </g>
          );
        })}

        {/* Line */}
        <path d={linePath} fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinejoin="round" />

        {/* Dots and labels */}
        {points.map((p) => (
          <g key={`point-${p.name}`}>
            <circle cx={p.x} cy={p.y} r="4" fill="#3b82f6" stroke="white" strokeWidth="2">
              <title>{`${p.name}: ${p.yield} kg`}</title>
            </circle>
            <text x={p.x} y={baseY + 18} textAnchor="middle" fill="#6b7280" fontSize="11">
              {p.name}
            </text>
          </g>
        ))}

        {/* Baseline */}
        <line x1={plotLeft} y1={baseY} x2={plotRight} y2={baseY} stroke="#d1d5db" strokeWidth="1" />
      </svg>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#3b82f6]"></div>
          <span className="text-sm text-gray-600">Năng suất (kg)</span>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const stats = [
    {
      title: "Tổng doanh thu",
      value: "328.000.000 ₫",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "green",
    },
    {
      title: "Diện tích canh tác",
      value: "15.5 ha",
      change: "+2.3 ha",
      trend: "up",
      icon: Sprout,
      color: "blue",
    },
    {
      title: "Tồn kho vật tư",
      value: "234 mặt hàng",
      change: "-12 mặt hàng",
      trend: "down",
      icon: Package,
      color: "purple",
    },
    {
      title: "Cảnh báo",
      value: "3 vấn đề",
      change: "Cần xử lý",
      trend: "warning",
      icon: AlertTriangle,
      color: "orange",
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Tổng quan trang trại</h1>
        <p className="text-gray-600">Cập nhật lúc: {new Date().toLocaleString("vi-VN")}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const isUp = stat.trend === "up";
          const isWarning = stat.trend === "warning";
          
          return (
            <div key={stat.title} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${stat.color}-50`}>
                  <Icon className={`h-6 w-6 text-${stat.color}-600`} />
                </div>
                {!isWarning && (
                  isUp ? (
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  ) : (
                    <TrendingDown className="h-5 w-5 text-red-600" />
                  )
                )}
              </div>
              <h3 className="text-gray-600 text-sm mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className={`text-sm ${
                isWarning ? "text-orange-600" : isUp ? "text-green-600" : "text-red-600"
              }`}>
                {stat.change}
              </p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Doanh thu & Chi phí (6 tháng)</h2>
          <SimpleBarChart data={revenueData} />
        </div>

        {/* Yield Chart */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Năng suất (kg/tuần)</h2>
          <SimpleLineChart data={cropYieldData} />
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Hoạt động gần đây</h2>
        <div className="space-y-4">
          {[
            { action: "Xuống giống cà chua", area: "Lô A1 - 1.2 ha", time: "2 giờ trước", status: "success" },
            { action: "Bón phân NPK", area: "Lô B3 - 0.8 ha", time: "5 giờ trước", status: "success" },
            { action: "Phun thuốc trừ sâu", area: "Lô C2 - 1.5 ha", time: "1 ngày trước", status: "warning" },
            { action: "Thu hoạch dưa leo", area: "Lô A2 - 850 kg", time: "2 ngày trước", status: "success" },
          ].map((activity) => (
            <div key={activity.action} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${
                  activity.status === "success" ? "bg-green-500" : "bg-orange-500"
                }`}></div>
                <div>
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.area}</p>
                </div>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
