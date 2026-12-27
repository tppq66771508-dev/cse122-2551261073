# Bài 25 - Trang du lịch với Navbar & Grid (Bootstrap 6)

## 1. Giới thiệu

Bài tập xây dựng trang chủ du lịch **CSE.TLU Travel** giới thiệu 3 điểm đến nổi tiếng của Việt Nam bằng thư viện **Bootstrap 6 (`6.0.0-alpha.2`)**. Trang sử dụng thanh điều hướng co giãn bằng Drawer (`lg:navbar-expand`), khối Hero bằng các lớp tiện ích v6, hệ thống lưới 12 cột với tiền tố breakpoint (`row g-7` + `md:col-4`) và các thẻ Card đồng chiều cao.

## 2. Công nghệ sử dụng

- **Bootstrap 6 (`6.0.0-alpha.2`) qua CDN:**
  - Nạp CSS từ jsDelivr và JS dạng ES module (`<script type="module" ...>`).
  - Thanh điều hướng: `navbar lg:navbar-expand bg-primary` kết hợp `data-bs-theme="dark"`, nút thu gọn `btn-icon navbar-toggler` (`data-bs-toggle="drawer"`) và `<dialog class="drawer drawer-end" id="menu">`.
  - Căn phải menu bằng `nav navbar-nav ms-auto`.
  - Khối Hero: `p-7 mb-7 bg-white rounded-5 shadow-sm`, tiêu đề `fs-3xl fw-bold`, mô tả `fg-3 mb-0`.
  - Lưới 3 cột đáp ứng: `row g-7` kết hợp `md:col-4` (3 cột từ `768px`, xếp chồng 1 cột trên màn hình nhỏ).
  - Thẻ đồng chiều cao: `card h-100 shadow-sm`, nút `btn-outline theme-primary btn-sm align-self-start`.
  - Chân trang: `bg-black fg-white text-center py-5 mt-7`.
- **CSS tùy chỉnh (`css/style.css`):** Đồng bộ chiều cao 3 ảnh thẻ bằng `.card-img-top { height: 180px; object-fit: cover; }` và cuộn mượt `scroll-behavior: smooth`.

## 3. Cấu trúc thư mục

```
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex25` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server). Cần kết nối Internet để nạp Bootstrap 6 từ CDN.

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Thanh điều hướng nền xanh `bg-primary` chữ trắng với thương hiệu **CSE.TLU Travel** bên trái và 3 mục (*Trang chủ*, *Điểm đến*, *Liên hệ*) căn sát phải; dưới `1024px` tự thu vào nút hamburger và mở ra dạng Drawer trượt từ phải.
- Khối Hero nền trắng bo góc giới thiệu *"Khám phá Việt Nam"*.
- Lưới 3 thẻ địa danh đồng chiều cao: **Vịnh Hạ Long**, **Thác Bản Giốc** và **Đỉnh Fansipan**, ảnh cao đồng đều `180px` không méo hình, nút *Xem thêm* viền xanh.
- Chân trang nền đen chữ trắng căn giữa hiển thị `© 2026 CSE.TLU · Bootstrap 6`.

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành Bootstrap 6 (nạp qua CDN, JS dạng `type="module"`).
- Ba hình ảnh danh thắng được lưu trực tiếp trong thư mục `images/` và khai báo đầy đủ `width`, `height`, `alt`.
