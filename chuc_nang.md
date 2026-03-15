# CÔNG TY TNHH TOLATECH

# TỔNG HỢP CHỨC NĂNG 3 PHẦN MỀM NÔNG NGHIỆP

> **Bản quyền © 2026 CÔNG TY TNHH TOLATECH.** Tất cả các quyền được bảo lưu.

---

## 1. 🔍 PRODUCT TRACEABILITY (Truy Xuất Nguồn Gốc Nông Sản)

### Vai trò
Hệ thống **truy xuất nguồn gốc** sản phẩm nông sản trong toàn bộ chuỗi cung ứng, từ trang trại → chế biến → phân phối → bán lẻ. Cho phép người tiêu dùng và các bên liên quan tra cứu lịch sử, nguồn gốc sản phẩm qua mã QR/batch.

### Các vai trò người dùng (6 roles)

| Vai trò | Mô tả | Quyền hạn |
|---------|-------|-----------|
| **Admin** | Quản trị viên hệ thống | Toàn quyền: CRUD sản phẩm, nhà cung cấp, quản lý user, xem báo cáo |
| **Farm** (Trang trại) | Người sản xuất | Tạo lô thu hoạch, CRUD sản phẩm, theo dõi lô hàng |
| **Processor** (Chế biến) | Nhà máy chế biến | CRUD sản phẩm, theo dõi quy trình chế biến/đóng gói |
| **Distributor** (Phân phối) | Đơn vị vận chuyển | Xem thông tin, theo dõi vận chuyển & logistics |
| **Retailer** (Bán lẻ) | Cửa hàng bán lẻ | Xem thông tin, quản lý hàng nhận, truy xuất nguồn gốc |
| **Inspector** (Thanh tra) | Giám sát chất lượng | Xem tất cả, CRUD nhà cung cấp, giám sát chuỗi cung ứng |

### Danh sách chức năng

| # | Trang | Chức năng chính |
|---|-------|-----------------|
| 1 | **Dashboard** | Tổng quan hệ thống theo role (thống kê, biểu đồ sản lượng/tháng, phân loại sản phẩm, hoạt động gần đây) |
| 2 | **Products** (Sản phẩm) | CRUD sản phẩm nông sản: tên, danh mục (Rau củ quả/Trái cây/Ngũ cốc/Chế biến), nguồn gốc, ngày thu hoạch, trạng thái, mã batch, số lượng, vị trí. Tìm kiếm & lọc theo trạng thái |
| 3 | **Product Detail** | Xem chi tiết sản phẩm và chuỗi cung ứng (supply chain) |
| 4 | **Trace** (Truy xuất) | Tra cứu sản phẩm bằng mã QR hoặc mã batch → hiển thị thông tin xác thực, hành trình sản phẩm qua các bước (trang trại → chế biến → phân phối → bán lẻ) |
| 5 | **Suppliers** (Nhà cung cấp) | CRUD nhà cung cấp: tên, loại hình (Trang trại/Chế biến/Phân phối/Bán lẻ), địa điểm, liên hệ, chứng nhận (VietGAP, Organic, GlobalGAP, ISO 22000, HACCP...), đánh giá |
| 6 | **Reports** (Báo cáo) | Biểu đồ: sản lượng theo tháng, hiệu suất giao hàng, hiệu suất nhà cung cấp, phân bố danh mục. Thẻ KPI: sản phẩm/tháng, tỷ lệ giao đúng hạn, TB thời gian giao, mức độ hài lòng |
| 7 | **Activity Log** | Nhật ký hoạt động hệ thống |
| 8 | **Users** (Người dùng) | Quản lý tài khoản người dùng |
| 9 | **Settings** (Cài đặt) | Cấu hình hệ thống |

### Luồng quy trình chính

