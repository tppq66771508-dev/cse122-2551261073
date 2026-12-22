# Bài 11 - Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

## 1. Giới thiệu

Bài tập xây dựng thư viện ảnh giới thiệu 6 danh thắng nổi tiếng tại Việt Nam. Trang web sử dụng cặp thẻ ngữ nghĩa HTML5 `<figure>` và `<figcaption>` để hiển thị hình ảnh kèm chú thích, kết hợp CSS Grid để tạo bố cục lưới 3 cột × 2 hàng đồng đều.

## 2. Công nghệ sử dụng

- **HTML5:** Sử dụng các thẻ `<figure>` và `<figcaption>` để đóng gói hình ảnh và chú thích; `<main>`, `<header>` cho cấu trúc trang.
- **CSS3:** Giao diện nền tối `#0f172a`, chữ sáng `#e2e8f0`, mô tả phụ màu xám xanh `#94a3b8`.
- **CSS Grid:** Lưới ảnh `grid-template-columns: repeat(3, 1fr)`, khoảng cách `gap: 18px`.
- **Image Styling:** Dùng `height: 170px` và `object-fit: cover` để đồng bộ chiều cao ảnh mà không bị méo; `display: block` để xóa khe hở dưới ảnh.
- **Reset margin:** Đặt `margin: 0` cho `<figure>` để xóa lề mặc định 40px của trình duyệt.
- **CSS variables:** Khai báo màu trong `:root`.
- **Responsive Design:** 2 cột khi màn hình ≤ 800px, 1 cột khi ≤ 500px.

## 3. Cấu trúc thư mục

```
ex11/
├── index.html
├── README.md
├── css/
│   └── style.css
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
2. Mở thư mục `ex11` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Hiển thị thư viện ảnh gồm 6 danh thắng tiêu biểu của Việt Nam.
- Sử dụng thẻ `<figure>` để nhóm hình ảnh và chú thích.
- Sử dụng thẻ `<figcaption>` hiển thị tên từng danh thắng ("Hình 1. Vịnh Hạ Long" … "Hình 6. Động Phong Nha").
- Mỗi thẻ `<figure>` nền `#1e293b`, bo góc `10px`.
- Bố cục lưới 3 cột × 2 hàng, khung rộng tối đa `1000px`, căn giữa bằng `margin: 0 auto`.
- Cả 6 ảnh có kích thước gốc khác nhau nhưng đều cao đúng `170px` và không bị méo hình.
- Mỗi ảnh có thuộc tính `alt` mô tả nội dung.

### Ảnh kết quả

![Ảnh kết quả](images/result.jpg)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML và CSS cơ bản.
- Các hình ảnh được lưu trực tiếp trong thư mục `images/`.
- Trang web tập trung vào việc sử dụng thẻ ngữ nghĩa HTML5 và kỹ thuật bố cục CSS Grid.