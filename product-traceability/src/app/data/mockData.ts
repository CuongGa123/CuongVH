/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
export type UserRole = 'admin' | 'farm' | 'processor' | 'distributor' | 'retailer' | 'inspector';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  phone: string;
  organization: string;
  isActive: boolean;
  lastLogin: string;
}

export interface Supplier {
  id: string;
  name: string;
  type: 'farm' | 'processor' | 'distributor' | 'retailer';
  location: string;
  contact: string;
  certifications: string[];
  rating: number;
}

export interface SupplyChainStep {
  id: string;
  supplierId: string;
  supplierName: string;
  type: 'farm' | 'processor' | 'distributor' | 'retailer';
  location: string;
  date: string;
  status: 'completed' | 'in-progress' | 'pending';
  notes: string;
  temperature?: string;
  humidity?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  origin: string;
  harvestDate: string;
  status: 'in-transit' | 'in-stock' | 'delivered' | 'processing';
  currentLocation: string;
  qrCode: string;
  batchNumber: string;
  quantity: number;
  unit: string;
  supplyChain: SupplyChainStep[];
  image?: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  target: string;
  timestamp: string;
  details: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: string;
  read: boolean;
  forRoles: UserRole[];
}

// ========== USERS ==========
export const users: User[] = [
  {
    id: 'USR001',
    name: 'Nguyễn Văn Admin',
    email: 'admin@agrotrace.vn',
    role: 'admin',
    avatar: 'NA',
    phone: '0901-000-001',
    organization: 'AgroTrace Việt Nam',
    isActive: true,
    lastLogin: '2026-03-14 08:30',
  },
  {
    id: 'USR002',
    name: 'Trần Thị Lan',
    email: 'lan.tran@dalat-farm.vn',
    role: 'farm',
    avatar: 'TL',
    phone: '0912-345-678',
    organization: 'Trang trại Hữu cơ Đà Lạt',
    isActive: true,
    lastLogin: '2026-03-14 07:15',
  },
  {
    id: 'USR003',
    name: 'Lê Minh Tuấn',
    email: 'tuan.le@foodprocessing.vn',
    role: 'processor',
    avatar: 'LT',
    phone: '0923-456-789',
    organization: 'Nhà máy chế biến Thực phẩm Sạch',
    isActive: true,
    lastLogin: '2026-03-14 09:00',
  },
  {
    id: 'USR004',
    name: 'Phạm Quốc Hưng',
    email: 'hung.pham@logistics.vn',
    role: 'distributor',
    avatar: 'PH',
    phone: '0934-567-890',
    organization: 'Công ty Phân phối Nông sản',
    isActive: true,
    lastLogin: '2026-03-13 16:45',
  },
  {
    id: 'USR005',
    name: 'Ngô Thùy Dung',
    email: 'dung.ngo@safemart.vn',
    role: 'retailer',
    avatar: 'ND',
    phone: '0945-678-901',
    organization: 'Siêu thị Thực phẩm An Toàn',
    isActive: true,
    lastLogin: '2026-03-14 10:20',
  },
  {
    id: 'USR006',
    name: 'Hoàng Anh Kiệt',
    email: 'kiet.hoang@inspectors.gov.vn',
    role: 'inspector',
    avatar: 'HK',
    phone: '0956-789-012',
    organization: 'Cục Quản lý Chất lượng Nông sản',
    isActive: true,
    lastLogin: '2026-03-14 08:00',
  },
  {
    id: 'USR007',
    name: 'Vũ Thị Mai',
    email: 'mai.vu@mocchau-farm.vn',
    role: 'farm',
    avatar: 'VM',
    phone: '0967-890-123',
    organization: 'Trang trại Rau Sạch Mộc Châu',
    isActive: true,
    lastLogin: '2026-03-13 14:30',
  },
  {
    id: 'USR008',
    name: 'Đỗ Văn Bình',
    email: 'binh.do@agrotrace.vn',
    role: 'admin',
    avatar: 'DB',
    phone: '0978-901-234',
    organization: 'AgroTrace Việt Nam',
    isActive: false,
    lastLogin: '2026-03-10 11:00',
  },
];

