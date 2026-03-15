/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from "react";
import { Plus, Search, Calendar, MapPin, Filter } from "lucide-react";

interface ProductionRecord {
  id: string;
  date: string;
  activity: string;
  crop: string;
  area: string;
  quantity: string;
  worker: string;
  cost: string;
  notes: string;
  status: "completed" | "pending" | "planned";
}

const mockRecords: ProductionRecord[] = [
  {
    id: "1",
    date: "2026-03-14",
    activity: "Xuống giống",
    crop: "Cà chua",
    area: "Lô A1 - 1.2 ha",
    quantity: "5000 cây",
    worker: "Nguyễn Văn A",
    cost: "2.500.000 ₫",
    notes: "Giống F1, chuẩn VietGAP",
    status: "completed",
  },
  {
    id: "2",
    date: "2026-03-13",
    activity: "Bón phân",
    crop: "Dưa leo",
    area: "Lô B3 - 0.8 ha",
    quantity: "150 kg NPK",
    worker: "Trần Thị B",
    cost: "1.800.000 ₫",
    notes: "Phân NPK 16-16-8, bón lót",
    status: "completed",
  },
  {
    id: "3",
    date: "2026-03-12",
    activity: "Phun thuốc",
    crop: "Ớt chuông",
    area: "Lô C2 - 1.5 ha",
    quantity: "3 lít",
    worker: "Lê Văn C",
    cost: "950.000 ₫",
    notes: "Thuốc trừ sâu hữu cơ",
    status: "completed",
  },
  {
    id: "4",
    date: "2026-03-11",
    activity: "Thu hoạch",
    crop: "Dưa leo",
    area: "Lô A2 - 0.9 ha",
    quantity: "850 kg",
    worker: "Nguyễn Văn A",
    cost: "500.000 ₫",
    notes: "Chất lượng A, xuất khẩu",
    status: "completed",
  },
  {
    id: "5",
    date: "2026-03-16",
    activity: "Làm đất",
    crop: "Cải xanh",
    area: "Lô D1 - 1.0 ha",
    quantity: "-",
    worker: "Trần Thị B",
    cost: "3.200.000 ₫",
    notes: "Chuẩn bị mùa vụ mới",
    status: "planned",
  },
];

export default function ProductionLog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filteredRecords = mockRecords.filter(record => {
    const matchesSearch = 
      record.activity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.area.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === "all" || record.status === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Nhật ký sản xuất</h1>
            <p className="text-gray-600">Ghi chép và theo dõi hoạt động canh tác phục vụ truy xuất nguồn gốc</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <Plus className="h-5 w-5" />
            Thêm hoạt động
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm hoạt động, cây trồng, khu vực..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select 
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="completed">Đã hoàn thành</option>
              <option value="pending">Đang thực hiện</option>
              <option value="planned">Đã lên kế hoạch</option>
            </select>
          </div>
        </div>
      </div>

      {/* Records Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hoạt động</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cây trồng</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Khu vực</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Số lượng</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nhân công</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Chi phí</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 cursor-pointer">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-gray-900">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      {new Date(record.date).toLocaleDateString("vi-VN")}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{record.activity}</div>
                    <div className="text-sm text-gray-500">{record.notes}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.crop}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-gray-900">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      {record.area}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.quantity}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.worker}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.cost}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                      record.status === "completed" 
                        ? "bg-green-100 text-green-800"
                        : record.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-blue-100 text-blue-800"
                    }`}>
                      {record.status === "completed" ? "Hoàn thành" : 
                       record.status === "pending" ? "Đang thực hiện" : "Đã lên kế hoạch"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Compliance Info */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">Truy xuất nguồn gốc</h3>
        <p className="text-sm text-blue-700">
          Hệ thống ghi chép tự động đáp ứng tiêu chuẩn VietGAP và GlobalGAP. 
          Tất cả hoạt động được lưu trữ với timestamp và có thể xuất báo cáo để kiểm định.
        </p>
      </div>
    </div>
  );
}
