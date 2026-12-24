# Bài 15 - Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## 1. Giới thiệu

Bài tập xây dựng máy tính bỏ túi hoạt động thực tế. Bàn phím được bố trí bằng CSS Grid 4 cột, lắng nghe sự kiện bấm phím và tính giá trị biểu thức toán học an toàn (không dùng `eval`).

## 2. Công nghệ sử dụng

- **HTML5:** Vỏ máy `<div class="may-tinh">`, màn hình `<div class="man-hinh">` (gồm `.phep-tinh` và `.ket-qua`), bàn phím `<div class="luoi-phim">` với các `<button>`.
- **CSS3:** Vỏ máy rộng `320px`, nền `#111827`, bo góc `16px`, đổ bóng `0 20px 50px rgba(0,0,0,0.5)`.
- **Màn hình:** Nền `#022c22`, chữ `#4ade80`, font `"Courier New", monospace`, căn phải; dòng phép tính phía trên, dòng kết quả cỡ `34px`.
- **CSS Grid:** `grid-template-columns: repeat(4, 1fr)`, `gap: 9px`; nút `0` dùng `.rong { grid-column: span 2 }` để chiếm 2 ô ngang.
- **Nhóm màu nút:** `.so` `#25313f`, `.op` `#0d6efd`, `.bang` `#16a34a`, `.xoa` `#dc2626`.
- **JavaScript:**
  - Lắng nghe sự kiện `click` (ủy quyền sự kiện trên lưới phím) và `keydown` (dùng được cả bàn phím máy tính).
  - Tự viết bộ phân tích biểu thức (tách token, ưu tiên nhân/chia trước cộng/trừ, hỗ trợ ngoặc, dấu âm và `%`).
  - Làm tròn kết quả bằng `toPrecision(12)` để tránh sai số số thực (ví dụ `0.1 + 0.2`).
  - Chia cho 0 hoặc biểu thức sai hiển thị "Lỗi".

## 3. Cấu trúc thư mục

```
ex15/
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
2. Mở thư mục `ex15` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Bàn phím lưới 4 cột × 5 hàng gồm các số `0`–`9`, dấu `.`, phép tính `+ − × ÷`, dấu ngoặc `( )`, nút `C` (đỏ) và nút `=` (xanh lá).
- Màn hình hiển thị biểu thức đang nhập (ví dụ `12 + 8 × 3`) và kết quả (ví dụ `36`).
- Tính đúng thứ tự ưu tiên phép tính và dấu ngoặc.
- Bàn phím vật lý: số, `+ - * /`, `( )`, `.`, `%`, `Enter` (bằng), `Backspace` (xóa một ký tự), `Esc` (xóa hết).
- Không dùng ảnh ngoài.

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML, CSS và JavaScript cơ bản.
- Bàn phím 20 ô (4 × 5) nên chưa có nút `%` trên giao diện; phép `%` vẫn dùng được khi gõ bằng bàn phím máy tính.
- Bài không dùng ảnh ngoài; thư mục `images/` chỉ chứa ảnh chụp kết quả cho README.