// ========== SUPPLIERS ==========
export const suppliers: Supplier[] = [
  {
    id: 'SUP001',
    name: 'Trang trại Hữu cơ Đà Lạt',
    type: 'farm',
    location: 'Đà Lạt, Lâm Đồng',
    contact: '0912-345-678',
    certifications: ['VietGAP', 'Organic', 'GlobalGAP'],
    rating: 4.8,
  },
  {
    id: 'SUP002',
    name: 'Nhà máy chế biến Thực phẩm Sạch',
    type: 'processor',
    location: 'Bình Dương',
    contact: '0923-456-789',
    certifications: ['ISO 22000', 'HACCP'],
    rating: 4.6,
  },
  {
    id: 'SUP003',
    name: 'Công ty Phân phối Nông sản',
    type: 'distributor',
    location: 'TP. Hồ Chí Minh',
    contact: '0934-567-890',
    certifications: ['ISO 9001'],
    rating: 4.5,
  },
  {
    id: 'SUP004',
    name: 'Siêu thị Thực phẩm An Toàn',
    type: 'retailer',
    location: 'Hà Nội',
    contact: '0945-678-901',
    certifications: ['Food Safety'],
    rating: 4.7,
  },
  {
    id: 'SUP005',
    name: 'Trang trại Rau Sạch Mộc Châu',
    type: 'farm',
    location: 'Mộc Châu, Sơn La',
    contact: '0956-789-012',
    certifications: ['VietGAP', 'Organic'],
    rating: 4.9,
  },
];

