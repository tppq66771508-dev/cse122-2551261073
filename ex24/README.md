# Bài 24 - Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## 1. Giới thiệu

Bài tập xây dựng trang **Bảng giá khoá học** gồm 3 gói dịch vụ (*Starter*, *Pro*, *Team*) bằng HTML5 và CSS3 thuần (không sử dụng Bootstrap). Giao diện sử dụng CSS Grid 3 cột kết hợp Flexbox dọc bên trong từng thẻ để cả 3 thẻ cao bằng nhau và các nút hành động nằm thẳng hàng ở đáy, đồng thời làm nổi bật gói **Pro** ở giữa bằng viền tím chàm, hiệu ứng nhấc cao `translateY(-10px)` và đổ bóng màu.

## 2. Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa `<main>`, `<header>`, `<article class="plan">`, `<span class="tag">`, `<ul class="features">`, `<button type="button">`.
- **CSS Grid:** `.plans` dùng `grid-template-columns: repeat(3, 1fr); gap: 20px; align-items: stretch;`.
- **Flexbox dọc trong thẻ:** `.plan` dùng `display: flex; flex-direction: column;`, danh sách `.features` dùng `flex: 1;` giúp nút bấm của cả 3 thẻ thẳng hàng ở đáy.
- **Làm nổi bật gói giữa (`.plan.hot`):**
  - Viền `2px solid #4f46e5`.
  - Nhấc cao `transform: translateY(-10px)`.
  - Đổ bóng màu `box-shadow: 0 18px 40px rgba(79, 70, 229, 0.22)`.
  - Nút hành động nền `#4f46e5`, chữ trắng.
- **Nhãn & Mức giá:** `.tag` bo tròn `999px` (nền `#eef2ff`, chữ `#4338ca`, `12px`, đậm `700`); `.price` chữ `#1e293b`, `36px`, đậm `800`, đơn vị bên trong `<span>` cỡ `14px` màu `#64748b`.
- **CSS variables & Responsive Design:** Toàn bộ màu khai báo trong `:root`; dưới `768px` lưới chuyển về 1 cột và bỏ `transform: translateY` của gói Pro.

## 3. Cấu trúc thư mục

```
ex24/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex24` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Hiển thị đầy đủ 3 gói dịch vụ:
  - **Starter** (*CƠ BẢN*): `0 đ`, 3 quyền lợi, nút *Bắt đầu*.
  - **Pro** (*PHỔ BIẾN NHẤT*): `499 k/tháng`, 4 quyền lợi (gồm *Bootstrap 6* theo bản cập nhật đề), nút *Đăng ký ngay* màu tím chàm `#4f46e5`.
  - **Team** (*NÂNG CAO*): `1.2 tr/tháng`, 3 quyền lợi, nút *Liên hệ*.
- Cả 3 thẻ cao bằng nhau, nút hành động thẳng hàng ở đáy, gói Pro ở giữa nổi bật và có chuyển động mượt khi rê chuột.
- Trên màn hình hẹp (≤ `768px`), lưới tự chuyển thành 1 cột và bỏ dịch chuyển dọc của gói Pro.

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML5 và CSS3 thuần (không nạp Bootstrap, không sử dụng JavaScript).
- Bài không dùng ảnh ngoài trong giao diện; thư mục `images/` chỉ chứa ảnh chụp kết quả cho README.
