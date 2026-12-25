# Bài 17 - Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## 1. Giới thiệu

Bài tập xây dựng biểu mẫu **Đăng ký tài khoản** có kiểm tra dữ liệu đầu vào phía trình duyệt (Client-side Validation) bằng JavaScript. Biểu mẫu kiểm tra 4 trường: Họ và tên, Email (bằng biểu thức chính quy), Mật khẩu (tối thiểu 6 ký tự) và Xác nhận mật khẩu (đối chiếu khớp chính xác), kèm phản hồi trực quan bằng viền đỏ / xanh lá và thông báo chi tiết ngay dưới từng ô nhập.

## 2. Công nghệ sử dụng

- **HTML5:** Biểu mẫu `<form class="the-dk" novalidate>`, thẻ `<label for>` gắn với từng `<input>`, thuộc tính `aria-describedby` và `aria-live="polite"` cho dòng thông báo lỗi/hợp lệ.
- **CSS3:** Khung biểu mẫu rộng tối đa `560px`, nền `#ffffff`, viền `#fed7aa`, bo góc `12px`, đặt trên nền trang kem cam `#fff7ed`; nút Đăng ký nền `#c2410c` rộng `100%`, bo góc `8px`.
- **Phản hồi trạng thái:**
  - `input.loi`: viền `2px solid #dc2626`, nền `#fef2f2`, kết hợp `<div class="tb loi">` chữ `#dc2626`.
  - `input.ok`: viền `2px solid #16a34a`, nền `#ffffff`, kết hợp `<div class="tb ok">` chữ `#16a34a`.
- **CSS variables:** Khai báo bảng màu tập trung trong `:root`.
- **JavaScript:**
  - Kiểm tra dữ liệu khi bấm **Đăng ký** (`submit` + `event.preventDefault()`) và ngay khi người dùng đang gõ (`input` event).
  - Biểu thức chính quy `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` kết hợp phân loại lỗi cụ thể cho Email (thiếu `@`, thiếu tên miền, sai định dạng).
  - Tự động kiểm tra lại ô Xác nhận mật khẩu khi người dùng thay đổi ô Mật khẩu.
  - Hiển thị thông báo bằng `textContent`, không chèn HTML trực tiếp.
- **Responsive Design:** `@media (max-width: 520px)` thu gọn lề và padding trên màn hình nhỏ.

## 3. Cấu trúc thư mục

```
ex17/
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
2. Mở thư mục `ex17` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Biểu mẫu **Đăng ký tài khoản** gồm 4 trường: Họ và tên, Email, Mật khẩu, Xác nhận mật khẩu và nút **Đăng ký**.
- Trường không hợp lệ tự chuyển sang viền đỏ `#dc2626`, nền hồng nhạt `#fef2f2` và hiện dòng `✗ [Lý do lỗi cụ thể]`.
- Trường hợp lệ chuyển sang viền xanh lá `#16a34a` và hiện dòng `✓ Hợp lệ`.
- Phản hồi tức thì ngay khi đang gõ (`input` event) và khi bấm **Đăng ký** (`submit` event).
- Khi có lỗi lúc bấm **Đăng ký**, tự động focus vào ô lỗi đầu tiên; khi cả 4 trường đều hợp lệ sẽ hiển thị thông báo đăng ký thành công.

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML, CSS và JavaScript cơ bản.
- Bài không dùng ảnh ngoài trong giao diện; thư mục `images/` chỉ chứa ảnh chụp kết quả cho README.
- Thuộc tính `novalidate` trên `<form>` giúp JavaScript chủ động kiểm tra và hiển thị thông báo đồng nhất theo đúng đặc tả.