// ========== PRODUCTS ==========
export const products: Product[] = [
  {
    id: 'PROD001',
    name: 'Cà chua bi hữu cơ',
    category: 'Rau củ quả',
    origin: 'Đà Lạt, Lâm Đồng',
    harvestDate: '2026-03-10',
    status: 'in-transit',
    currentLocation: 'Kho Bình Dương',
    qrCode: 'QR001-TOMATO-2026',
    batchNumber: 'BATCH-2026-001',
    quantity: 500,
    unit: 'kg',
    supplyChain: [
      {
        id: 'SC001-1',
        supplierId: 'SUP001',
        supplierName: 'Trang trại Hữu cơ Đà Lạt',
        type: 'farm',
        location: 'Đà Lạt, Lâm Đồng',
        date: '2026-03-10',
        status: 'completed',
        notes: 'Thu hoạch cà chua bi hữu cơ, chất lượng AAA',
        temperature: '15-18°C',
        humidity: '65%',
      },
      {
        id: 'SC001-2',
        supplierId: 'SUP002',
        supplierName: 'Nhà máy chế biến Thực phẩm Sạch',
        type: 'processor',
        location: 'Bình Dương',
        date: '2026-03-11',
        status: 'in-progress',
        notes: 'Phân loại, đóng gói theo tiêu chuẩn xuất khẩu',
        temperature: '12-15°C',
        humidity: '60%',
      },
      {
        id: 'SC001-3',
        supplierId: 'SUP003',
        supplierName: 'Công ty Phân phối Nông sản',
        type: 'distributor',
        location: 'TP. Hồ Chí Minh',
        date: '2026-03-13',
        status: 'pending',
        notes: 'Vận chuyển đến các siêu thị',
        temperature: '10-15°C',
      },
    ],
  },
  {
    id: 'PROD002',
    name: 'Xà lách xoong hữu cơ',
    category: 'Rau củ quả',
    origin: 'Mộc Châu, Sơn La',
    harvestDate: '2026-03-12',
    status: 'in-stock',
    currentLocation: 'Kho TP.HCM',
    qrCode: 'QR002-LETTUCE-2026',
    batchNumber: 'BATCH-2026-002',
    quantity: 300,
    unit: 'kg',
    supplyChain: [
      {
        id: 'SC002-1',
        supplierId: 'SUP005',
        supplierName: 'Trang trại Rau Sạch Mộc Châu',
        type: 'farm',
        location: 'Mộc Châu, Sơn La',
        date: '2026-03-12',
        status: 'completed',
        notes: 'Thu hoạch xà lách xoong hữu cơ',
        temperature: '10-12°C',
        humidity: '70%',
      },
      {
        id: 'SC002-2',
        supplierId: 'SUP003',
        supplierName: 'Công ty Phân phối Nông sản',
        type: 'distributor',
        location: 'TP. Hồ Chí Minh',
        date: '2026-03-13',
        status: 'completed',
        notes: 'Nhập kho, bảo quản lạnh',
        temperature: '8-10°C',
        humidity: '65%',
      },
    ],
  },
  {
    id: 'PROD003',
    name: 'Dâu tây Đà Lạt',
    category: 'Trái cây',
    origin: 'Đà Lạt, Lâm Đồng',
    harvestDate: '2026-03-13',
    status: 'delivered',
    currentLocation: 'Siêu thị Hà Nội',
    qrCode: 'QR003-STRAWBERRY-2026',
    batchNumber: 'BATCH-2026-003',
    quantity: 200,
    unit: 'kg',
    supplyChain: [
      {
        id: 'SC003-1',
        supplierId: 'SUP001',
        supplierName: 'Trang trại Hữu cơ Đà Lạt',
        type: 'farm',
        location: 'Đà Lạt, Lâm Đồng',
        date: '2026-03-13',
        status: 'completed',
        notes: 'Thu hoạch dâu tây loại 1',
        temperature: '15-18°C',
        humidity: '65%',
      },
      {
        id: 'SC003-2',
        supplierId: 'SUP002',
        supplierName: 'Nhà máy chế biến Thực phẩm Sạch',
        type: 'processor',
        location: 'Bình Dương',
        date: '2026-03-13',
        status: 'completed',
        notes: 'Phân loại và đóng gói',
        temperature: '10-12°C',
        humidity: '60%',
      },
      {
        id: 'SC003-3',
        supplierId: 'SUP003',
        supplierName: 'Công ty Phân phối Nông sản',
        type: 'distributor',
        location: 'TP. Hồ Chí Minh',
        date: '2026-03-13',
        status: 'completed',
        notes: 'Vận chuyển nhanh bằng xe lạnh',
        temperature: '8-10°C',
      },
      {
        id: 'SC003-4',
        supplierId: 'SUP004',
        supplierName: 'Siêu thị Thực phẩm An Toàn',
        type: 'retailer',
        location: 'Hà Nội',
        date: '2026-03-14',
        status: 'completed',
        notes: 'Đã lên kệ bán',
        temperature: '6-8°C',
      },
    ],
  },
  {
    id: 'PROD004',
    name: 'Cải xanh hữu cơ',
    category: 'Rau củ quả',
    origin: 'Mộc Châu, Sơn La',
    harvestDate: '2026-03-11',
    status: 'processing',
    currentLocation: 'Nhà máy Bình Dương',
    qrCode: 'QR004-CABBAGE-2026',
    batchNumber: 'BATCH-2026-004',
    quantity: 400,
    unit: 'kg',
    supplyChain: [
      {
        id: 'SC004-1',
        supplierId: 'SUP005',
        supplierName: 'Trang trại Rau Sạch Mộc Châu',
        type: 'farm',
        location: 'Mộc Châu, Sơn La',
        date: '2026-03-11',
        status: 'completed',
        notes: 'Thu hoạch cải xanh hữu cơ',
        temperature: '12-15°C',
        humidity: '70%',
      },
      {
        id: 'SC004-2',
        supplierId: 'SUP002',
        supplierName: 'Nhà máy chế biến Thực phẩm Sạch',
        type: 'processor',
        location: 'Bình Dương',
        date: '2026-03-12',
        status: 'in-progress',
        notes: 'Đang phân loại và vệ sinh sơ chế',
        temperature: '10-12°C',
        humidity: '65%',
      },
    ],
  },
  {
    id: 'PROD005',
    name: 'Măng tây xanh',
    category: 'Rau củ quả',
    origin: 'Đà Lạt, Lâm Đồng',
    harvestDate: '2026-03-14',
    status: 'in-stock',
    currentLocation: 'Kho Bình Dương',
    qrCode: 'QR005-ASPARAGUS-2026',
    batchNumber: 'BATCH-2026-005',
    quantity: 150,
    unit: 'kg',
    supplyChain: [
      {
        id: 'SC005-1',
        supplierId: 'SUP001',
        supplierName: 'Trang trại Hữu cơ Đà Lạt',
        type: 'farm',
        location: 'Đà Lạt, Lâm Đồng',
        date: '2026-03-14',
        status: 'completed',
        notes: 'Thu hoạch măng tây xanh tươi',
        temperature: '16-18°C',
        humidity: '65%',
      },
      {
        id: 'SC005-2',
        supplierId: 'SUP002',
        supplierName: 'Nhà máy chế biến Thực phẩm Sạch',
        type: 'processor',
        location: 'Bình Dương',
        date: '2026-03-14',
        status: 'completed',
        notes: 'Đóng gói và bảo quản lạnh',
        temperature: '12-14°C',
        humidity: '60%',
      },
    ],
  },
];

