# Bài 22 - Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## 1. Giới thiệu

Bài tập minh họa kỹ thuật chuyển đổi giao diện **Sáng / Tối (Dark / Light Theme)** hiện đại bằng biến CSS (Custom Properties) và JavaScript. Toàn bộ bảng màu được khai báo tập trung trong `:root` (chế độ Sáng) và ghi đè trong `body.toi` (chế độ Tối); khi bấm nút gạt, JavaScript thêm/bỏ class `.toi` trên `<body>` để mọi thành phần tự động đổi màu mượt mà nhờ `transition`.

## 2. Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa `<main>`, `<header class="thanh-dau">`, `<section>`, `<article class="the">`, nút gạt `<button class="cong-gat" role="switch" aria-checked="...">` và dòng trạng thái có `aria-live="polite"`.
- **CSS Variables:**
  - Chế độ Sáng (`:root`): `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`.
  - Chế độ Tối (`body.toi`): `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.
- **CSS3:**
  - Nút gạt `.cong-gat` kích thước `64px × 32px`, `border-radius: 999px`; chấm tròn `::after` trượt mượt bằng `transform: translateX(32px)`.
  - Thẻ `.the` nền `var(--the)`, viền `var(--vien)`, `border-radius: 10px`, `padding: 18px 20px`, chuyển màu mượt `transition: background 0.3s ease`.
- **JavaScript:**
  - Lắng nghe sự kiện `click` trên `.cong-gat`, bật/tắt class `.toi` trên `document.body`.
  - Cập nhật thuộc tính `aria-checked` và dòng trạng thái cuối trang bằng `textContent`.
  - Ghi nhớ chế độ người dùng chọn bằng `localStorage`.
- **Responsive Design:** `@media (max-width: 520px)` co giãn lề và cỡ chữ phù hợp màn hình nhỏ.

## 3. Cấu trúc thư mục

```
ex22/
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
2. Mở thư mục `ex22` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Thanh đầu trang `.thanh-dau` gồm tiêu đề **"Chế độ Tối / Sáng"** bên trái và nút gạt hình viên thuốc (`64px × 32px`) bên phải.
- Hiển thị 3 thẻ nội dung giải thích *Biến CSS (CSS Variables)*, *Chuyển đổi bằng JavaScript* và *Chuyển màu mượt*.
- Bấm nút gạt sẽ chuyển đổi ngay lập tức giữa chế độ Tối và chế độ Sáng với hiệu ứng trượt và chuyển màu mượt.
- Dòng trạng thái cuối trang tự động cập nhật theo chế độ hiện tại (*"Đây là giao diện ở chế độ TỐI (đang bật)."* / *"Đây là giao diện ở chế độ SÁNG (đang bật)."*).

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML5, CSS3 và JavaScript cơ bản.
- Bài không dùng ảnh ngoài trong giao diện; thư mục `images/` chỉ chứa ảnh chụp kết quả cho README.
