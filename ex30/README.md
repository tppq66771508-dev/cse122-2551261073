# Bài 30 - Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## 1. Giới thiệu

Bài tập tổng hợp khép lại 30 bài thực hành thiết kế giao diện Web, xây dựng **Bảng điều khiển quản trị — CSE.TLU Admin** toàn màn hình bằng **Bootstrap 6 (`6.0.0-alpha.2`)**. Giao diện gồm thanh bên điều hướng màu tối cố định `230px`, khu vực nội dung chính với thanh tiêu đề + nút thêm bài tập, 4 thẻ chỉ số thống kê KPI kèm thanh tiến độ và khối *Tiến độ theo chương* dạng danh sách phẳng.

## 2. Công nghệ sử dụng

- **Bootstrap 6 (`6.0.0-alpha.2`) qua CDN:**
  - Nạp CSS từ jsDelivr và JS dạng ES module (`type="module"`).
  - Khung toàn màn hình: `container-fluid px-0 > row g-0 min-vh-100`.
  - Thanh bên trái: `aside.sidebar.bg-inverse.fg-white.p-5` (rộng `230px` trong `css/style.css`), menu dọc `ul.nav.flex-column.gap-1.mt-5` với `a.nav-link.w-100.justify-content-start`.
  - Khu vực nội dung chính: `main.col.p-7`, thanh tiêu đề `d-flex justify-content-between align-items-center mb-7` kèm nút `btn-solid theme-primary btn-sm`.
  - 4 thẻ chỉ số KPI: `row g-5 mb-7` + `md:col-3`, `card shadow-sm border-0 h-100`, thanh tiến độ `.progress` (`--bs-progress-height: 6px`) và `.progress-bar.theme-*`.
  - Danh sách chương: `.card.shadow-sm.border-0` → `.card-header.bg-white.fw-bold` + `ul.list-group.list-group-flush` kèm huy hiệu `.badge.theme-*`.
- **CSS tùy chỉnh (`css/style.css`):** Đặt `.sidebar { width: 230px; }`, `.progress { --bs-progress-height: 6px; }` và gộp thanh bên rộng `100%` trên màn hình dưới `768px`.

## 3. Cấu trúc thư mục

```
ex30/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex30` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server). Cần kết nối Internet để nạp Bootstrap 6 từ CDN.

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Thanh bên trái màu tối (`bg-inverse`) rộng `230px` gồm tiêu đề **CSE.TLU Admin** và 4 mục menu (*Tổng quan* đang chọn nổi bật màu xanh, *Sinh viên*, *Bài tập*, *Báo cáo* chữ trắng mờ).
- Thanh tiêu đề *"Bảng điều khiển học phần Web"* và nút **+ Thêm bài tập**.
- 4 thẻ chỉ số thống kê KPI thẳng hàng trên màn hình ≥ `768px`: **Sinh viên** (`128` - `80%`), **Đã nộp** (`96` - `75%`), **Chưa nộp** (`32` - `25%`), **Điểm TB** (`7.8` - `78%`), mỗi thẻ kèm thanh tiến độ cao `6px` đúng mã màu.
- Khối **Tiến độ theo chương** hiển thị 4 chương kèm huy hiệu màu tương ứng (*Hoàn thành 100%*, *Đang học 85%*, *Đang học 70%*, *Mới mở 50%*).

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập tổng hợp Bootstrap 6 (Sidebar, Stat Cards, Progress & List Group).
- Bài không dùng ảnh ngoài trong giao diện; thư mục `images/` chỉ chứa ảnh chụp kết quả cho README.
