/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Sprout, User as UserIcon, Lock } from "lucide-react";

interface UserData {
  id: string;
  username: string;
  password: string;
  role: "admin" | "manager" | "worker" | "accountant";
  name: string;
}

const mockUsers: UserData[] = [
  { id: "1", username: "admin", password: "admin123", role: "admin", name: "Quản trị viên" },
  { id: "2", username: "manager", password: "manager123", role: "manager", name: "Nguyễn Văn A" },
  { id: "3", username: "worker", password: "worker123", role: "worker", name: "Trần Thị B" },
  { id: "4", username: "accountant", password: "acc123", role: "accountant", name: "Lê Văn C" },
];

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    // Check if already logged in
    const userStr = localStorage.getItem("currentUser");
    if (userStr) {
      navigate("/");
    }
  }, [navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const user = mockUsers.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));

      // Log login event to database
      try {
        fetch('/api/login-log.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            app_name: 'farm-management',
            username: user.username,
            user_role: user.role,
            user_agent: navigator.userAgent,
          }),
        }).catch(() => {}); // fire-and-forget
      } catch {}

      navigate("/");
    } else {
      setError("Tên đăng nhập hoặc mật khẩu không đúng");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8">
        <div className="flex items-center justify-center mb-8">
          <Sprout className="h-12 w-12 text-green-600" />
          <div className="ml-3">
            <h1 className="text-2xl font-bold text-green-700">FMS</h1>
            <p className="text-sm text-gray-500">Hệ thống quản lý trang trại</p>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">Đăng nhập</h2>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tên đăng nhập
            </label>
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
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mật khẩu
            </label>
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
            <p>👨‍💼 Quản lý: manager / manager123</p>
            <p>👷 Công nhân: worker / worker123</p>
            <p>💰 Kế toán: accountant / acc123</p>
          </div>
        </div>
      </div>
      <footer className="mt-6 text-center text-xs text-gray-400">
        © 2026 CÔNG TY TNHH TOLATECH. Tất cả các quyền được bảo lưu.
      </footer>
    </div>
  );
}