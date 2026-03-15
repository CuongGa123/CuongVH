/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useParams, Link } from "react-router";
import { ArrowLeft, Package, MapPin, Calendar, QrCode, Thermometer, Droplets, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useData } from "../context/DataContext";

export function ProductDetail() {
  const { id } = useParams();
  const { products } = useData();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy sản phẩm</h3>
          <Link to="/products">
            <Button variant="outline">Quay lại danh sách</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link to="/products">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại
          </Button>
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            <p className="text-gray-500 mt-1">Chi tiết sản phẩm và chuỗi cung ứng</p>
          </div>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
            product.status === 'delivered' ? 'bg-green-100 text-green-800' :
            product.status === 'in-transit' ? 'bg-blue-100 text-blue-800' :
            product.status === 'in-stock' ? 'bg-yellow-100 text-yellow-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {product.status === 'delivered' ? 'Đã giao hàng' :
             product.status === 'in-transit' ? 'Đang vận chuyển' :
             product.status === 'in-stock' ? 'Trong kho' :
             'Đang xử lý'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Product Info */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Thông tin sản phẩm</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="text-sm text-gray-500 block mb-1">Mã batch</label>
                <p className="font-mono text-gray-900 font-medium">{product.batchNumber}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500 block mb-1">Mã QR</label>
                <p className="font-mono text-gray-900 font-medium">{product.qrCode}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500 block mb-1">Danh mục</label>
                <p className="text-gray-900">{product.category}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500 block mb-1">Nguồn gốc</label>
                <p className="text-gray-900">{product.origin}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500 block mb-1">Ngày thu hoạch</label>
                <p className="text-gray-900">{product.harvestDate}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500 block mb-1">Số lượng</label>
                <p className="text-gray-900 font-medium">{product.quantity} {product.unit}</p>
              </div>
              <div className="col-span-2">
                <label className="text-sm text-gray-500 block mb-1">Vị trí hiện tại</label>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-green-600" />
                  <p className="text-gray-900 font-medium">{product.currentLocation}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* QR Code */}
        <Card>
          <CardHeader>
            <CardTitle>Mã truy xuất nguồn gốc</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="w-48 h-48 bg-white border-4 border-gray-200 rounded-lg flex items-center justify-center mb-4">
              <QrCode className="w-32 h-32 text-gray-400" />
            </div>
            <p className="text-sm text-gray-500 text-center mb-4">Quét mã QR để truy xuất nguồn gốc</p>
            <Button variant="outline" className="w-full">
              Tải xuống mã QR
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Supply Chain Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Chuỗi cung ứng</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200" />

            {/* Timeline items */}
            <div className="space-y-8">
              {product.supplyChain.map((step, index) => (
                <div key={step.id} className="relative pl-20">
                  {/* Icon */}
                  <div className={`absolute left-0 w-16 h-16 rounded-full border-4 border-white flex items-center justify-center ${
                    step.status === 'completed' ? 'bg-green-500' :
                    step.status === 'in-progress' ? 'bg-blue-500' :
                    'bg-gray-300'
                  }`}>
                    {step.status === 'completed' ? (
                      <CheckCircle2 className="w-8 h-8 text-white" />
                    ) : step.status === 'in-progress' ? (
                      <Clock className="w-8 h-8 text-white" />
                    ) : (
                      <AlertCircle className="w-8 h-8 text-white" />
                    )}
                  </div>

                  {/* Content */}
                  <Card className={`${
                    step.status === 'in-progress' ? 'border-blue-300 bg-blue-50' : ''
                  }`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-bold text-lg text-gray-900">{step.supplierName}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant={
                              step.type === 'farm' ? 'default' :
                              step.type === 'processor' ? 'secondary' :
                              step.type === 'distributor' ? 'outline' :
                              'default'
                            }>
                              {step.type === 'farm' ? '🌱 Trang trại' :
                               step.type === 'processor' ? '🏭 Chế biến' :
                               step.type === 'distributor' ? '🚚 Phân phối' :
                               '🏪 Bán lẻ'}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-gray-600">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm">{step.date}</span>
                          </div>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium mt-2 ${
                            step.status === 'completed' ? 'bg-green-100 text-green-800' :
                            step.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {step.status === 'completed' ? 'Hoàn thành' :
                             step.status === 'in-progress' ? 'Đang xử lý' :
                             'Chờ xử lý'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                        <MapPin className="w-4 h-4" />
                        <span>{step.location}</span>
                      </div>

                      <p className="text-gray-700 mb-4">{step.notes}</p>

                      {(step.temperature || step.humidity) && (
                        <div className="flex gap-6 pt-4 border-t border-gray-200">
                          {step.temperature && (
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                                <Thermometer className="w-5 h-5 text-red-600" />
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Nhiệt độ</p>
                                <p className="text-sm font-medium text-gray-900">{step.temperature}</p>
                              </div>
                            </div>
                          )}
                          {step.humidity && (
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Droplets className="w-5 h-5 text-blue-600" />
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Độ ẩm</p>
                                <p className="text-sm font-medium text-gray-900">{step.humidity}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}