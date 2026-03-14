# Hướng dẫn Chạy Local & Deploy lên Server

## Thông tin server

| Mục | Giá trị |
|---|---|
| **cPanel URL** | https://host80.vietnix.vn:2083/ |
| **Username** | cuongli3 |
| **Password** | pb3NiGtXgS6NeHL8OgPZ |
| **Domain** | nongnghiep.tolacompany.name.vn |

---

## 🖥️ Chạy Local (Development)

### Cách 1: Click đúp file (dễ nhất)

> **Click đúp vào file `start-local.bat`**

File này sẽ tự động khởi động 4 server:

| App | Port | URL |
|---|---|---|
| Portal | 3000 | http://localhost:3000 |
| Product Traceability | 3001 | http://localhost:3001 |
| Smart Agriculture | 3002 | http://localhost:3002 |
| Farm Management | 3003 | http://localhost:3003 |

### Cách 2: Chạy thủ công

Mở 4 terminal riêng biệt và chạy:

```powershell
# Terminal 1 - Product Traceability
cd product-traceability
npx vite --port 3001

# Terminal 2 - Smart Agriculture
cd smart-agriculture
npx vite --port 3002

# Terminal 3 - Farm Management
cd farm-management
npx vite --port 3003

# Terminal 4 - Portal
cd portal
npx -y http-server -p 3000 -c-1
```

---

## 🚀 Deploy lên Server (Production)

### Cách 1: Click đúp file (dễ nhất)

> **Click đúp vào file `deploy.bat`**

File này sẽ tự động:
1. Build cả 3 project (product-traceability, smart-agriculture, farm-management)
2. Upload tất cả file lên server nongnghiep.tolacompany.name.vn
3. Xong! Truy cập https://nongnghiep.tolacompany.name.vn/

### Cách 2: Chạy thủ công

**Bước 1: Build**

```powershell
# Build product-traceability
cd product-traceability
npx vite build --base /product-traceability/

# Build smart-agriculture
cd ..\smart-agriculture
npx vite build --base /smart-agriculture/

# Build farm-management
cd ..\farm-management
npx vite build --base /farm-management/
```

**Bước 2: Upload**

```powershell
cd ..
node deploy-to-server.js
```

### Cách 3: Deploy thủ công qua cPanel File Manager

1. Truy cập https://host80.vietnix.vn:2083/ → đăng nhập
2. Mở **File Manager** → vào thư mục `nongnghiep.tolacompany.name.vn`
3. Click **Upload** → upload file `deploy.zip`
4. Chọn `deploy.zip` → click **Extract**
5. Đảm bảo `index.html` và `.htaccess` nằm trực tiếp ở thư mục gốc

---

## 📁 Cấu trúc dự án

```
CuongVH/
├── start-local.bat          ← Click đúp = chạy local
├── deploy.bat               ← Click đúp = build + deploy
├── deploy-to-server.js      ← Script upload lên server
├── portal/
│   └── index.html           ← Trang Portal chính
├── deploy/
│   └── .htaccess            ← Cấu hình routing Apache
├── product-traceability/    ← App Truy xuất nguồn gốc
├── smart-agriculture/       ← App Nông nghiệp thông minh
└── farm-management/         ← App Quản lý trang trại
```

---

## ❓ Xử lý lỗi thường gặp

| Lỗi | Nguyên nhân | Giải pháp |
|---|---|---|
| Trang trắng trên server | `.htaccess` chưa đúng hoặc Router thiếu `basename` | Chạy lại `deploy.bat` |
| CSS/JS 404 | Build thiếu `--base` | Dùng `deploy.bat` (đã có sẵn flag) |
| `Card is not defined` | Component thiếu import | Thêm import vào đầu file, rồi deploy lại |
| `npm install` lỗi | Thiếu `node_modules` | Chạy `npm install` trong thư mục app |
