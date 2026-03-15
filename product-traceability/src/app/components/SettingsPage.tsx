/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from 'react';
import { Save, Bell, Shield, Globe, Palette } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';
import { roleLabels, roleIcons, roleColors } from '../data/mockData';

export function SettingsPage() {
  const { currentUser } = useAuth();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!currentUser) return null;

  return (
    <div className="p-6 lg:p-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Cài đặt</h1>
        <p className="text-gray-500 mt-1">Quản lý thông tin cá nhân và tùy chỉnh hệ thống</p>
      </div>

      <div className="space-y-6">
        {/* Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-sm">{roleIcons[currentUser.role]}</span>
              </div>
              Thông tin cá nhân
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-gray-700 mb-1.5">Họ và tên</label>
                <Input defaultValue={currentUser.name} />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1.5">Email</label>
                <Input defaultValue={currentUser.email} />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1.5">Số điện thoại</label>
                <Input defaultValue={currentUser.phone} />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1.5">Tổ chức</label>
                <Input defaultValue={currentUser.organization} disabled />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1.5">Vai trò</label>
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium ${roleColors[currentUser.role]}`}
                >
                  {roleIcons[currentUser.role]} {roleLabels[currentUser.role]}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-gray-500" />
              Thông báo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: 'Thông báo lô hàng mới', description: 'Nhận thông báo khi có lô hàng mới được tạo', defaultChecked: true },
                { label: 'Cảnh báo nhiệt độ', description: 'Cảnh báo khi nhiệt độ kho vượt ngưỡng cho phép', defaultChecked: true },
                { label: 'Cập nhật trạng thái', description: 'Thông báo khi trạng thái sản phẩm thay đổi', defaultChecked: true },
                { label: 'Báo cáo hàng tuần', description: 'Nhận báo cáo tổng hợp vào mỗi thứ Hai', defaultChecked: false },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.label}</p>
                    <p className="text-xs text-gray-500">{item.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked={item.defaultChecked}
                      className="sr-only peer"
                    />
                    <div className="w-10 h-5 bg-gray-200 rounded-full peer-checked:bg-green-500 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-gray-500" />
              Bảo mật
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-gray-700 mb-1.5">Mật khẩu hiện tại</label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div />
              <div>
                <label className="block text-sm text-gray-700 mb-1.5">Mật khẩu mới</label>
                <Input type="password" placeholder="Nhập mật khẩu mới" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1.5">Xác nhận mật khẩu</label>
                <Input type="password" placeholder="Nhập lại mật khẩu mới" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save */}
        <div className="flex justify-end">
          <Button onClick={handleSave} className="gap-2 px-8">
            <Save className="w-4 h-4" />
            {saved ? 'Đã lưu!' : 'Lưu thay đổi'}
          </Button>
        </div>
      </div>
    </div>
  );
}
