/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { Outlet, Link, Navigate, useLocation, useNavigate } from "react-router";
import { 
  LayoutDashboard, 
  ClipboardList, 
  Package, 
  DollarSign, 
  Calendar,
  Sprout,
  Users,
  GitBranch,
  LogOut
} from "lucide-react";
import { useState } from "react";

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentUser] = useState<any>(() => {
    try {
      const userStr = localStorage.getItem("currentUser");
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  });

  // Redirect to login if not authenticated — declarative
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };
  
  const menuItems = [
    { path: "/", label: "Tổng quan", icon: LayoutDashboard, roles: ["admin", "manager", "worker", "accountant"] },
    { path: "/production-log", label: "Nhật ký sản xuất", icon: ClipboardList, roles: ["admin", "manager", "worker"] },
    { path: "/inventory", label: "Quản lý kho", icon: Package, roles: ["admin", "manager"] },
    { path: "/finance", label: "Tài chính", icon: DollarSign, roles: ["admin", "accountant", "manager"] },
    { path: "/season-planning", label: "Kế hoạch mùa vụ", icon: Calendar, roles: ["admin", "manager"] },
    { path: "/workflows", label: "Luồng làm việc", icon: GitBranch, roles: ["admin", "manager"] },
    { path: "/users", label: "Quản lý người dùng", icon: Users, roles: ["admin"] },
  ];

  const visibleMenuItems = menuItems.filter(item => 
    item.roles.includes(currentUser.role)
  );

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 relative">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Sprout className="h-8 w-8 text-green-600" />
            <div>
              <h1 className="font-bold text-green-700">FMS</h1>
              <p className="text-xs text-gray-500">Quản lý trang trại</p>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <span className="text-green-700 font-semibold">
                {currentUser.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{currentUser.name}</p>
              <p className="text-xs text-gray-500">{
                currentUser.role === "admin" ? "Quản trị viên" :
                currentUser.role === "manager" ? "Quản lý" :
                currentUser.role === "worker" ? "Công nhân" : "Kế toán"
              }</p>
            </div>
          </div>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            {visibleMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? "bg-green-50 text-green-700"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="absolute bottom-0 w-64 p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
        <footer className="py-3 px-4 text-center text-xs text-gray-400 border-t border-gray-100 mt-4">
          © 2026 CÔNG TY TNHH TOLATECH. Tất cả các quyền được bảo lưu.
        </footer>
      </main>
    </div>
  );
}
