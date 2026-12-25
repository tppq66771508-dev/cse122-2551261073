# Bài 20 - Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## 1. Giới thiệu

Bài tập xây dựng trang thử nghiệm 13 hiệu ứng ảnh theo chuẩn **CSS3 Filter, Transform và SVG Filter** (nâng cấp từ IE Filter cũ). Ứng dụng hiển thị ảnh hoa hồng kèm dòng chữ nghệ thuật ánh kim *"Special For You"* trong khung tối ở giữa, phía dưới là 13 nút điều khiển giúp chuyển đổi hiệu ứng tức thì với chuyển động mượt mà.

## 2. Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa `<main>`, `<figure class="khung-anh">`, `<figcaption>`, nhóm 13 `<input type="radio">` + `<label>` giúp chuyển hiệu ứng hoàn toàn bằng CSS3 không cần JavaScript.
- **CSS3 Filter & Transform:**
  - `Gray`: `filter: grayscale(1)`
  - `Xray`: `filter: invert(1) grayscale(1)`
  - `Invert`: `filter: invert(1)`
  - `FlipH` / `FlipV`: `transform: scaleX(-1)` / `scaleY(-1)`
  - `Glow`: `filter: drop-shadow(0 0 14px #ffd700)`
  - `Shadow` / `Bold Shadow` / `DropShadow`: bóng đổ mềm, bóng cứng và bóng đổ xa bằng `drop-shadow(...)`
  - `Blur`: `filter: blur(3px)`
  - `Mask` / `Alpha`: `contrast(1.8) brightness(0.85)` / `opacity(0.4)`
- **SVG Filter (`Wave`):** Khai báo `<svg><filter id="song">` sử dụng `feTurbulence` và `feDisplacementMap`, kết hợp `filter: url(#song)` và `transform: skewX(6deg)`.
- **Chữ ánh kim:** Dùng `linear-gradient` cùng `background-clip: text` và `color: transparent`.
- **Chuyển động mượt:** `transition: filter 0.35s ease, transform 0.35s ease;`.
- **CSS variables & Responsive Design:** Khai báo bảng màu trong `:root`, hỗ trợ màn hình nhỏ dưới `520px`.

## 3. Cấu trúc thư mục

```
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── hoahong.gif
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex20` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Khung trưng bày `.khung-anh` nền `#1c2226`, bo góc `12px`, hiển thị ảnh `images/hoahong.gif` và dòng chữ nghiêng ánh kim *"Special For You"*.
- Thanh điều khiển `.thanh-nut` gồm đủ 13 nút: `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`.
- Mặc định nút `Gray` được chọn (`grayscale(1)`) và sáng màu xanh `#0d6efd`.
- Bấm vào từng nút (hoặc dùng phím mũi tên trên bàn phím) sẽ chuyển sang hiệu ứng tương ứng với hiệu ứng chuyển tiếp mượt.

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML5, CSS3 Filter/Transform và SVG Filter (không cần JavaScript, tuân thủ đúng cấu trúc thư mục bắt buộc).
- Thẻ `<svg>` chứa bộ lọc `#song` được ẩn bằng kích thước `0 × 0` (không dùng `display: none`) để đảm bảo hiệu ứng `Wave` hoạt động trên mọi trình duyệt.
