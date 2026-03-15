/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Leaf, User as UserIcon, Lock } from "lucide-react";

export type SmartAgriRole = "admin" | "engineer" | "iot_tech" | "zone_manager";

interface UserData {
  id: string;
  username: string;
  password: string;
  role: SmartAgriRole;
  name: string;
}

export const roleLabels: Record<SmartAgriRole, string> = {
  admin: "Quản trị viên",
  engineer: "Kỹ sư nông nghiệp",
  iot_tech: "Kỹ thuật viên IoT",
  zone_manager: "Quản lý vùng",
};

export const roleIcons: Record<SmartAgriRole, string> = {
  admin: "👑",
  engineer: "🌱",
  iot_tech: "📡",
  zone_manager: "🗺️",
};

export const roleDescriptions: Record<SmartAgriRole, string> = {
  admin: "Toàn quyền quản lý hệ thống IoT, cấu hình cảm biến, người dùng",
  engineer: "Giám sát cây trồng, phân tích dữ liệu đất, nước, thời tiết",
  iot_tech: "Quản lý thiết bị cảm biến, bảo trì hệ thống tự động hóa",
  zone_manager: "Giám sát vùng canh tác, xem bản đồ GIS, báo cáo khu vực",
};

const roleColorMap: Record<SmartAgriRole, string> = {
  admin: "border-red-300 bg-red-50 hover:border-red-500 hover:bg-red-100",
  engineer: "border-green-300 bg-green-50 hover:border-green-500 hover:bg-green-100",
  iot_tech: "border-blue-300 bg-blue-50 hover:border-blue-500 hover:bg-blue-100",
  zone_manager: "border-amber-300 bg-amber-50 hover:border-amber-500 hover:bg-amber-100",
};

const roleSelectedMap: Record<SmartAgriRole, string> = {
  admin: "border-red-500 bg-red-100 ring-2 ring-red-500",
  engineer: "border-green-500 bg-green-100 ring-2 ring-green-500",
  iot_tech: "border-blue-500 bg-blue-100 ring-2 ring-blue-500",
  zone_manager: "border-amber-500 bg-amber-100 ring-2 ring-amber-500",
};

export const mockUsers: UserData[] = [
  { id: "1", username: "admin", password: "admin123", role: "admin", name: "Nguyễn Văn Admin" },
  { id: "2", username: "engineer", password: "eng123", role: "engineer", name: "Trần Thị Lan" },
  { id: "3", username: "iottech", password: "iot123", role: "iot_tech", name: "Lê Minh Đức" },
  { id: "4", username: "zonemanager", password: "zone123", role: "zone_manager", name: "Phạm Hương Giang" },
];

export function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"role" | "form">("role");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [selectedRole, setSelectedRole] = useState<SmartAgriRole | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem("smartAgriUser");
    if (userStr) navigate("/");
  }, [navigate]);

  const logLoginEvent = (user: UserData) => {
    try {
      fetch("/api/login-log.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          app_name: "smart-agriculture",
          username: user.username,
          user_role: user.role,
          user_agent: navigator.userAgent,
        }),
      }).catch(() => {});
    } catch {}
  };

  const handleRoleLogin = () => {
    if (!selectedRole) return;
    const user = mockUsers.find((u) => u.role === selectedRole);
    if (user) {
      localStorage.setItem("smartAgriUser", JSON.stringify(user));
      logLoginEvent(user);
      navigate("/");
    }
  };

  const handleFormLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = mockUsers.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      localStorage.setItem("smartAgriUser", JSON.stringify(user));
      logLoginEvent(user);
      navigate("/");
    } else {
      setError("Tên đăng nhập hoặc mật khẩu không đúng");
    }
  };

  const roles: SmartAgriRole[] = ["admin", "engineer", "iot_tech", "zone_manager"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Leaf className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AgriTech IoT</h1>
          <p className="text-gray-500 text-lg">Hệ thống nông nghiệp chính xác & IoT giám sát</p>
        </div>

        {/* Mode Tabs */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setMode("role")}
              className={`px-6 py-2.5 rounded-lg text-sm transition-all ${
                mode === "role"
                  ? "bg-white text-gray-900 shadow-sm font-medium"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Chọn vai trò
            </button>
            <button
              onClick={() => setMode("form")}
              className={`px-6 py-2.5 rounded-lg text-sm transition-all ${
                mode === "form"
                  ? "bg-white text-gray-900 shadow-sm font-medium"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Đăng nhập
            </button>
          </div>
        </div>

        {mode === "role" ? (
          <div>
            <p className="text-center text-gray-600 mb-6">
              Chọn vai trò để trải nghiệm hệ thống với quyền hạn tương ứng
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {roles.map((role) => {
                const user = mockUsers.find((u) => u.role === role);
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
              <button
                onClick={handleRoleLogin}
                disabled={!selectedRole}
                className="px-12 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Vào hệ thống
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-xl max-w-md mx-auto p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">Đăng nhập</h2>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleFormLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tên đăng nhập</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Nhập tên đăng nhập"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mật khẩu</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Nhập mật khẩu"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Đăng nhập
              </button>
            </form>
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600 mb-2">Tài khoản demo:</p>
              <div className="space-y-1 text-xs text-gray-500">
                <p>👑 Admin: admin / admin123</p>
                <p>🌱 Kỹ sư: engineer / eng123</p>
                <p>📡 IoT Tech: iottech / iot123</p>
                <p>🗺️ Quản lý vùng: zonemanager / zone123</p>
              </div>
            </div>
          </div>
        )}

        <footer className="mt-8 text-center text-xs text-gray-400">
          © 2026 CÔNG TY TNHH TOLATECH. Tất cả các quyền được bảo lưu.
        </footer>
      </div>
    </div>
  );
}
