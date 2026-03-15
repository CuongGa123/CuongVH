/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from "react";
import { Search, QrCode, Package, MapPin, Calendar, CheckCircle2, Truck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useData } from "../context/DataContext";

export function Trace() {
  const { products } = useData();
  const [searchCode, setSearchCode] = useState("");
  const [searchResult, setSearchResult] = useState<any>(undefined);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate search
    setTimeout(() => {
      const found = products.find(
        p => p.qrCode.toLowerCase().includes(searchCode.toLowerCase()) ||
             p.batchNumber.toLowerCase().includes(searchCode.toLowerCase())
      );
      setSearchResult(found || null);
      setIsSearching(false);
    }, 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Truy xuất nguồn gốc</h1>
        <p className="text-gray-500 mt-1">Tra cứu thông tin sản phẩm bằng mã QR hoặc mã batch</p>
      </div>

      {/* Search Section */}
      <Card className="mb-8">
        <CardContent className="p-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <QrCode className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Quét mã hoặc nhập mã tra cứu</h2>
              <p className="text-gray-500">Nhập mã QR hoặc mã batch để xem thông tin chi tiết về nguồn gốc sản phẩm</p>
            </div>

            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Nhập mã QR hoặc mã batch (VD: QR001-TOMATO-2026)"
                  value={searchCode}
                  onChange={(e) => setSearchCode(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="pl-12 h-14 text-lg"
                />
              </div>
              <Button 
                onClick={handleSearch} 
                disabled={!searchCode || isSearching}
                className="h-14 px-8"
                size="lg"
              >
                {isSearching ? "Đang tìm..." : "Tra cứu"}
              </Button>
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <Button variant="outline" className="gap-2">
                <QrCode className="w-4 h-4" />
                Quét mã QR
              </Button>
            </div>

            {/* Example codes */}
            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-900 font-medium mb-2">Mã mẫu để thử:</p>
              <div className="flex flex-wrap gap-2">
                {products.slice(0, 3).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSearchCode(p.qrCode)}
                    className="text-sm px-3 py-1 bg-white rounded border border-blue-200 hover:border-blue-400 transition-colors font-mono"
                  >
                    {p.qrCode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchResult && (
        <div className="space-y-6">
          <Card className="border-green-500">
            <CardHeader className="bg-green-50">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <CardTitle className="text-green-900">Sản phẩm được xác thực</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{searchResult.name}</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Package className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Mã batch</p>
                        <p className="font-mono text-gray-900 font-medium">{searchResult.batchNumber}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Nguồn gốc</p>
                        <p className="text-gray-900">{searchResult.origin}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Ngày thu hoạch</p>
                        <p className="text-gray-900">{searchResult.harvestDate}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Truck className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Vị trí hiện tại</p>
                        <p className="text-gray-900 font-medium">{searchResult.currentLocation}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-48 h-48 bg-white border-4 border-gray-200 rounded-lg flex items-center justify-center">
                    <QrCode className="w-32 h-32 text-gray-400" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Supply Chain */}
          <Card>
            <CardHeader>
              <CardTitle>Hành trình sản phẩm</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {searchResult.supplyChain.map((step: any, index: number) => (
                  <div
                    key={step.id}
                    className={`p-4 rounded-lg border-2 ${
                      step.status === 'completed' ? 'border-green-200 bg-green-50' :
                      step.status === 'in-progress' ? 'border-blue-200 bg-blue-50' :
                      'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          step.status === 'completed' ? 'bg-green-500' :
                          step.status === 'in-progress' ? 'bg-blue-500' :
                          'bg-gray-400'
                        }`}>
                          <span className="text-white font-bold">{index + 1}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{step.supplierName}</h4>
                          <Badge variant="outline" className="mt-1">
                            {step.type === 'farm' ? '🌱 Trang trại' :
                             step.type === 'processor' ? '🏭 Chế biến' :
                             step.type === 'distributor' ? '🚚 Phân phối' :
                             '🏪 Bán lẻ'}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">{step.date}</p>
                        <Badge variant={
                          step.status === 'completed' ? 'default' :
                          step.status === 'in-progress' ? 'secondary' :
                          'outline'
                        } className="mt-1">
                          {step.status === 'completed' ? '✓ Hoàn thành' :
                           step.status === 'in-progress' ? '⏳ Đang xử lý' :
                           '○ Chờ xử lý'}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 ml-13">{step.notes}</p>
                    <p className="text-sm text-gray-500 ml-13 mt-1">📍 {step.location}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {searchResult === null && searchCode && !isSearching && (
        <Card className="border-red-500">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Không tìm thấy sản phẩm</h3>
            <p className="text-gray-500">Mã "{searchCode}" không tồn tại trong hệ thống. Vui lòng kiểm tra lại.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}