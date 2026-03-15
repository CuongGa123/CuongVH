/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from "react";
import { Plus, Calendar, MapPin, TrendingUp, AlertCircle } from "lucide-react";

interface SeasonPlan {
  id: string;
  crop: string;
  area: string;
  areaSize: number;
  startDate: string;
  endDate: string;
  expectedYield: number;
  expectedRevenue: number;
  status: "planned" | "in-progress" | "completed";
  activities: {
    name: string;
    date: string;
    completed: boolean;
  }[];
}

const mockPlans: SeasonPlan[] = [
  {
    id: "1",
    crop: "Cà chua",
    area: "Lô A1",
    areaSize: 1.2,
    startDate: "2026-03-10",
    endDate: "2026-06-25",
    expectedYield: 18000,
    expectedRevenue: 45000000,
    status: "in-progress",
    activities: [
      { name: "Làm đất", date: "2026-03-10", completed: true },
      { name: "Xuống giống", date: "2026-03-14", completed: true },
      { name: "Bón phân lần 1", date: "2026-03-25", completed: false },
      { name: "Phun thuốc BVTV", date: "2026-04-05", completed: false },
      { name: "Bón phân lần 2", date: "2026-04-20", completed: false },
      { name: "Thu hoạch", date: "2026-06-25", completed: false },
    ],
  },
  {
    id: "2",
    crop: "Dưa leo",
    area: "Lô B3",
    areaSize: 0.8,
    startDate: "2026-02-15",
    endDate: "2026-05-10",
    expectedYield: 12000,
    expectedRevenue: 36000000,
    status: "in-progress",
    activities: [
      { name: "Làm đất", date: "2026-02-15", completed: true },
      { name: "Xuống giống", date: "2026-02-20", completed: true },
      { name: "Bón phân lần 1", date: "2026-03-05", completed: true },
      { name: "Phun thuốc BVTV", date: "2026-03-15", completed: true },
      { name: "Bón phân lần 2", date: "2026-04-01", completed: false },
      { name: "Thu hoạch", date: "2026-05-10", completed: false },
    ],
  },
  {
    id: "3",
    crop: "Cải xanh",
    area: "Lô D1",
    areaSize: 1.0,
    startDate: "2026-03-20",
    endDate: "2026-05-15",
    expectedYield: 8000,
    expectedRevenue: 16000000,
    status: "planned",
    activities: [
      { name: "Làm đất", date: "2026-03-20", completed: false },
      { name: "Xuống giống", date: "2026-03-25", completed: false },
      { name: "Bón phân", date: "2026-04-10", completed: false },
      { name: "Thu hoạch", date: "2026-05-15", completed: false },
    ],
  },
  {
    id: "4",
    crop: "Ớt chuông",
    area: "Lô C2",
    areaSize: 1.5,
    startDate: "2026-01-10",
    endDate: "2026-04-25",
    expectedYield: 22500,
    expectedRevenue: 67500000,
    status: "in-progress",
    activities: [
      { name: "Làm đất", date: "2026-01-10", completed: true },
      { name: "Xuống giống", date: "2026-01-15", completed: true },
      { name: "Bón phân lần 1", date: "2026-02-01", completed: true },
      { name: "Phun thuốc BVTV", date: "2026-02-15", completed: true },
      { name: "Bón phân lần 2", date: "2026-03-05", completed: true },
      { name: "Thu hoạch", date: "2026-04-25", completed: false },
    ],
  },
];

export default function SeasonPlanning() {
  const [selectedPlan, setSelectedPlan] = useState<SeasonPlan | null>(null);

  const totalArea = mockPlans.reduce((sum, plan) => sum + plan.areaSize, 0);
  const totalExpectedRevenue = mockPlans.reduce((sum, plan) => sum + plan.expectedRevenue, 0);
  const inProgressPlans = mockPlans.filter(p => p.status === "in-progress").length;

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Lập kế hoạch mùa vụ</h1>
            <p className="text-gray-600">Phân tích dữ liệu lịch sử và lập kế hoạch canh tác tối ưu</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <Plus className="h-5 w-5" />
            Thêm kế hoạch
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-50 rounded-lg">
                <MapPin className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Tổng diện tích</p>
                <p className="text-2xl font-bold text-gray-900">{totalArea} ha</p>
                <p className="text-xs text-gray-500">Đang canh tác</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 rounded-lg">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Dự kiến doanh thu</p>
                <p className="text-2xl font-bold text-gray-900">
                  {new Intl.NumberFormat("vi-VN", {
                    style: "currency",
                    currency: "VND",
                    notation: "compact",
                  }).format(totalExpectedRevenue)}
                </p>
                <p className="text-xs text-gray-500">Mùa vụ hiện tại</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-50 rounded-lg">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Đang triển khai</p>
                <p className="text-2xl font-bold text-gray-900">{inProgressPlans}</p>
                <p className="text-xs text-gray-500">Kế hoạch mùa vụ</p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommendation */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">Gợi ý từ phân tích dữ liệu</h3>
              <p className="text-sm text-blue-700 mb-2">
                Dựa trên lịch sử 2 năm qua, cà chua cho năng suất cao nhất vào tháng 3-6 
                với trung bình 15 tấn/ha. Khuyến nghị tăng diện tích Lô A1 thêm 0.5 ha.
              </p>
              <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                Xem chi tiết phân tích →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Season Plans */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockPlans.map((plan) => {
          const progress = (plan.activities.filter(a => a.completed).length / plan.activities.length) * 100;
          
          return (
            <div 
              key={plan.id} 
              className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedPlan(selectedPlan?.id === plan.id ? null : plan)}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{plan.crop}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="h-4 w-4" />
                      {plan.area} - {plan.areaSize} ha
                    </div>
                  </div>
                  <span className={`inline-flex px-3 py-1 text-xs rounded-full ${
                    plan.status === "in-progress" 
                      ? "bg-green-100 text-green-800"
                      : plan.status === "planned"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-800"
                  }`}>
                    {plan.status === "in-progress" ? "Đang thực hiện" : 
                     plan.status === "planned" ? "Đã lên kế hoạch" : "Hoàn thành"}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Thời gian:</span>
                    <span className="text-gray-900">
                      {new Date(plan.startDate).toLocaleDateString("vi-VN")} - {new Date(plan.endDate).toLocaleDateString("vi-VN")}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Năng suất dự kiến:</span>
                    <span className="text-gray-900">{plan.expectedYield.toLocaleString()} kg</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Doanh thu dự kiến:</span>
                    <span className="font-semibold text-green-600">
                      {new Intl.NumberFormat("vi-VN", {
                        style: "currency",
                        currency: "VND",
                      }).format(plan.expectedRevenue)}
                    </span>
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Tiến độ</span>
                    <span className="text-gray-900">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Activities (Expandable) */}
                {selectedPlan?.id === plan.id && (
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <h4 className="font-medium text-gray-900 mb-3">Lịch trình canh tác</h4>
                    <div className="space-y-2">
                      {plan.activities.map((activity, index) => (
                        <div key={index} className="flex items-center gap-3 text-sm">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            activity.completed 
                              ? "bg-green-100 border-green-600"
                              : "bg-white border-gray-300"
                          }`}>
                            {activity.completed && (
                              <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>
                            )}
                          </div>
                          <div className="flex-1">
                            <span className={activity.completed ? "text-gray-500 line-through" : "text-gray-900"}>
                              {activity.name}
                            </span>
                          </div>
                          <span className="text-gray-500">
                            {new Date(activity.date).toLocaleDateString("vi-VN")}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
