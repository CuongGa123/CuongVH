/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { Outlet, NavLink, Navigate, useNavigate } from "react-router";
import { LayoutDashboard, Thermometer, Settings, Map, Leaf, LogOut } from "lucide-react";
import { useState } from "react";
import { roleLabels, roleIcons, type SmartAgriRole } from "../pages/Login";

export function Layout() {
  const navigate = useNavigate();
  const [currentUser] = useState<any>(() => {
    try {
      const userStr = localStorage.getItem("smartAgriUser");
      return userStr ? JSON.parse(userStr) : null;
    } catch { return null; }
  });

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("smartAgriUser");
    navigate("/login");
  };

  const navItems = [
    { to: "/", icon: LayoutDashboard, label: "Tổng Quan" },
    { to: "/monitoring", icon: Thermometer, label: "Giám Sát" },
    { to: "/automation", icon: Settings, label: "Tự Động" },
    { to: "/gis", icon: Map, label: "Bản Đồ GIS" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <Leaf className="text-white" size={24} />
              </div>
              <div>
                <h1 className="font-semibold text-gray-900">AgriTech IoT</h1>
                <p className="text-xs text-gray-500">Nông nghiệp chính xác</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full">
                <span className="text-sm">{roleIcons[currentUser.role as SmartAgriRole]}</span>
                <span className="text-sm text-green-700 font-medium">{roleLabels[currentUser.role as SmartAgriRole]}</span>
              </div>
              <span className="text-sm text-gray-600">{currentUser.name}</span>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                title="Đăng xuất"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-4 border-b-2 transition-colors ${
                    isActive
                      ? "border-green-600 text-green-700"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`
                }
              >
                <item.icon size={18} />
                <span className="text-sm font-medium">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Copyright Footer */}
      <footer className="py-3 text-center text-xs text-gray-400 border-t border-gray-200">
        © 2026 CÔNG TY TNHH TOLATECH. Tất cả các quyền được bảo lưu.
      </footer>
    </div>
  );
}
