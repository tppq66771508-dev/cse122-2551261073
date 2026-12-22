# Bài 12 - Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## 1. Giới thiệu

Bài tập xây dựng ứng dụng mô phỏng một tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu. Người dùng nhập Ngày, Tháng, Năm rồi bấm "In lịch": tờ lịch cập nhật ngay lập tức, tự tính thứ trong tuần, không tải lại trang. Dòng lời chào ở giữa tự đổi theo giờ thực tế của máy tính.

## 2. Công nghệ sử dụng

- **HTML5:** Biểu mẫu `<form id="form-lich">`, `<label for>` liên kết với `<input type="number">`, tờ lịch gồm 4 thẻ `<div>`: `.nam`, `.thang`, `.ngay`, `.thu`.
- **CSS3:** Khung bài rộng `420px` nền `rgba(255, 255, 255, 0.94)`, bo góc `10px`, đổ bóng; ảnh nền cho `body`.
- **Flexbox:** Biểu mẫu `display: flex; gap: 10px; align-items: center; justify-content: center;`, viền `2px solid #1565C0`, bo góc `8px`.
- **JavaScript:**
  - `new Date(year, monthIndex, day)` để tạo ngày và kiểm tra ngày hợp lệ (ví dụ 31/02 bị báo lỗi).
  - `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` để lấy thứ trong tuần bằng tiếng Việt.
  - `event.preventDefault()` trong sự kiện `submit` để chặn tải lại trang.
  - `new Date().getHours()` để chọn lời chào: sáng (trước 12h), chiều (12h–17h), tối (từ 18h).
- **Responsive Design:** `@media (max-width: 460px)`: các ô nhập tự xuống dòng.

## 3. Cấu trúc thư mục

```
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── nen.gif
    └── result.jpg
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex12` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Tờ lịch căn giữa gồm 4 dòng: Năm (đỏ `#C62828`, 14px), Tháng (xanh `#1565C0`, 18px), Ngày (đỏ `#C62828`, 52px, in đậm), Thứ (xanh `#1565C0`, 18px).
- Lời chào in nghiêng, màu đỏ `#C62828`, cỡ 17px, cập nhật theo giờ của máy mỗi khi bấm "In lịch".
- Biểu mẫu 3 ô nhập (Ngày, Tháng, Năm) và nút **In lịch**; khi mở trang hiển thị sẵn giao diện mẫu (24/12/2026, "Chào buổi sáng!").
- Bấm nút: tờ lịch cập nhật ngay, thứ trong tuần được tính tự động, trang không bị tải lại.
- Kiểm tra dữ liệu: bỏ trống, số không nguyên hoặc ngày không tồn tại (như 31/02) sẽ hiện thông báo lỗi màu đỏ.

### Ảnh kết quả

![Ảnh kết quả](images/result.jpg)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML, CSS và JavaScript cơ bản.
- Ảnh nền `nen.gif` được đặt tên chữ thường theo quy chuẩn nộp bài.
- Dữ liệu người dùng chỉ được hiển thị bằng `textContent`, không chèn HTML trực tiếp.