```
Trang trại (Farm)          Chế biến (Processor)       Phân phối (Distributor)    Bán lẻ (Retailer)
     │                          │                          │                        │
     ▼                          ▼                          ▼                        ▼
 Tạo lô thu hoạch ──────► Tiếp nhận & chế biến ──────► Vận chuyển ──────────► Nhận hàng
 (ghi nhận nguồn gốc,     (đóng gói, dán mã QR)      (theo dõi GPS,           (xác nhận,
  ngày thu hoạch,                                       cập nhật trạng thái)     bán ra)
  vị trí trang trại)
     │                          │                          │                        │
     └──────────────────────────┴──────────────────────────┴────────────────────────┘
                                         │
                                         ▼
                              Người tiêu dùng quét QR
                              → Xem toàn bộ hành trình
                              → Xác thực nguồn gốc
```

---

## 2. 🌱 SMART AGRICULTURE (Nông Nghiệp Thông Minh / IoT)

### Vai trò
Hệ thống **giám sát và điều khiển tự động hóa** nông nghiệp dựa trên dữ liệu cảm biến IoT, vệ tinh và drone. Hỗ trợ ra quyết định canh tác dựa trên dữ liệu thời gian thực.

### Các vai trò người dùng (4 roles)

| Vai trò | Mô tả | Quyền hạn |
|---------|-------|-----------|
| **Admin** (Quản trị viên) | Quản trị hệ thống | Toàn quyền quản lý hệ thống IoT, cấu hình cảm biến, người dùng |
| **Engineer** (Kỹ sư nông nghiệp) | Chuyên gia canh tác | Giám sát cây trồng, phân tích dữ liệu đất, nước, thời tiết |
| **IoT Tech** (Kỹ thuật viên IoT) | Kỹ thuật thiết bị | Quản lý thiết bị cảm biến, bảo trì hệ thống tự động hóa |
| **Zone Manager** (Quản lý vùng) | Quản lý khu vực | Giám sát vùng canh tác, xem bản đồ GIS, báo cáo khu vực |

### Danh sách chức năng

| # | Trang | Chức năng chính |
|---|-------|-----------------|
| 1 | **Login** | Đăng nhập hệ thống: chọn vai trò hoặc đăng nhập bằng tài khoản. Hiển thị 4 vai trò demo với mô tả chi tiết |
| 2 | **Dashboard** | Tổng quan: cảm biến hoạt động, nhiệt độ TB, khu tưới hoạt động, tổng diện tích. Thời tiết (nhiệt độ, độ ẩm, lượng mưa, gió, bức xạ mặt trời). Biểu đồ độ ẩm đất, NDVI, phân bố sức khỏe cây trồng. Trạng thái cảm biến với cảnh báo |
| 3 | **Field Monitoring** (Giám sát thực địa) | Chọn cảm biến → xem chi tiết: **Tổng quan** (độ ẩm đất, pH, nhiệt độ đất, biểu đồ xu hướng 7 ngày, vị trí GPS), **Dinh dưỡng** (N-P-K với ngưỡng tối ưu, khuyến nghị bón phân), **Lịch sử** (biểu đồ đo lường), **Thời tiết** (điều kiện hiện tại, ảnh hưởng đến canh tác) |
| 4 | **Automation Control** (Điều khiển tự động) | Quản lý khu vực tưới tiêu (bật/tắt, chế độ tự động, lên lịch). Cài đặt ngưỡng tự động (độ ẩm, pH, nitơ) bằng slider. Lịch trình bón phân tự động (N-P-K). Nhật ký hoạt động |
| 5 | **GIS Mapping** (Bản đồ GIS & NDVI) | Bản đồ thực địa 3 lớp (vệ tinh, NDVI, cảm biến). Chi tiết vùng canh tác (tên, loại cây, diện tích, NDVI, sức khỏe, khuyến nghị). Phân tích NDVI, so sánh vùng, theo dõi thời gian. Xuất dữ liệu GIS |

### Các chỉ số giám sát

| Loại | Chỉ số | Ngưỡng tối ưu |
|------|--------|----------------|
| Đất | Độ ẩm | 40-70% |
| Đất | pH | 6.0-7.5 |
| Đất | Nhiệt độ | ≤35°C |
| Dinh dưỡng | Nitơ (N) | 35-60 mg/kg |
| Dinh dưỡng | Phốt pho (P) | 15-30 mg/kg |
| Dinh dưỡng | Kali (K) | 150-200 mg/kg |
| Cây trồng | NDVI | ≥0.70: Xuất sắc, ≥0.60: Tốt, ≥0.50: TB, <0.50: Kém |