// ========== ACTIVITY LOGS ==========
export const activityLogs: ActivityLog[] = [
  {
    id: 'LOG001',
    userId: 'USR002',
    userName: 'Trần Thị Lan',
    userRole: 'farm',
    action: 'Tạo lô hàng mới',
    target: 'BATCH-2026-005 - Măng tây xanh',
    timestamp: '2026-03-14 07:30',
    details: 'Tạo lô hàng 150kg măng tây xanh từ Đà Lạt',
  },
  {
    id: 'LOG002',
    userId: 'USR003',
    userName: 'Lê Minh Tuấn',
    userRole: 'processor',
    action: 'Cập nhật trạng thái chế biến',
    target: 'BATCH-2026-004 - Cải xanh hữu cơ',
    timestamp: '2026-03-14 08:15',
    details: 'Bắt đầu phân loại và vệ sinh sơ chế 400kg cải xanh',
  },
  {
    id: 'LOG003',
    userId: 'USR004',
    userName: 'Phạm Quốc Hưng',
    userRole: 'distributor',
    action: 'Xác nhận vận chuyển',
    target: 'BATCH-2026-003 - Dâu tây Đà Lạt',
    timestamp: '2026-03-13 14:00',
    details: 'Hoàn thành vận chuyển 200kg dâu tây đến Hà Nội bằng xe lạnh',
  },
  {
    id: 'LOG004',
    userId: 'USR005',
    userName: 'Ngô Thùy Dung',
    userRole: 'retailer',
    action: 'Nhận hàng',
    target: 'BATCH-2026-003 - Dâu tây Đà Lạt',
    timestamp: '2026-03-14 06:00',
    details: 'Tiếp nhận và lên kệ 200kg dâu tây tại siêu thị Hà Nội',
  },
  {
    id: 'LOG005',
    userId: 'USR006',
    userName: 'Hoàng Anh Kiệt',
    userRole: 'inspector',
    action: 'Kiểm tra chất lượng',
    target: 'BATCH-2026-001 - Cà chua bi hữu cơ',
    timestamp: '2026-03-13 10:30',
    details: 'Kiểm tra mẫu cà chua bi tại kho Bình Dương - Đạt tiêu chuẩn VietGAP',
  },
  {
    id: 'LOG006',
    userId: 'USR001',
    userName: 'Nguyễn Văn Admin',
    userRole: 'admin',
    action: 'Cập nhật nhà cung cấp',
    target: 'SUP001 - Trang trại Hữu cơ Đà Lạt',
    timestamp: '2026-03-13 09:00',
    details: 'Gia hạn chứng nhận GlobalGAP đến 2028',
  },
  {
    id: 'LOG007',
    userId: 'USR007',
    userName: 'Vũ Thị Mai',
    userRole: 'farm',
    action: 'Thu hoạch',
    target: 'BATCH-2026-002 - Xà lách xoong hữu cơ',
    timestamp: '2026-03-12 06:00',
    details: 'Thu hoạch 300kg xà lách xoong hữu cơ tại Mộc Châu',
  },
  {
    id: 'LOG008',
    userId: 'USR006',
    userName: 'Hoàng Anh Kiệt',
    userRole: 'inspector',
    action: 'Cấp chứng nhận',
    target: 'SUP005 - Trang trại Rau Sạch Mộc Châu',
    timestamp: '2026-03-12 15:00',
    details: 'Cấp chứng nhận VietGAP cho trang trại sau khi kiểm tra đạt 98/100 điểm',
  },
  {
    id: 'LOG009',
    userId: 'USR003',
    userName: 'Lê Minh Tuấn',
    userRole: 'processor',
    action: 'Hoàn thành đóng gói',
    target: 'BATCH-2026-005 - Măng tây xanh',
    timestamp: '2026-03-14 11:00',
    details: 'Hoàn thành đóng gói 150kg măng tây, sẵn sàng vận chuyển',
  },
  {
    id: 'LOG010',
    userId: 'USR004',
    userName: 'Phạm Quốc Hưng',
    userRole: 'distributor',
    action: 'Bắt đầu vận chuyển',
    target: 'BATCH-2026-001 - Cà chua bi hữu cơ',
    timestamp: '2026-03-13 08:00',
    details: 'Khởi hành vận chuyển 500kg cà chua từ Bình Dương đến TP.HCM',
  },
];

