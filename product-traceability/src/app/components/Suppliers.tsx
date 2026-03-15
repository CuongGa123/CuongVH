/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from 'react';
import { Building2, MapPin, Phone, Award, Star, Plus, Pencil, Trash2, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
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
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import type { Supplier } from '../data/mockData';

const typeOptions = [
  { value: 'farm', label: 'Trang trại', icon: '🌱' },
  { value: 'processor', label: 'Chế biến', icon: '🏭' },
  { value: 'distributor', label: 'Phân phối', icon: '🚚' },
  { value: 'retailer', label: 'Bán lẻ', icon: '🏪' },
];

const certOptions = ['VietGAP', 'Organic', 'GlobalGAP', 'ISO 22000', 'HACCP', 'ISO 9001', 'Food Safety'];

const emptyForm = {
  name: '',
  type: 'farm' as Supplier['type'],
  location: '',
  contact: '',
  certifications: [] as string[],
  rating: 4.5,
};

export function Suppliers() {
  const { suppliers, addSupplier, updateSupplier, deleteSupplier } = useData();
  const { currentUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [deletingSupplier, setDeletingSupplier] = useState<Supplier | null>(null);
  const [form, setForm] = useState(emptyForm);

  const canEdit = currentUser?.role === 'admin' || currentUser?.role === 'inspector';

  const filteredSuppliers = suppliers.filter((supplier) => {
    const matchesSearch =
      supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      supplier.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || supplier.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const suppliersByType = {
    all: suppliers.length,
    farm: suppliers.filter((s) => s.type === 'farm').length,
    processor: suppliers.filter((s) => s.type === 'processor').length,
    distributor: suppliers.filter((s) => s.type === 'distributor').length,
    retailer: suppliers.filter((s) => s.type === 'retailer').length,
  };

  const openCreateDialog = () => {
    setEditingSupplier(null);
    setForm(emptyForm);
    setIsFormOpen(true);
  };

  const openEditDialog = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setForm({
      name: supplier.name,
      type: supplier.type,
      location: supplier.location,
      contact: supplier.contact,
      certifications: [...supplier.certifications],
      rating: supplier.rating,
    });
    setIsFormOpen(true);
  };

  const openDeleteDialog = (supplier: Supplier) => {
    setDeletingSupplier(supplier);
    setIsDeleteOpen(true);
  };

  const toggleCert = (cert: string) => {
    setForm((prev) => ({
      ...prev,
      certifications: prev.certifications.includes(cert)
        ? prev.certifications.filter((c) => c !== cert)
        : [...prev.certifications, cert],
    }));
  };

  const handleSubmit = () => {
    if (!form.name.trim() || !form.location.trim() || !form.contact.trim()) return;
    if (editingSupplier) {
      updateSupplier(editingSupplier.id, { ...form });
    } else {
      addSupplier({ ...form });
    }
    setIsFormOpen(false);
    setForm(emptyForm);
    setEditingSupplier(null);
  };

  const handleDelete = () => {
    if (deletingSupplier) {
      deleteSupplier(deletingSupplier.id);
    }
    setIsDeleteOpen(false);
    setDeletingSupplier(null);
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Quản lý nhà cung cấp</h1>
          <p className="text-gray-500 mt-1">Theo dõi và quản lý các đối tác trong chuỗi cung ứng</p>
        </div>
        {canEdit && (
          <Button onClick={openCreateDialog} className="gap-2">
            <Plus className="w-4 h-4" />
            Thêm nhà cung cấp
          </Button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <Card className={typeFilter === 'all' ? 'border-green-500 border-2' : ''}>
          <CardContent className="p-4 cursor-pointer" onClick={() => setTypeFilter('all')}>
            <p className="text-sm text-gray-500">Tổng cộng</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{suppliersByType.all}</p>
          </CardContent>
        </Card>
        {typeOptions.map((opt) => (
          <Card key={opt.value} className={typeFilter === opt.value ? 'border-green-500 border-2' : ''}>
            <CardContent className="p-4 cursor-pointer" onClick={() => setTypeFilter(opt.value)}>
              <p className="text-sm text-gray-500">
                {opt.icon} {opt.label}
              </p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {suppliersByType[opt.value as keyof typeof suppliersByType]}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search */}
      <div className="mb-6 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Tìm kiếm theo tên hoặc địa điểm..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Suppliers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSuppliers.map((supplier) => (
          <Card key={supplier.id} className="hover:shadow-lg transition-shadow group relative">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{supplier.name}</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">{supplier.id}</p>
                  </div>
                </div>
                {canEdit && (
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => openEditDialog(supplier)}
                      className="p-1.5 bg-white rounded-lg shadow-md border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition-colors"
                      title="Chỉnh sửa"
                    >
                      <Pencil className="w-3.5 h-3.5 text-blue-600" />
                    </button>
                    <button
                      onClick={() => openDeleteDialog(supplier)}
                      className="p-1.5 bg-white rounded-lg shadow-md border border-gray-200 hover:bg-red-50 hover:border-red-300 transition-colors"
                      title="Xóa"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-red-600" />
                    </button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Badge
                  variant={
                    supplier.type === 'farm'
                      ? 'default'
                      : supplier.type === 'processor'
                        ? 'secondary'
                        : supplier.type === 'distributor'
                          ? 'outline'
                          : 'default'
                  }
                >
                  {typeOptions.find((t) => t.value === supplier.type)?.icon}{' '}
                  {typeOptions.find((t) => t.value === supplier.type)?.label}
                </Badge>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{supplier.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-700">{supplier.contact}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Star className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{supplier.rating}/5.0</span>
                  <span className="text-gray-500">- Đánh giá</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-start gap-2 mb-2">
                  <Award className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-700">Chứng nhận:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {supplier.certifications.map((cert, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-0.5 rounded bg-green-50 text-green-700 text-xs font-medium"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSuppliers.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy nhà cung cấp</h3>
          <p className="text-gray-500">Thử điều chỉnh bộ lọc hoặc tìm kiếm khác</p>
        </div>
      )}

      {/* Create / Edit Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingSupplier ? 'Chỉnh sửa nhà cung cấp' : 'Thêm nhà cung cấp mới'}</DialogTitle>
            <DialogDescription>
              {editingSupplier
                ? `Cập nhật thông tin cho ${editingSupplier.name}`
                : 'Điền thông tin đối tác mới trong chuỗi cung ứng'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div>
              <Label>Tên nhà cung cấp *</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="VD: Trang trại Hữu cơ Đà Lạt"
                className="mt-1.5"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Loại hình</Label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value as Supplier['type'] })}
                  className="mt-1.5 w-full rounded-md border border-input bg-input-background px-3 py-2 text-sm"
                >
                  {typeOptions.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.icon} {t.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label>Đánh giá</Label>
                <Input
                  type="number"
                  min={0}
                  max={5}
                  step={0.1}
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                  className="mt-1.5"
                />
              </div>
            </div>
            <div>
              <Label>Địa điểm *</Label>
              <Input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="VD: Đà Lạt, Lâm Đồng"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Liên hệ *</Label>
              <Input
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
                placeholder="VD: 0912-345-678"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Chứng nhận</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {certOptions.map((cert) => (
                  <button
                    key={cert}
                    type="button"
                    onClick={() => toggleCert(cert)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      form.certifications.includes(cert)
                        ? 'bg-green-100 text-green-800 border-green-300'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {form.certifications.includes(cert) ? '✓ ' : ''}
                    {cert}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsFormOpen(false)}>
              Hủy
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!form.name.trim() || !form.location.trim() || !form.contact.trim()}
            >
              {editingSupplier ? 'Cập nhật' : 'Thêm mới'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa nhà cung cấp</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn xóa nhà cung cấp <strong>{deletingSupplier?.name}</strong>? Hành động này không thể
              hoàn tác và có thể ảnh hưởng đến các sản phẩm liên quan.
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
