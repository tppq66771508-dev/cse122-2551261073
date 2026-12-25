# Bài 18 - Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột

## 1. Giới thiệu

Bài tập xây dựng trang bài báo ẩm thực giới thiệu **"Bông điên điển – Món ngon mùa nước nổi"** kèm hộp chuyên đề **"Hương vị miền Nam"**. Trang sử dụng CSS Grid 2 cột tỉ lệ `2fr : 1fr` cho nội dung và ảnh minh họa, kỹ thuật chữ cái đầu rơi (Drop Cap) chỉ áp dụng cho đoạn văn đầu tiên và chia danh sách 7 đặc sản thành 2 cột tự động bằng thuộc tính `columns: 2`.

## 2. Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa `<main>`, `<article>`, `<header>`, `<figure>`, `<aside class="hop-phu">` kèm `aria-label`.
- **CSS3:**
  - Tiêu đề 2 dòng `<h1>...<span>...</span></h1>` màu `#E65100`, cỡ `30px` (`span` cỡ `0.6em`, nét thường).
  - Bố cục bài báo 2 cột `.cot-bai` dùng `display: grid; grid-template-columns: 2fr 1fr; gap: 24px;`.
  - Drop Cap đoạn 1 bằng `.cot-bai p:first-of-type::first-letter` (màu `#E65100`, cỡ `3rem`, `float: left`).
  - Ảnh minh họa bo góc `8px`.
  - Hộp `<aside class="hop-phu">` viền `2px solid #2E7D32`, nền `#f4fbf4`, bo góc `8px`, `padding: 16px 20px`, `margin-top: 20px`.
  - Danh sách 7 món chia 2 cột bằng `columns: 2; column-gap: 32px;` kết hợp `break-inside: avoid` (tự chia 4 mục cột trái, 3 mục cột phải).
- **CSS variables:** Khai báo bảng màu tập trung trong `:root`.
- **Responsive Design:** `@media (max-width: 700px)` chuyển bài viết và danh sách về 1 cột trên màn hình nhỏ.

## 3. Cấu trúc thư mục

```
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── dien-dien.jpg
    └── result.jpg
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex18` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Tiêu đề chính 2 dòng màu cam đậm `#E65100`: "Bông điên điển" (`30px`, đậm) và "Món ngon mùa nước nổi" (`0.6em`, nét thường).
- Phần bài viết chia 2 cột tỉ lệ `2fr : 1fr`: cột trái gồm 2 đoạn văn, chỉ đoạn đầu có chữ cái **M** phóng to màu cam (`3rem`); cột phải là ảnh minh họa bo góc `8px`.
- Hộp phụ "Hương vị miền Nam" viền xanh lá, nền xanh nhạt `#f4fbf4`, tiêu đề xanh in nghiêng, danh sách 7 đặc sản tự chia thành 2 cột (4 mục trái, 3 mục phải).
- Giao diện tự co giãn về 1 cột trên màn hình nhỏ dưới `700px`.

### Ảnh kết quả

![Ảnh kết quả](images/result.jpg)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML5 và CSS3 (không sử dụng JavaScript).
- Ảnh minh họa `dien-dien.jpg` đặt tên chữ thường nối bằng dấu gạch ngang theo quy chuẩn nộp bài.
- Font chữ `"Times New Roman"` giúp hiển thị tiếng Việt in nghiêng rõ dấu trên mọi hệ điều hành.
