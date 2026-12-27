# Bài 26 - Form đăng ký CLB Lập trình Web với Bootstrap 6

## 1. Giới thiệu

Bài tập xây dựng biểu mẫu **"Đăng ký Câu lạc bộ Lập trình Web"** sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp JavaScript xử lý kiểm tra dữ liệu và hiển thị thông báo kết quả. Biểu mẫu đặt trong thẻ Card có thanh tiêu đề màu xanh lá, bố cục lưới đáp ứng 2 cột trên màn hình vừa/lớn và tự động xếp 1 cột trên màn hình nhỏ.

## 2. Công nghệ sử dụng

- **Bootstrap 6 (`6.0.0-alpha.2`) qua CDN:**
  - Nạp CSS từ jsDelivr và JS dạng ES module (`type="module"`).
  - Khung thẻ: `card club-card shadow-sm mx-auto` (trong `css/style.css` giới hạn `.club-card { max-width: 720px; }`), tiêu đề `card-header bg-success fg-contrast-success fw-bold fs-lg`, phần thân `card-body p-7`.
  - Lưới biểu mẫu: `<form id="frmClb" class="row g-5" data-bs-validate>` với các cột `md:col-6` và `col-12`.
  - Bố cục trường v6: `.form-field`, nhãn `form-label fw-semibold`, ô nhập & `<select>` dùng chung `.form-control` (v6 bỏ `.form-select`), radio `.radio` nằm ngang bằng `d-flex flex-wrap gap-7`, checkbox `.check`.
  - Nút bấm v6: `btn-solid theme-secondary` (*Nhập lại*) và `btn-solid theme-success` (*Đăng ký ngay*).
  - Hộp thông báo: `alert theme-success mt-5 mb-0 d-none`.
- **JavaScript (`js/script.js`):**
  - Chặn tải lại trang (`e.preventDefault()`), kiểm tra hợp lệ bằng `checkValidity()` / `reportValidity()`.
  - Khi hợp lệ, hiển thị thông báo `"Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ..."` bằng `textContent` và bỏ lớp `d-none`.
  - Khi bấm **Nhập lại** (`reset`), ẩn lại hộp thông báo kết quả.

## 3. Cấu trúc thư mục

```
ex26/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex26` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server). Cần kết nối Internet để nạp Bootstrap 6 từ CDN.

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Biểu mẫu căn giữa màn hình trong thẻ `.club-card` rộng tối đa `720px`, thanh tiêu đề xanh lá nổi bật.
- Hàng 1: **Họ và tên** và **Mã sinh viên** (`required`).
- Hàng 2: **Email** (`type="email"`, `required`) và **Lớp** (`64KTPM1`, `64KTPM2`, `64CNTT1`, `64HTTT1`).
- Hàng 3: 3 nút radio **Kỹ năng yêu thích** nằm ngang (*HTML5 / CSS3* mặc định chọn, *JavaScript*, *Bootstrap 6*).
- Hàng 4: ô **Mục tiêu tham gia** (`textarea`, `rows="3"`).
- Hàng 5: hộp kiểm cam kết (mặc định chọn, `required`).
- Hàng 6: hai nút **Nhập lại** và **Đăng ký ngay** căn phải.
- Kiểm tra hợp lệ bằng JavaScript và hiển thị hộp thông báo xanh `.alert.theme-success` ngay dưới form khi gửi thành công; ẩn lại khi bấm **Nhập lại**.

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành Bootstrap 6 và JavaScript cơ bản.
- Bài không dùng ảnh ngoài trong giao diện; thư mục `images/` chỉ chứa ảnh chụp kết quả cho README.