### Luồng quy trình chính

```
  Cảm biến IoT (đất)              Trạm thời tiết              Vệ tinh / Drone
  ├─ Độ ẩm, pH, nhiệt độ          ├─ Nhiệt độ, gió            ├─ Ảnh viễn thám
  ├─ N, P, K                       ├─ Lượng mưa                ├─ Chỉ số NDVI
  └─ Tọa độ GPS                    └─ Bức xạ mặt trời         └─ Phân loại sức khỏe
         │                                │                            │
         └────────────────┬───────────────┘                            │
                          ▼                                            ▼
                   Dashboard tổng quan ◄──────────────────── Bản đồ GIS & NDVI
                          │
              ┌───────────┼───────────┐
              ▼           ▼           ▼
      Giám sát thực   Cảnh báo    Khuyến nghị
      địa (realtime)  tự động     bón phân/tưới
              │                       │
              ▼                       ▼
      Điều khiển tự động hóa
      ├─ Tự động tưới khi độ ẩm < ngưỡng
      ├─ Tự động bón phân khi N/P/K thấp
      └─ Dừng tưới khi đạt ngưỡng max
```

---

## 3. 🚜 FARM MANAGEMENT (Quản Lý Trang Trại)

### Vai trò
Hệ thống **quản lý vận hành trang trại** toàn diện: ghi chép sản xuất, quản lý vật tư, tài chính, kế hoạch mùa vụ, nhân sự và quy trình làm việc. Đáp ứng tiêu chuẩn VietGAP/GlobalGAP.

### Danh sách chức năng

| # | Trang | Chức năng chính |
|---|-------|-----------------|
| 1 | **Login** | Đăng nhập hệ thống |
| 2 | **Dashboard** | Tổng quan: doanh thu (328M₫), diện tích canh tác (15.5 ha), tồn kho (234 mặt hàng), cảnh báo (3 vấn đề). Biểu đồ doanh thu & chi phí 6 tháng, năng suất kg/tuần. Hoạt động gần đây |
| 3 | **Production Log** (Nhật ký sản xuất) | CRUD hoạt động canh tác: ngày, loại (Làm đất/Xuống giống/Bón phân/Tưới nước/Phun thuốc/Thu hoạch), cây trồng, khu vực, số lượng, nhân công, chi phí, trạng thái, ghi chú. Tìm kiếm & lọc. Đạt chuẩn truy xuất nguồn gốc VietGAP/GlobalGAP |
| 4 | **Inventory** (Kho vật tư) | Quản lý tồn kho vật tư nông nghiệp |
| 5 | **Finance** (Tài chính) | Quản lý thu chi, doanh thu, chi phí trang trại |
| 6 | **Season Planning** (Kế hoạch mùa vụ) | Lập kế hoạch canh tác theo mùa/vụ |
| 7 | **User Management** (Quản lý người dùng) | Quản lý tài khoản & phân quyền |
| 8 | **Workflow Management** (Quản lý quy trình) | Thiết lập và giám sát quy trình làm việc |

### Luồng quy trình chính

```
  Kế hoạch mùa vụ                    Thực hiện canh tác                Thu hoạch & Báo cáo
       │                                    │                                │
       ▼                                    ▼                                ▼
  Lập kế hoạch ──────────────► Ghi chép nhật ký sản xuất ──────────► Thu hoạch
  ├─ Chọn cây trồng                ├─ Làm đất                         ├─ Ghi nhận sản lượng
  ├─ Phân bổ diện tích             ├─ Xuống giống                     ├─ Đánh giá chất lượng
  ├─ Dự toán chi phí               ├─ Bón phân / Tưới nước            └─ Xuất số liệu
  └─ Phân công nhân sự             ├─ Phun thuốc BVTV                      │
                                   └─ Ghi nhập chi phí/nhân công            ▼
       │                                    │                         Báo cáo tài chính
       ▼                                    ▼                         ├─ Doanh thu vs Chi phí
  Chuẩn bị vật tư              Quản lý quy trình                     ├─ Năng suất
  ├─ Kiểm tra tồn kho         ├─ Thiết lập quy trình chuẩn          └─ Phân tích hiệu quả
  ├─ Đặt mua vật tư           ├─ Giám sát tiến độ
  └─ Nhập kho                 └─ Đánh giá tuân thủ
```

