/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from 'react';
import { Link } from 'react-router';
import { Search, Package, ChevronRight, Plus, Pencil, Trash2, X } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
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
import type { Product } from '../data/mockData';

const statusOptions = [
  { value: 'in-transit', label: 'Đang vận chuyển' },
  { value: 'in-stock', label: 'Trong kho' },
  { value: 'delivered', label: 'Đã giao' },
  { value: 'processing', label: 'Đang xử lý' },
];

const categoryOptions = ['Rau củ quả', 'Trái cây', 'Ngũ cốc', 'Chế biến'];

const emptyForm = {
  name: '',
  category: 'Rau củ quả',
  origin: '',
  harvestDate: '',
  status: 'in-stock' as Product['status'],
  currentLocation: '',
  batchNumber: '',
  quantity: 0,
  unit: 'kg',
};

export function Products() {
  const { products, addProduct, updateProduct, deleteProduct } = useData();
  const { currentUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Dialog states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm);

  const canEdit = currentUser?.role === 'admin' || currentUser?.role === 'farm' || currentUser?.role === 'processor';

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.batchNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.origin.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || product.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openCreateDialog = () => {
    setEditingProduct(null);
    setForm(emptyForm);
    setIsFormOpen(true);
  };

  const openEditDialog = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingProduct(product);
    setForm({
      name: product.name,
      category: product.category,
      origin: product.origin,
      harvestDate: product.harvestDate,
      status: product.status,
      currentLocation: product.currentLocation,
      batchNumber: product.batchNumber,
      quantity: product.quantity,
      unit: product.unit,
    });
    setIsFormOpen(true);
  };

  const openDeleteDialog = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDeletingProduct(product);
    setIsDeleteOpen(true);
  };

  const handleSubmit = () => {
    if (!form.name.trim() || !form.origin.trim() || !form.batchNumber.trim()) return;
    if (editingProduct) {
      updateProduct(editingProduct.id, { ...form });
    } else {
      addProduct({ ...form });
    }
    setIsFormOpen(false);
    setForm(emptyForm);
    setEditingProduct(null);
  };

  const handleDelete = () => {
    if (deletingProduct) {
      deleteProduct(deletingProduct.id);
    }
    setIsDeleteOpen(false);
    setDeletingProduct(null);
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Quản lý sản phẩm</h1>
          <p className="text-gray-500 mt-1">Theo dõi và quản lý tất cả sản phẩm nông sản</p>
        </div>
        {canEdit && (
          <Button onClick={openCreateDialog} className="gap-2">
            <Plus className="w-4 h-4" />
            Thêm sản phẩm
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Tìm kiếm sản phẩm, mã batch, nguồn gốc..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant={statusFilter === 'all' ? 'default' : 'outline'} onClick={() => setStatusFilter('all')}>
            Tất cả ({products.length})
          </Button>
          {statusOptions.map((opt) => (
            <Button
              key={opt.value}
              variant={statusFilter === opt.value ? 'default' : 'outline'}
              onClick={() => setStatusFilter(opt.value)}
            >
              {opt.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <Link key={product.id} to={`/products/${product.id}`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full group relative">
              <CardContent className="p-6">
                {canEdit && (
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 z-10">
                    <button
                      onClick={(e) => openEditDialog(product, e)}
                      className="p-1.5 bg-white rounded-lg shadow-md border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition-colors"
                      title="Chỉnh sửa"
                    >
                      <Pencil className="w-3.5 h-3.5 text-blue-600" />
                    </button>
                    <button
                      onClick={(e) => openDeleteDialog(product, e)}
                      className="p-1.5 bg-white rounded-lg shadow-md border border-gray-200 hover:bg-red-50 hover:border-red-300 transition-colors"
                      title="Xóa"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-red-600" />
                    </button>
                  </div>
                )}

                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-green-600" />
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      product.status === 'delivered'
                        ? 'bg-green-100 text-green-800'
                        : product.status === 'in-transit'
                          ? 'bg-blue-100 text-blue-800'
                          : product.status === 'in-stock'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {product.status === 'delivered'
                      ? 'Đã giao'
                      : product.status === 'in-transit'
                        ? 'Vận chuyển'
                        : product.status === 'in-stock'
                          ? 'Trong kho'
                          : 'Xử lý'}
                  </span>
                </div>

                <h3 className="font-bold text-lg text-gray-900 mb-2">{product.name}</h3>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Mã batch:</span>
                    <span className="font-mono text-gray-900">{product.batchNumber}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Nguồn gốc:</span>
                    <span className="text-gray-900">{product.origin}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Thu hoạch:</span>
                    <span className="text-gray-900">{product.harvestDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Số lượng:</span>
                    <span className="text-gray-900 font-medium">
                      {product.quantity} {product.unit}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Vị trí hiện tại:</span>
                    <span className="text-green-600 font-medium">{product.currentLocation}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm text-gray-500">{product.supplyChain.length} bước trong chuỗi</span>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy sản phẩm</h3>
          <p className="text-gray-500">Thử điều chỉnh bộ lọc hoặc tìm kiếm khác</p>
        </div>
      )}

      {/* Create / Edit Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingProduct ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}</DialogTitle>
            <DialogDescription>
              {editingProduct
                ? `Cập nhật thông tin cho ${editingProduct.name}`
                : 'Điền thông tin sản phẩm nông sản mới'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label>Tên sản phẩm *</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="VD: Cà chua bi hữu cơ"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Danh mục</Label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-input bg-input-background px-3 py-2 text-sm"
                >
                  {categoryOptions.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <Label>Trạng thái</Label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as Product['status'] })}
                  className="mt-1.5 w-full rounded-md border border-input bg-input-background px-3 py-2 text-sm"
                >
                  {statusOptions.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
              <div className="col-span-2">
                <Label>Nguồn gốc *</Label>
                <Input
                  value={form.origin}
                  onChange={(e) => setForm({ ...form, origin: e.target.value })}
                  placeholder="VD: Đà Lạt, Lâm Đồng"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Ngày thu hoạch</Label>
                <Input
                  type="date"
                  value={form.harvestDate}
                  onChange={(e) => setForm({ ...form, harvestDate: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Mã batch *</Label>
                <Input
                  value={form.batchNumber}
                  onChange={(e) => setForm({ ...form, batchNumber: e.target.value })}
                  placeholder="VD: BATCH-2026-006"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Số lượng</Label>
                <Input
                  type="number"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Đơn vị</Label>
                <select
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-input bg-input-background px-3 py-2 text-sm"
                >
                  <option value="kg">kg</option>
                  <option value="tấn">tấn</option>
                  <option value="thùng">thùng</option>
                  <option value="hộp">hộp</option>
                </select>
              </div>
              <div className="col-span-2">
                <Label>Vị trí hiện tại</Label>
                <Input
                  value={form.currentLocation}
                  onChange={(e) => setForm({ ...form, currentLocation: e.target.value })}
                  placeholder="VD: Kho Bình Dương"
                  className="mt-1.5"
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsFormOpen(false)}>
              Hủy
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!form.name.trim() || !form.origin.trim() || !form.batchNumber.trim()}
            >
              {editingProduct ? 'Cập nhật' : 'Thêm mới'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa sản phẩm</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn xóa sản phẩm <strong>{deletingProduct?.name}</strong> (
              {deletingProduct?.batchNumber})? Hành động này không thể hoàn tác.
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
