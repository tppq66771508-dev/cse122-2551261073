# Bài 21 - Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## 1. Giới thiệu

Bài tập xây dựng bố cục cổng thông tin **Hệ thống bài tập Lập trình Web** gồm 4 vùng rõ rệt (Banner trên cùng, Menu dọc bên trái, Nội dung chính ở giữa và Quảng cáo bên phải) bằng kỹ thuật **CSS Grid Areas**, thay thế hoàn toàn thẻ `<frameset>` lỗi thời. Giao diện tự động gộp về 1 cột trên thiết bị di động bằng `@media`.

## 2. Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa `<header class="banner">`, `<nav class="menu-doc">`, `<main>`, `<section>`, `<aside class="quang-cao">` kèm thuộc tính `aria-label`.
- **CSS Grid Areas:**
  - Khung `.khung-4-vung`: `grid-template-columns: 200px 1fr 160px;` và `grid-template-areas: "banner banner banner" "menu main qc";`.
  - Gán từng vùng bằng `grid-area`: `banner`, `menu`, `main`, `qc`.
- **Flexbox & CSS3:**
  - Banner: `display: flex; align-items: center; gap: 16px;`, nền `#C62828` kết hợp ảnh nền `banner-bg.jpg`.
  - Menu dọc: nền gradient đỏ `#C62828` → `#8E0000`, các liên kết dạng `display: block` có viền dưới mờ.
  - Nội dung chính: nền `#FFFFFF`, hộp menu con `.hop-vang` nền `#FFE082` và khung `.khung-nd`.
  - Quảng cáo: `display: flex; flex-direction: column; gap: 14px;` chứa 2 banner dọc.
  - Chuyển đổi nội dung mục bài tập bằng CSS `:target` kết hợp `:has()` (mọi liên kết đều có đích đến thật, không cần JavaScript).
- **CSS variables:** Khai báo bảng màu tập trung trong `:root`.
- **Responsive Design:** `@media (max-width: 768px)` gộp bố cục thành 1 cột theo thứ tự `banner` → `menu` → `main` → `qc`.

## 3. Cấu trúc thư mục

```
ex21/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── logo.gif
    ├── banner-bg.jpg
    ├── ad-01.gif
    ├── ad-02.gif
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex21` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Bố cục 4 vùng chuẩn theo bản đồ `grid-template-areas` trên màn hình máy tính.
- Vùng Banner hiển thị logo và tiêu đề *"Hệ thống bài tập Lập trình Web"* trên nền đỏ kết hợp ảnh nền.
- Vùng Menu dọc bên trái gồm 4 liên kết chủ đề; bấm vào từng mục sẽ chuyển nội dung hiển thị tương ứng trong `<main>`.
- Vùng Nội dung chính hiển thị mặc định *"Bài tập HTML cơ bản"*, hộp vàng `.hop-vang` gồm 3 mục con (*Đảo chuỗi*, *Phân tích chuỗi*, *Tìm và thay thế*) và khung `.khung-nd` bên dưới.
- Vùng Quảng cáo bên phải rộng `160px` hiển thị 2 banner dọc.
- Trên màn hình ≤ `768px`, toàn bộ 4 vùng tự gộp về 1 cột dễ đọc.

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML5 và CSS3 (không sử dụng JavaScript, tuân thủ đúng cấu trúc nộp bài).
- Các tệp hình ảnh trong `images/` được đặt tên bằng tiếng Anh chữ thường, nối bằng dấu gạch ngang (`logo.gif`, `banner-bg.jpg`, `ad-01.gif`, `ad-02.gif`) theo quy chuẩn đặt tên của môn học.
