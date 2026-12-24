# Bài 13 - Đồng hồ số điện tử thời gian thực (setInterval)

## 1. Giới thiệu

Bài tập xây dựng đồng hồ số điện tử hiển thị giờ hiện tại theo định dạng `hh:mm:ss` bằng các ảnh số GIF (kiểu LED 7 thanh), kèm lời chào thay đổi theo giờ của máy tính. Đồng hồ tự nhảy từng giây ngay khi mở trang mà không cần bấm nút.

## 2. Công nghệ sử dụng

- **HTML5:** Khung đồng hồ `<div class="dong-ho" id="dong-ho">` và khung lời chào `<div class="chao" id="loi-chao">`.
- **CSS3:** Khung đồng hồ nền `#000000`, bo góc `8px`, `padding: 10px 14px`; ảnh số cao `52px`; khung lời chào nền trắng, chữ `#c62828`, in nghiêng, cỡ `22px`, `padding: 10px 24px`.
- **Flexbox:** `.dong-ho` dùng `display: flex; align-items: center;` để xếp 8 thẻ `<img>` (6 chữ số + 2 dấu hai chấm) thành một hàng.
- **JavaScript:**
  - `new Date()` lấy giờ, phút, giây của máy.
  - `Math.floor(n / 10)` và `n % 10` tách chữ số hàng chục và hàng đơn vị, ánh xạ sang ảnh `00.gif` … `09.gif`.
  - `setInterval(capNhat, 1000)` để đồng hồ tự cập nhật mỗi giây; hàm `capNhat()` còn được gọi ngay lần đầu để không bị trễ 1 giây.
  - `getHours()` chọn lời chào: sáng (trước 12h), chiều (12h–17h), tối (từ 18h).
- **Responsive Design:** `@media (max-width: 480px)`: ảnh số thu nhỏ còn `40px`.

## 3. Cấu trúc thư mục

```
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif … 09.gif
    ├── haicham.gif
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex13` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Hiển thị 6 chữ số (2 giờ, 2 phút, 2 giây) bằng ảnh `00.gif` đến `09.gif`, ngăn cách bởi 2 ảnh dấu hai chấm `haicham.gif`.
- Khung đồng hồ nền đen, bo góc 8px, ảnh cao 52px.
- Hộp lời chào nền trắng, chữ đỏ `#c62828`, in nghiêng: "Chào buổi sáng", "Chào buổi chiều" hoặc "Chào buổi tối" theo giờ máy.
- Đồng hồ tự động nhảy từng giây ngay khi mở trang.
- Mỗi ảnh số có thuộc tính `alt` là chữ số tương ứng.

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML, CSS và JavaScript cơ bản.
- Các hình ảnh được lưu trực tiếp trong thư mục `images/`.
- Cần có đủ 11 ảnh `00.gif` … `09.gif` và `haicham.gif` thì đồng hồ mới hiển thị đúng.