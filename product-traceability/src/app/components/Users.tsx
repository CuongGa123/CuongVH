/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from 'react';
import {
  Search,
  Shield,
  UserPlus,
  CheckCircle2,
  XCircle,
  Pencil,
  Trash2,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from './ui/dialog';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from './ui/alert-dialog';
import { roleLabels, roleColors, roleIcons, type UserRole, type User } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

const roles: UserRole[] = ['admin', 'farm', 'processor', 'distributor', 'retailer', 'inspector'];

const emptyForm = {
  name: '',
  email: '',
  role: 'farm' as UserRole,
  avatar: '',
  phone: '',
  organization: '',
  isActive: true,
  lastLogin: '-',
};

export function Users() {
  const { currentUser } = useAuth();
  const { usersList, addUser, updateUser, deleteUser } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const [form, setForm] = useState(emptyForm);

  if (currentUser?.role !== 'admin') {
    return (
      <div className="p-8 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Không có quyền truy cập</h2>
          <p className="text-gray-500">Chỉ Quản trị viên mới có thể xem trang này</p>
        </div>
      </div>
    );
  }

  const filtered = usersList.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.organization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const roleCounts: Record<string, number> = {
    all: usersList.length,
  };
  roles.forEach((r) => {
    roleCounts[r] = usersList.filter((u) => u.role === r).length;
  });

  const generateAvatar = (name: string) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const openCreateDialog = () => {
    setEditingUser(null);
    setForm(emptyForm);
    setIsFormOpen(true);
  };

  const openEditDialog = (user: User) => {
    setEditingUser(user);
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      phone: user.phone,
      organization: user.organization,
      isActive: user.isActive,
      lastLogin: user.lastLogin,
    });
    setIsFormOpen(true);
  };

  const openDeleteDialog = (user: User) => {
    setDeletingUser(user);
    setIsDeleteOpen(true);
  };

  const handleSubmit = () => {
    if (!form.name.trim() || !form.email.trim() || !form.organization.trim()) return;
    const avatar = form.avatar.trim() || generateAvatar(form.name);
    if (editingUser) {
      updateUser(editingUser.id, { ...form, avatar });
    } else {
      addUser({ ...form, avatar });
    }
    setIsFormOpen(false);
    setForm(emptyForm);
    setEditingUser(null);
  };

  const handleDelete = () => {
    if (deletingUser) {
      deleteUser(deletingUser.id);
    }
    setIsDeleteOpen(false);
    setDeletingUser(null);
  };

  const handleToggleActive = (user: User) => {
    updateUser(user.id, { isActive: !user.isActive });
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Quản lý người dùng</h1>
          <p className="text-gray-500 mt-1">Quản lý tài khoản và phân quyền cho các thành viên</p>
        </div>
        <Button className="gap-2" onClick={openCreateDialog}>
          <UserPlus className="w-4 h-4" />
          Thêm người dùng
        </Button>
      </div>

      {/* Role Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
        <button
          onClick={() => setRoleFilter('all')}
          className={`p-3 rounded-xl border-2 text-center transition-all ${
            roleFilter === 'all' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <p className="text-xl font-bold text-gray-900">{roleCounts.all}</p>
          <p className="text-xs text-gray-500">Tất cả</p>
        </button>
        {roles.map((r) => (
          <button
            key={r}
            onClick={() => setRoleFilter(r)}
            className={`p-3 rounded-xl border-2 text-center transition-all ${
              roleFilter === r ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <p className="text-xl font-bold text-gray-900">{roleCounts[r]}</p>
            <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
              <span>{roleIcons[r]}</span>
              {roleLabels[r]}
            </p>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mb-6 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Tìm kiếm theo tên, email, tổ chức..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Users Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left py-3 px-5 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Người dùng
                  </th>
                  <th className="text-left py-3 px-5 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vai trò
                  </th>
                  <th className="text-left py-3 px-5 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tổ chức
                  </th>
                  <th className="text-left py-3 px-5 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trạng thái
                  </th>
                  <th className="text-left py-3 px-5 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Đăng nhập cuối
                  </th>
                  <th className="text-right py-3 px-5 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-medium text-gray-700">{user.avatar}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${roleColors[user.role]}`}
                      >
                        {roleIcons[user.role]} {roleLabels[user.role]}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <p className="text-sm text-gray-700">{user.organization}</p>
                    </td>
                    <td className="py-4 px-5">
                      {user.isActive ? (
                        <span className="inline-flex items-center gap-1 text-sm text-green-700">
                          <CheckCircle2 className="w-4 h-4" />
                          Hoạt động
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-sm text-gray-400">
                          <XCircle className="w-4 h-4" />
                          Vô hiệu
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-5 text-sm text-gray-500">{user.lastLogin}</td>
                    <td className="py-4 px-5">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleToggleActive(user)}
                          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                          title={user.isActive ? 'Vô hiệu hóa' : 'Kích hoạt'}
                        >
                          {user.isActive ? (
                            <ToggleRight className="w-4 h-4 text-green-600" />
                          ) : (
                            <ToggleLeft className="w-4 h-4 text-gray-400" />
                          )}
                        </button>
                        <button
                          onClick={() => openEditDialog(user)}
                          className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                          title="Chỉnh sửa"
                        >
                          <Pencil className="w-4 h-4 text-blue-600" />
                        </button>
                        <button
                          onClick={() => openDeleteDialog(user)}
                          className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                          title="Xóa"
                          disabled={user.id === currentUser?.id}
                        >
                          <Trash2
                            className={`w-4 h-4 ${user.id === currentUser?.id ? 'text-gray-300' : 'text-red-600'}`}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="p-12 text-center">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900 mb-1">Không tìm thấy người dùng</h3>
              <p className="text-sm text-gray-500">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create / Edit Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingUser ? 'Chỉnh sửa người dùng' : 'Thêm người dùng mới'}</DialogTitle>
            <DialogDescription>
              {editingUser
                ? `Cập nhật thông tin cho ${editingUser.name}`
                : 'Tạo tài khoản mới cho thành viên trong hệ thống'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label>Họ và tên *</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="VD: Nguyễn Văn A"
                  className="mt-1.5"
                />
              </div>
              <div className="col-span-2">
                <Label>Email *</Label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="VD: email@example.com"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Vai trò</Label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
                  className="mt-1.5 w-full rounded-md border border-input bg-input-background px-3 py-2 text-sm"
                >
                  {roles.map((r) => (
                    <option key={r} value={r}>
                      {roleIcons[r]} {roleLabels[r]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label>Số điện thoại</Label>
                <Input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="VD: 0901-000-001"
                  className="mt-1.5"
                />
              </div>
              <div className="col-span-2">
                <Label>Tổ chức *</Label>
                <Input
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  placeholder="VD: AgroTrace Việt Nam"
                  className="mt-1.5"
                />
              </div>
              <div className="col-span-2">
                <Label>Trạng thái</Label>
                <div className="mt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, isActive: true })}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                      form.isActive ? 'bg-green-50 border-green-300 text-green-800' : 'border-gray-200 text-gray-500'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Hoạt động
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, isActive: false })}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                      !form.isActive ? 'bg-red-50 border-red-300 text-red-800' : 'border-gray-200 text-gray-500'
                    }`}
                  >
                    <XCircle className="w-4 h-4" />
                    Vô hiệu
                  </button>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsFormOpen(false)}>
              Hủy
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!form.name.trim() || !form.email.trim() || !form.organization.trim()}
            >
              {editingUser ? 'Cập nhật' : 'Thêm mới'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa người dùng</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn xóa tài khoản <strong>{deletingUser?.name}</strong> ({deletingUser?.email})? Hành
              động này không thể hoàn tác.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Xóa
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
