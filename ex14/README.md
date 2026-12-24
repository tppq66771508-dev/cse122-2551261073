# Bài 14 - Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"

## 1. Giới thiệu

Bài tập xây dựng trang chuyên đề giới thiệu 6 kỳ quan thiên nhiên Việt Nam. Dữ liệu 6 kỳ quan được lưu trong một mảng đối tượng JavaScript, sau đó script tự sinh ra các thẻ giao diện và hiển thị trong lưới 3 cột × 2 hàng.

## 2. Công nghệ sử dụng

- **HTML5:** `<header>`, `<main>`, đoạn dẫn nhập `<p class="dan-nhap">` và vùng chứa lưới `<div class="luoi-ky-quan">`.
- **CSS3:** Dải tiêu đề nền xanh lá `#2E7D32`, tiêu đề chữ vàng `#FFEB3B`; đoạn dẫn nhập chữ `#1b5e20`, in nghiêng, có đường kẻ chân `#e0e6df`.
- **CSS Grid:** `grid-template-columns: repeat(3, 1fr)`, `gap: 18px`, `padding: 20px 24px`.
- **Thẻ kỳ quan:** `<article class="the">` viền `1px solid #e0e6df`, bo góc `8px`; ảnh cao `150px` với `object-fit: cover`, viền dưới `3px solid #2E7D32`; tiêu đề đánh số "1." đến "6." và đoạn mô tả.
- **JavaScript:** Mảng đối tượng `kyQuan`, dùng `document.createElement`, `textContent` và `replaceChildren` để kết xuất 6 thẻ từ dữ liệu.
- **Responsive Design:** 2 cột khi màn hình ≤ 800px, 1 cột khi ≤ 500px.

## 3. Cấu trúc thư mục

```
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── result.jpg
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex14` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Dải tiêu đề "6 kỳ quan thiên nhiên Việt Nam" nền xanh lá, chữ vàng, căn giữa.
- Đoạn dẫn nhập in nghiêng màu xanh đậm, có đường kẻ ngăn cách bên dưới.
- 6 thẻ kỳ quan được sinh tự động từ dữ liệu JavaScript: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha.
- Mỗi thẻ gồm ảnh cao 150px, tiêu đề đánh số và đoạn mô tả.
- Có thẻ `<noscript>` thông báo khi trình duyệt tắt JavaScript.

### Ảnh kết quả

![Ảnh kết quả](images/result.jpg)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML, CSS và JavaScript cơ bản.
- Sáu ảnh dùng chung bộ ảnh với bài 11.
- Nội dung thẻ được gán bằng `textContent`, không chèn HTML trực tiếp.