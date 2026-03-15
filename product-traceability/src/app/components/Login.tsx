/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from 'react';
import { Truck, Eye, EyeOff, LogIn } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';
import { type UserRole, roleLabels, roleIcons, users } from '../data/mockData';

const roleDescriptions: Record<UserRole, string> = {
  admin: 'Toàn quyền quản lý hệ thống, người dùng, và dữ liệu',
  farm: 'Quản lý thu hoạch, tạo lô hàng, theo dõi sản phẩm từ trang trại',
  processor: 'Tiếp nhận, chế biến, đóng gói và kiểm soát chất lượng',
  distributor: 'Vận chuyển, theo dõi logistics, cập nhật trạng thái giao hàng',
  retailer: 'Tiếp nhận hàng, quản lý bán lẻ, truy xuất nguồn gốc',
  inspector: 'Kiểm tra chất lượng, cấp chứng nhận, giám sát chuỗi cung ứng',
};

const roleColorMap: Record<UserRole, string> = {
  admin: 'border-red-300 bg-red-50 hover:border-red-500 hover:bg-red-100',
  farm: 'border-green-300 bg-green-50 hover:border-green-500 hover:bg-green-100',
  processor: 'border-blue-300 bg-blue-50 hover:border-blue-500 hover:bg-blue-100',
  distributor: 'border-orange-300 bg-orange-50 hover:border-orange-500 hover:bg-orange-100',
  retailer: 'border-purple-300 bg-purple-50 hover:border-purple-500 hover:bg-purple-100',
  inspector: 'border-yellow-300 bg-yellow-50 hover:border-yellow-500 hover:bg-yellow-100',
};

const roleSelectedMap: Record<UserRole, string> = {
  admin: 'border-red-500 bg-red-100 ring-2 ring-red-500',
  farm: 'border-green-500 bg-green-100 ring-2 ring-green-500',
  processor: 'border-blue-500 bg-blue-100 ring-2 ring-blue-500',
  distributor: 'border-orange-500 bg-orange-100 ring-2 ring-orange-500',
  retailer: 'border-purple-500 bg-purple-100 ring-2 ring-purple-500',
  inspector: 'border-yellow-500 bg-yellow-100 ring-2 ring-yellow-500',
};

export function Login() {
  const { login, loginAsRole } = useAuth();
  const [mode, setMode] = useState<'role' | 'email'>('role');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  // Log login event to database
  const logLoginEvent = (username: string, role: string) => {
    try {
      fetch('/api/login-log.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          app_name: 'product-traceability',
          username,
          user_role: role,
          user_agent: navigator.userAgent,
        }),
      }).catch(() => {}); // fire-and-forget
    } catch {}
  };

  const handleEmailLogin = () => {
    setError('');
    const success = login(email);
    if (!success) {
      setError('Email không tồn tại hoặc tài khoản đã bị vô hiệu hóa');
    } else {
      const user = users.find(u => u.email === email);
      if (user) logLoginEvent(user.email, user.role);
    }
  };

  const handleRoleLogin = () => {
    if (selectedRole) {
      loginAsRole(selectedRole);
      const user = users.find(u => u.role === selectedRole && u.isActive);
      logLoginEvent(user?.email || selectedRole, selectedRole);
    }
  };

  const roles: UserRole[] = ['admin', 'farm', 'processor', 'distributor', 'retailer', 'inspector'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Truck className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AgroTrace</h1>
          <p className="text-gray-500 text-lg">
            Hệ thống truy xuất nguồn gốc & chuỗi cung ứng nông nghiệp
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setMode('role')}
              className={`px-6 py-2.5 rounded-lg text-sm transition-all ${
                mode === 'role'
                  ? 'bg-white text-gray-900 shadow-sm font-medium'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Chọn vai trò
            </button>
            <button
              onClick={() => setMode('email')}
              className={`px-6 py-2.5 rounded-lg text-sm transition-all ${
                mode === 'email'
                  ? 'bg-white text-gray-900 shadow-sm font-medium'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Đăng nhập Email
            </button>
          </div>
        </div>

        {mode === 'role' ? (
          <div>
            <p className="text-center text-gray-600 mb-6">
              Chọn vai trò để trải nghiệm hệ thống với quyền hạn tương ứng
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {roles.map((role) => {
                const user = users.find((u) => u.role === role && u.isActive);
                const isSelected = selectedRole === role;
                return (
                  <button
                    key={role}
                    onClick={() => setSelectedRole(role)}
                    className={`p-5 rounded-xl border-2 text-left transition-all ${
                      isSelected ? roleSelectedMap[role] : roleColorMap[role]
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{roleIcons[role]}</span>
                      <div>
                        <h3 className="font-bold text-gray-900">{roleLabels[role]}</h3>
                        {user && <p className="text-xs text-gray-500">{user.name}</p>}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{roleDescriptions[role]}</p>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-center">
              <Button
                onClick={handleRoleLogin}
                disabled={!selectedRole}
                size="lg"
                className="px-12 gap-2"
              >
                <LogIn className="w-5 h-5" />
                Vào hệ thống
              </Button>
            </div>
          </div>
        ) : (
          <Card className="max-w-md mx-auto">
            <CardContent className="p-8">
              <div className="space-y-5">
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5">Email</label>
                  <Input
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && handleEmailLogin()}
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5">Mật khẩu</label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Nhập mật khẩu bất kỳ"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleEmailLogin()}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
                    {error}
                  </div>
                )}

                <Button onClick={handleEmailLogin} className="w-full gap-2" size="lg">
                  <LogIn className="w-5 h-5" />
                  Đăng nhập
                </Button>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-3">Tài khoản mẫu:</p>
                  <div className="space-y-1.5">
                    {users
                      .filter((u) => u.isActive)
                      .slice(0, 6)
                      .map((u) => (
                        <button
                          key={u.id}
                          onClick={() => {
                            setEmail(u.email);
                            setError('');
                          }}
                          className="flex items-center gap-2 w-full text-left px-3 py-1.5 rounded-lg hover:bg-gray-50 text-sm transition-colors"
                        >
                          <span>{roleIcons[u.role]}</span>
                          <span className="text-gray-600 truncate flex-1">{u.email}</span>
                          <span className="text-xs text-gray-400">{roleLabels[u.role]}</span>
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
      <footer className="mt-8 text-center text-xs text-gray-400">
        © 2026 CÔNG TY TNHH TOLATECH. Tất cả các quyền được bảo lưu.
      </footer>
    </div>
  );
}
