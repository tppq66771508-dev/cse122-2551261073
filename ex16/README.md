# Bài 16 - Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## 1. Giới thiệu

Bài tập xây dựng ứng dụng quản lý danh sách việc cần làm (To-do App) bằng HTML5, CSS3 và JavaScript thuần. Ứng dụng quản lý mảng trạng thái công việc, cho phép thêm việc mới (bấm nút hoặc nhấn Enter), đánh dấu hoàn thành / chưa hoàn thành, xoá công việc và tự động cập nhật số việc chưa hoàn thành.

## 2. Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa `<main>`, `<article class="ung-dung">`, `<header>`, `<form class="thanh-nhap">`, `<ul class="danh-sach">` và `<footer class="chan-trang">`.
- **CSS3:** Khung ứng dụng rộng tối đa `600px`, nền `#ffffff`, bo góc `12px`, `overflow: hidden`, đổ bóng `0 14px 34px rgba(0, 0, 0, 0.1)`.
- **Màu sắc & trạng thái:** Thanh tiêu đề và nút Thêm nền tím `#6d28d9`; mỗi mục công việc có viền dưới `1px dashed #ede9fe`; khi có `.done`, ô kiểm `.o-kiem` tô tím `#6d28d9` và `.ten-viec` gạch ngang `line-through` màu `#9ca3af`; nút Xoá nền `#fde2e2`, chữ `#b91c1c`.
- **Flexbox:** Thanh nhập liệu (`input` dùng `flex: 1`) và từng dòng công việc (ô kiểm bên trái, tên việc ở giữa, nút Xoá bên phải).
- **CSS variables:** Khai báo bảng màu tập trung trong `:root`.
- **JavaScript:**
  - Quản lý danh sách công việc bằng mảng đối tượng `{ id, ten, done }`.
  - Xử lý sự kiện `submit` trên `<form>` (hỗ trợ cả phím Enter và nút bấm) kèm `event.preventDefault()`.
  - Ủy quyền sự kiện `click` trên `<ul>` để bật/tắt trạng thái hoàn thành hoặc xoá mục.
  - Kết xuất DOM an toàn bằng `document.createElement`, `textContent` và `replaceChildren`.
- **Responsive Design:** `@media (max-width: 520px)` co giãn padding và xếp dọc thanh nhập liệu trên màn hình nhỏ.

## 3. Cấu trúc thư mục

```
ex16/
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
2. Mở thư mục `ex16` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Thanh tiêu đề nền tím `#6d28d9` chữ trắng gồm "Danh sách việc cần làm" và mô tả phụ.
- Thanh nhập công việc mới với ô `<input>` và nút **Thêm**, hỗ trợ bấm nút hoặc nhấn `Enter`, tự xoá trắng ô nhập sau khi thêm và chặn thêm chuỗi rỗng.
- Khởi tạo sẵn 3 công việc mẫu (1 việc đã hoàn thành, 2 việc chưa hoàn thành) khớp giao diện mục tiêu.
- Bấm vào ô vuông `.o-kiem` hoặc dòng công việc để bật/tắt trạng thái hoàn thành (`.done`).
- Bấm nút **Xoá** để xoá công việc khỏi danh sách; khi không còn việc nào sẽ hiển thị thông báo danh sách trống.
- Dòng thống kê `.chan-trang` tự động cập nhật "Còn X việc chưa hoàn thành" sau mọi thao tác.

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
- Nội dung công việc được hiển thị bằng `textContent` để tránh chèn mã HTML ngoài ý muốn.
