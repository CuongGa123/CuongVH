/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { Outlet, Link, useLocation } from 'react-router';
import { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  QrCode,
  BarChart3,
  Building2,
  Users,
  ClipboardList,
  Settings,
  LogOut,
  Bell,
  ChevronDown,
  Menu,
  X,
  Truck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { type UserRole, roleLabels, roleColors, roleIcons, notifications } from '../data/mockData';
import { Badge } from './ui/badge';

interface NavItem {
  path: string;
  label: string;
  icon: typeof LayoutDashboard;
  allowedRoles: UserRole[];
}

const navItems: NavItem[] = [
  {
    path: '/',
    label: 'Tổng quan',
    icon: LayoutDashboard,
    allowedRoles: ['admin', 'farm', 'processor', 'distributor', 'retailer', 'inspector'],
  },
  {
    path: '/products',
    label: 'Sản phẩm',
    icon: Package,
    allowedRoles: ['admin', 'farm', 'processor', 'distributor', 'retailer', 'inspector'],
  },
  {
    path: '/suppliers',
    label: 'Nhà cung cấp',
    icon: Building2,
    allowedRoles: ['admin', 'inspector'],
  },
  {
    path: '/trace',
    label: 'Truy xuất',
    icon: QrCode,
    allowedRoles: ['admin', 'retailer', 'inspector', 'distributor'],
  },
  {
    path: '/reports',
    label: 'Báo cáo',
    icon: BarChart3,
    allowedRoles: ['admin', 'inspector'],
  },
  {
    path: '/activity',
    label: 'Nhật ký',
    icon: ClipboardList,
    allowedRoles: ['admin', 'inspector'],
  },
  {
    path: '/users',
    label: 'Người dùng',
    icon: Users,
    allowedRoles: ['admin'],
  },
  {
    path: '/settings',
    label: 'Cài đặt',
    icon: Settings,
    allowedRoles: ['admin', 'farm', 'processor', 'distributor', 'retailer', 'inspector'],
  },
];

export function Root() {
  const location = useLocation();
  const { currentUser, logout, hasPermission } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!currentUser) return null;

  const filteredNav = navItems.filter((item) => hasPermission(item.allowedRoles));

  const userNotifications = notifications.filter((n) =>
    n.forRoles.includes(currentUser.role)
  );
  const unreadCount = userNotifications.filter((n) => !n.read).length;

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 flex flex-col transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="p-5 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-gray-900 leading-tight">AgroTrace</h1>
                <p className="text-xs text-gray-500">Nông nghiệp 4.0</p>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Role Badge */}
        <div className="px-5 py-3 border-b border-gray-100">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${roleColors[currentUser.role]}`}
          >
            <span>{roleIcons[currentUser.role]}</span>
            {roleLabels[currentUser.role]}
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 overflow-y-auto">
          <ul className="space-y-0.5">
            {filteredNav.map((item) => {
              const Icon = item.icon;
              const isActive =
                location.pathname === item.path ||
                (item.path !== '/' && location.pathname.startsWith(item.path));

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-colors text-sm ${
                      isActive
                        ? 'bg-green-50 text-green-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-medium text-gray-700">{currentUser.avatar}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{currentUser.name}</p>
              <p className="text-xs text-gray-500 truncate">{currentUser.organization}</p>
            </div>
            <button
              onClick={logout}
              className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
              title="Đăng xuất"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 flex-shrink-0">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-600">
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden lg:block" />

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowNotifications(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50 max-h-96 overflow-y-auto">
                    <div className="p-3 border-b border-gray-100 flex items-center justify-between">
                      <h3 className="font-medium text-gray-900 text-sm">Thông báo</h3>
                      <Badge variant="secondary" className="text-xs">
                        {unreadCount} mới
                      </Badge>
                    </div>
                    <div className="divide-y divide-gray-50">
                      {userNotifications.map((n) => (
                        <div
                          key={n.id}
                          className={`p-3 hover:bg-gray-50 ${!n.read ? 'bg-blue-50/50' : ''}`}
                        >
                          <div className="flex items-start gap-2">
                            <div
                              className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                                n.type === 'success'
                                  ? 'bg-green-500'
                                  : n.type === 'warning'
                                    ? 'bg-yellow-500'
                                    : n.type === 'error'
                                      ? 'bg-red-500'
                                      : 'bg-blue-500'
                              }`}
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900">{n.title}</p>
                              <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                                {n.message}
                              </p>
                              <p className="text-[10px] text-gray-400 mt-1">{n.timestamp}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
          <footer className="py-3 px-4 text-center text-xs text-gray-400 border-t border-gray-100 mt-4">
            © 2026 CÔNG TY TNHH TOLATECH. Tất cả các quyền được bảo lưu.
          </footer>
        </main>
      </div>
    </div>
  );
}