---

## TỔNG QUAN MỐI QUAN HỆ GIỮA 3 PHẦN MỀM

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        HỆ SINH THÁI NÔNG NGHIỆP SỐ                        │
│                                                                             │
│   ┌───────────────────┐                        ┌────────────────────┐       │
│   │  SMART AGRICULTURE │──── Dữ liệu ────────►│  FARM MANAGEMENT   │       │
│   │  (Giám sát IoT)    │     sensor, NDVI      │  (Quản lý vận hành)│       │
│   │                     │                       │                    │       │
│   │  • Cảm biến đất    │                       │  • Nhật ký sản xuất│       │
│   │  • Thời tiết       │                       │  • Kho vật tư      │       │
│   │  • Tự động hóa     │                       │  • Tài chính       │       │
│   │  • Bản đồ GIS      │                       │  • Kế hoạch mùa vụ │       │
│   └───────────────────┘                        └─────────┬──────────┘       │
│                                                           │                  │
│                                          Dữ liệu sản xuất, nguồn gốc       │
│                                                           │                  │
│                                                           ▼                  │
│                                       ┌────────────────────────────┐        │
│                                       │  PRODUCT TRACEABILITY      │        │
│                                       │  (Truy xuất nguồn gốc)     │        │
│                                       │                            │        │
│                                       │  • Quản lý sản phẩm       │        │
│                                       │  • Chuỗi cung ứng         │        │
│                                       │  • QR Code tra cứu        │        │
│                                       │  • Báo cáo & thống kê     │        │
│                                       └────────────────────────────┘        │
│                                                    │                         │
│                                                    ▼                         │
│                                          Người tiêu dùng                     │
│                                          (Quét QR → Xem nguồn gốc)          │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Mối liên kết

| Từ | Đến | Dữ liệu chia sẻ |
|----|-----|-------------------|
| Smart Agriculture → Farm Management | Dữ liệu sensor (độ ẩm, pH, N-P-K), NDVI, khuyến nghị canh tác |
| Farm Management → Product Traceability | Nhật ký sản xuất, chi phí, người thực hiện, chuẩn VietGAP/GlobalGAP |
| Product Traceability → Người tiêu dùng | QR Code → thông tin nguồn gốc, hành trình sản phẩm |

---

## 4. 🔐 HỆ THỐNG GHI LOG ĐĂNG NHẬP (Chung cho cả 3 phần mềm)

### Vai trò
Hệ thống **ghi nhận và giám sát** toàn bộ hoạt động đăng nhập từ tất cả 3 phần mềm. Lưu trữ vào MySQL database, hỗ trợ truy vấn lịch sử đăng nhập.

### Thông tin ghi nhận

| Trường | Mô tả |
|--------|-------|
| **App Name** | Phần mềm đăng nhập (product-traceability, smart-agriculture, farm-management) |
| **Username** | Tên tài khoản đăng nhập |
| **User Role** | Vai trò người dùng |
| **IP Address** | Địa chỉ IP máy đăng nhập (hỗ trợ IPv4/IPv6) |
| **Device Type** | Loại thiết bị (Desktop, Mobile, Tablet) |
| **Browser** | Trình duyệt (Chrome, Firefox, Safari, Edge...) |
| **OS** | Hệ điều hành (Windows, macOS, Android, iOS, Linux) |
| **Login Time** | Thời gian đăng nhập chính xác |

### API Endpoints

| Endpoint | Method | Chức năng |
|----------|--------|-----------|
| `/api/login-log.php` | POST | Ghi log đăng nhập mới |
| `/api/get-logs.php` | GET | Xem lịch sử đăng nhập (lọc theo app, IP) |
| `/api/setup-db.php` | GET | Khởi tạo database (chạy 1 lần) |
