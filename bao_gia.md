# CÔNG TY TNHH TOLATECH

# BÁO GIÁ PHÁT TRIỂN 3 PHẦN MỀM NÔNG NGHIỆP

> **Đơn vị thực hiện:** CÔNG TY TNHH TOLATECH
> **Đơn giá nhân sự:** 35.000.000 VNĐ / người-tháng (man-month)
> **Ngày lập:** 15/03/2026

---

## 1. 🔍 PRODUCT TRACEABILITY (Truy Xuất Nguồn Gốc Nông Sản)

| # | Chức năng | Mô tả công việc | Man-month | Thành tiền (VNĐ) |
|---|-----------|-----------------|:---------:|------------------:|
| 1 | **Kiến trúc & Khởi tạo hệ thống** | Setup project, database design, API structure, CI/CD | 1.0 | 35.000.000 |
| 2 | **Hệ thống phân quyền (6 roles)** | Admin, Farm, Processor, Distributor, Retailer, Inspector – phân quyền theo role | 1.5 | 52.500.000 |
| 3 | **Dashboard** | Tổng quan theo role, thống kê, biểu đồ sản lượng/tháng, phân loại sản phẩm, hoạt động gần đây | 1.5 | 52.500.000 |
| 4 | **Quản lý sản phẩm (Products)** | CRUD sản phẩm: danh mục, nguồn gốc, ngày thu hoạch, trạng thái, mã batch, tìm kiếm & lọc | 1.5 | 52.500.000 |
| 5 | **Chi tiết sản phẩm** | Xem chi tiết sản phẩm, hiển thị chuỗi cung ứng (supply chain timeline) | 1.0 | 35.000.000 |
| 6 | **Truy xuất nguồn gốc (Trace)** | Tra cứu qua QR Code / mã batch, hiển thị hành trình sản phẩm 4 bước, xác thực nguồn gốc | 2.0 | 70.000.000 |
| 7 | **Quản lý nhà cung cấp (Suppliers)** | CRUD nhà cung cấp: loại hình, địa điểm, chứng nhận (VietGAP, Organic, GlobalGAP, ISO...), đánh giá | 1.5 | 52.500.000 |
| 8 | **Báo cáo & Thống kê (Reports)** | Biểu đồ sản lượng, hiệu suất giao hàng, hiệu suất nhà cung cấp, KPI | 1.5 | 52.500.000 |
| 9 | **Nhật ký hoạt động (Activity Log)** | Ghi lại toàn bộ hoạt động trong hệ thống | 0.5 | 17.500.000 |
| 10 | **Quản lý người dùng (Users)** | CRUD tài khoản, gán vai trò, quản lý trạng thái | 1.0 | 35.000.000 |
| 11 | **Cài đặt hệ thống (Settings)** | Cấu hình hệ thống, thông số chung | 0.5 | 17.500.000 |
| | **TỔNG PRODUCT TRACEABILITY** | | **13.5** | **472.500.000** |

---

## 2. 🌱 SMART AGRICULTURE (Nông Nghiệp Thông Minh / IoT)

| # | Chức năng | Mô tả công việc | Man-month | Thành tiền (VNĐ) |
|---|-----------|-----------------|:---------:|------------------:|
| 1 | **Kiến trúc & Khởi tạo hệ thống** | Setup project, tích hợp real-time data, WebSocket, database design | 1.0 | 35.000.000 |
| 2 | **Đăng nhập & Phân quyền (4 roles)** | Login (chọn vai trò / form), Admin, Kỹ sư NN, Kỹ thuật IoT, Quản lý vùng, auth guard, đăng xuất | 1.0 | 35.000.000 |
| 3 | **Dashboard** | Tổng quan cảm biến, thời tiết (nhiệt độ, độ ẩm, gió, bức xạ), biểu đồ NDVI, cảnh báo | 2.0 | 70.000.000 |
| 4 | **Giám sát thực địa (Field Monitoring)** | 4 tab: Tổng quan (độ ẩm, pH, nhiệt độ, GPS), Dinh dưỡng (N-P-K, khuyến nghị), Lịch sử, Thời tiết | 2.5 | 87.500.000 |
| 5 | **Điều khiển tự động (Automation Control)** | Quản lý khu tưới, ngưỡng tự động (slider), lịch bón phân N-P-K, nhật ký hoạt động | 2.5 | 87.500.000 |
| 6 | **Bản đồ GIS & NDVI (GIS Mapping)** | Bản đồ 3 lớp (vệ tinh, NDVI, cảm biến), phân tích vùng, so sánh, xuất dữ liệu GIS | 3.0 | 105.000.000 |
| 7 | **Tích hợp IoT & xử lý dữ liệu** | Kết nối cảm biến, thu thập dữ liệu real-time, xử lý ngưỡng cảnh báo, lưu trữ time-series | 2.0 | 70.000.000 |
| | **TỔNG SMART AGRICULTURE** | | **14.0** | **490.000.000** |

