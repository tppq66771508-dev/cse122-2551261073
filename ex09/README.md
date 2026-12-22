# Bài 09 - Trang Hồ sơ cá nhân trực tuyến (CV Online)

## 1. Giới thiệu

Bài tập xây dựng trang hồ sơ cá nhân (CV) của sinh viên gồm 2 cột: cột trái màu xanh chứa avatar chữ viết tắt, họ tên, chức danh và thông tin liên hệ; cột phải nền trắng chứa giới thiệu, kỹ năng, học vấn và liên kết. Avatar được vẽ hoàn toàn bằng CSS, không dùng ảnh ngoài.

## 2. Công nghệ sử dụng

- **HTML5:** Dùng các thẻ ngữ nghĩa `<article>`, `<aside>`, `<main>`, `<section>`.
- **CSS3:** Thiết kế giao diện, màu sắc, đổ bóng và bo góc cho thẻ CV.
- **CSS Grid:** Khung thẻ CV chia 2 cột `grid-template-columns: 280px 1fr`, rộng tối đa `860px`, bo góc `12px`, `overflow: hidden`.
- **Linear gradient:** Nền cột trái `linear-gradient(180deg, #1565C0, #0d3f7a)`, chữ trắng.
- **Flexbox:** Vẽ avatar tròn `110px × 110px` (`border-radius: 50%`, căn giữa chữ "NA") và danh sách kỹ năng dạng chip (`border-radius: 999px`).
- **CSS variables:** Khai báo màu chủ đạo trong `:root`.
- **Responsive Design:** Dùng `@media (max-width: 700px)`: thẻ CV chuyển thành 1 cột.

## 3. Cấu trúc thư mục

```
ex09/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex09` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Thẻ CV 2 cột bằng CSS Grid, bo góc và đổ bóng.
- Cột trái nền gradient xanh `#1565C0` → `#0d3f7a`, chữ trắng, căn giữa avatar và tên.
- Avatar chữ "NA" hình tròn, nền trắng, chữ xanh `#1565C0`, vẽ hoàn toàn bằng CSS.
- Họ tên **Nguyễn Văn An**, chức danh *Sinh viên CNTT · K67*.
- Danh sách thông tin liên hệ: Email, điện thoại, địa chỉ, GitHub, căn trái.
- Cột phải gồm 4 mục: Giới thiệu, Kỹ năng, Học vấn, Liên kết; tiêu đề mục màu `#1565C0`, gạch chân `2px solid #e3ebf5`.
- Kỹ năng gồm 5 chip bo tròn: HTML5, CSS3, JavaScript, Bootstrap, Git.
- Tên class, tên thư mục và tệp đặt bằng tiếng Anh, không dấu.
- Giao diện tự co giãn thành 1 cột trên màn hình nhỏ.

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** [điền họ tên]
- **Mã sinh viên:** 2551261073
- **Lớp:** [điền lớp]
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML và CSS cơ bản.
- Bài không dùng ảnh ngoài trong trang; avatar vẽ bằng CSS. Thư mục `images/` chỉ chứa ảnh chụp kết quả cho README.
- Các liên kết Portfolio, Facebook, LinkedIn đang để `href="#"`.