// ========== NOTIFICATIONS ==========
export const notifications: Notification[] = [
  {
    id: 'NOTIF001',
    title: 'Lô hàng mới tạo',
    message: 'Lô hàng BATCH-2026-005 (Măng tây xanh) đã được tạo bởi Trang trại Đà Lạt',
    type: 'info',
    timestamp: '2026-03-14 07:30',
    read: false,
    forRoles: ['admin', 'processor', 'inspector'],
  },
  {
    id: 'NOTIF002',
    title: 'Cảnh báo nhiệt độ',
    message: 'Nhiệt độ kho Bình Dương tăng lên 18°C, vượt ngưỡng cho cà chua bi',
    type: 'warning',
    timestamp: '2026-03-14 09:15',
    read: false,
    forRoles: ['admin', 'processor', 'distributor', 'inspector'],
  },
  {
    id: 'NOTIF003',
    title: 'Giao hàng thành công',
    message: 'Dâu tây Đà Lạt (BATCH-2026-003) đã giao thành công đến Siêu thị Hà Nội',
    type: 'success',
    timestamp: '2026-03-14 06:00',
    read: true,
    forRoles: ['admin', 'farm', 'distributor', 'retailer'],
  },
  {
    id: 'NOTIF004',
    title: 'Chứng nhận sắp hết hạn',
    message: 'Chứng nhận ISO 22000 của Nhà máy chế biến Thực phẩm Sạch sẽ hết hạn sau 30 ngày',
    type: 'warning',
    timestamp: '2026-03-13 08:00',
    read: false,
    forRoles: ['admin', 'processor', 'inspector'],
  },
  {
    id: 'NOTIF005',
    title: 'Kiểm tra đạt tiêu chuẩn',
    message: 'Lô cà chua bi BATCH-2026-001 đã vượt qua kiểm tra chất lượng VietGAP',
    type: 'success',
    timestamp: '2026-03-13 10:45',
    read: true,
    forRoles: ['admin', 'farm', 'inspector'],
  },
];

// ========== STATS ==========
export const stats = {
  totalProducts: 1245,
  activeSuppliers: 48,
  inTransit: 156,
  delivered: 892,
  traceabilityRate: 98.5,
};

// ========== ROLE LABELS ==========
export const roleLabels: Record<UserRole, string> = {
  admin: 'Quản trị viên',
  farm: 'Nông trại',
  processor: 'Chế biến',
  distributor: 'Phân phối',
  retailer: 'Bán lẻ',
  inspector: 'Thanh tra',
};

export const roleColors: Record<UserRole, string> = {
  admin: 'bg-red-100 text-red-800',
  farm: 'bg-green-100 text-green-800',
  processor: 'bg-blue-100 text-blue-800',
  distributor: 'bg-orange-100 text-orange-800',
  retailer: 'bg-purple-100 text-purple-800',
  inspector: 'bg-yellow-100 text-yellow-800',
};

export const roleIcons: Record<UserRole, string> = {
  admin: '👑',
  farm: '🌱',
  processor: '🏭',
  distributor: '🚚',
  retailer: '🏪',
  inspector: '🔍',
};
