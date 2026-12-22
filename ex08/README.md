# Bài 08 - Cổng thông tin chuyên mục "Ai? Cái gì? Ở đâu?"

## 1. Giới thiệu

Bài tập xây dựng trang cổng thông tin gồm nhiều chuyên mục (Tình yêu và gia đình, Sức khỏe, Du lịch, Ẩm thực, Âm nhạc). Trang có menu dọc bên trái để nhảy nhanh tới từng chuyên mục, vùng nội dung chính hiển thị danh sách bài viết ngắn kèm ảnh minh họa bên phải, sử dụng thẻ ngữ nghĩa HTML5 và CSS Grid/Flexbox để tạo bố cục.

## 2. Công nghệ sử dụng

- **HTML5:** Dùng các thẻ ngữ nghĩa `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`.
- **CSS3:** Thiết kế giao diện, màu sắc, định dạng tiêu đề chuyên mục và danh sách bài viết.
- **CSS Grid:** Chia trang thành 2 cột: menu cố định `210px` và nội dung chính `1fr`.
- **Flexbox:** Mỗi bài viết gồm phần chữ bên trái và ảnh rộng `140px` bên phải.
- **Liên kết neo:** Menu dùng `href="#love-family"`, `#health`, `#food`, `#music`; liên kết "Về đầu trang" dùng `href="#top"`.
- **Cuộn mượt:** Sử dụng `scroll-behavior: smooth`.
- **CSS variables:** Khai báo màu chủ đạo trong `:root` (`--primary`, `--page-bg`, `--sidebar-bg`, `--border`).
- **Responsive Design:** Dùng `@media (max-width: 700px)`: menu chuyển lên trên, ảnh xuống dưới bài viết.

## 3. Cấu trúc thư mục

```
ex08/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── trau-cau.jpg
    ├── com-trua.jpg
    ├── suc-khoe-03.jpg
    ├── no-smoke.jpg
    ├── am-thuc.jpg
    ├── nhac-thieu-nhi.jpg
    ├── nhac-dan-ca.jpg
    ├── result-1.jpg
    └── result-2.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex08` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Menu dọc bên trái (`<nav>`) liệt kê 5 liên kết neo tới từng chuyên mục.
- Vùng nội dung chính (`<main>`) gồm các chuyên mục, mỗi chuyên mục có thanh tiêu đề nền xanh `#1668C1` chữ trắng.
- Mỗi bài viết gồm tiêu đề xanh, đoạn tóm tắt bên trái và ảnh minh họa rộng `140px` bên phải.
- Có liên kết "Về đầu trang" ở cuối mỗi chuyên mục, cuộn trang mượt.
- Mỗi ảnh khai báo `width`, `height` trong HTML để tránh giật bố cục khi tải.
- Tên class, tên thư mục và tên tệp đặt bằng tiếng Anh, không dấu.
- Giao diện tự co giãn trên màn hình nhỏ.

### Ảnh kết quả

![Ảnh kết quả 1](images/result-1.jpg)

![Ảnh kết quả 2](images/result-2.png)

## 6. Thông tin sinh viên

- **Họ và tên:** [điền họ tên]
- **Mã sinh viên:** 2551261073
- **Lớp:** [điền lớp]
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML và CSS cơ bản.
- Các hình ảnh được lưu trực tiếp trong thư mục `images/`.
- Mục "Du lịch" có trên menu nhưng đề bài không yêu cầu nội dung cho chuyên mục này.