---

## 3. 🚜 FARM MANAGEMENT (Quản Lý Trang Trại)

| # | Chức năng | Mô tả công việc | Man-month | Thành tiền (VNĐ) |
|---|-----------|-----------------|:---------:|------------------:|
| 1 | **Kiến trúc & Khởi tạo hệ thống** | Setup project, database design, authentication | 1.0 | 35.000.000 |
| 2 | **Đăng nhập (Login)** | Xác thực người dùng, bảo mật session | 0.5 | 17.500.000 |
| 3 | **Dashboard** | Tổng quan doanh thu, diện tích, tồn kho, cảnh báo; biểu đồ doanh thu & chi phí 6 tháng, năng suất | 1.5 | 52.500.000 |
| 4 | **Nhật ký sản xuất (Production Log)** | CRUD hoạt động canh tác: 6 loại, cây trồng, khu vực, chi phí, nhân công, chuẩn VietGAP/GlobalGAP | 2.0 | 70.000.000 |
| 5 | **Kho vật tư (Inventory)** | Quản lý tồn kho, nhập/xuất vật tư nông nghiệp, cảnh báo hết hàng | 1.5 | 52.500.000 |
| 6 | **Tài chính (Finance)** | Quản lý thu chi, theo dõi doanh thu, chi phí, báo cáo tài chính | 2.0 | 70.000.000 |
| 7 | **Kế hoạch mùa vụ (Season Planning)** | Lập kế hoạch canh tác, phân bổ diện tích, dự toán chi phí, phân công nhân sự | 1.5 | 52.500.000 |
| 8 | **Quản lý người dùng (User Management)** | CRUD tài khoản, phân quyền | 1.0 | 35.000.000 |
| 9 | **Quản lý quy trình (Workflow Management)** | Thiết lập quy trình chuẩn, giám sát tiến độ, đánh giá tuân thủ | 2.0 | 70.000.000 |
| | **TỔNG FARM MANAGEMENT** | | **13.0** | **455.000.000** |

---

## 4. 🔐 HỆ THỐNG GHI LOG ĐĂNG NHẬP (Backend chung)

| # | Chức năng | Mô tả công việc | Man-month | Thành tiền (VNĐ) |
|---|-----------|-----------------|:---------:|------------------:|
| 1 | **Backend API (PHP + MySQL)** | API ghi log, truy vấn lịch sử, parse IP/User-Agent, tạo database tự động | 1.0 | 35.000.000 |
| 2 | **Tích hợp Frontend** | Kết nối tất cả 3 phần mềm với API login log | 0.5 | 17.500.000 |
| | **TỔNG LOGIN LOG** | | **1.5** | **52.500.000** |

---

## 📊 TỔNG HỢP BÁO GIÁ

| # | Phần mềm | Man-month | Thành tiền (VNĐ) |
|---|----------|:---------:|------------------:|
| 1 | Product Traceability (Truy xuất nguồn gốc) | 13.5 | 472.500.000 |
| 2 | Smart Agriculture (Nông nghiệp thông minh) | 14.0 | 490.000.000 |
| 3 | Farm Management (Quản lý trang trại) | 13.0 | 455.000.000 |
| 4 | Hệ thống ghi log đăng nhập (Backend chung) | 1.5 | 52.500.000 |
| | **TỔNG CỘNG** | **42.0** | **1.470.000.000** |

> 💰 **Tổng giá trị: 1.470.000.000 VNĐ** (Một tỷ bốn trăm bảy mươi triệu đồng)

---

### Ghi chú

- Đơn giá tính theo **1 man-month = 35.000.000 VNĐ**
- Man-month bao gồm: phân tích, thiết kế, lập trình, kiểm thử (test), triển khai
- Chưa bao gồm: chi phí hạ tầng server, tên miền, SSL, dịch vụ bên thứ 3 (bản đồ, IoT gateway...)
- Chưa bao gồm: bảo trì & hỗ trợ sau triển khai
- Thời gian ước tính nếu triển khai **1 team 3 người**: khoảng **14–15 tháng** cho cả 3 phần mềm + backend chung

---

> **Bản quyền © 2026 CÔNG TY TNHH TOLATECH.** Tất cả các quyền được bảo lưu.
