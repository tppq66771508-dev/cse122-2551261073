# Bài 23 - Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## 1. Giới thiệu

Bài tập xây dựng trang **Thư viện ảnh — Hiệu ứng Hover** hiển thị 6 danh thắng Việt Nam trên lưới 3 cột. Mỗi ô ảnh có lớp phủ gradient đen mờ ghi tên địa danh ở đáy ảnh và hiệu ứng phóng to mượt mà (`scale(1.12)`) khi rê chuột vào mà không tràn ra ngoài đường viền bo góc nhờ `overflow: hidden`.

## 2. Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa `<main>`, `<header>`, `<figure class="o-anh">` và `<figcaption class="lop-phu">`.
- **CSS Grid:** `.luoi-anh` chia 3 cột đều nhau `grid-template-columns: repeat(3, 1fr); gap: 16px;` trong khung tối đa `1000px`.
- **Hover Zoom & Clipping:**
  - `.o-anh`: `border-radius: 12px; position: relative; overflow: hidden;` kèm đổ bóng mềm.
  - `.o-anh img`: cao `180px`, `object-fit: cover`, mặc định `transform: scale(1.02)`, `transition: transform 0.4s ease`.
  - `.o-anh:hover img`: phóng to `transform: scale(1.12)`.
- **Lớp phủ chú thích (`.lop-phu`):** `position: absolute; inset: auto 0 0 0;`, nền chuyển sắc `linear-gradient(transparent, rgba(0, 0, 0, 0.75))`, chữ `#ffffff`.
- **CSS variables & Responsive Design:** Khai báo màu trong `:root`; thu gọn thành 2 cột khi màn hình ≤ `800px` và 1 cột khi ≤ `520px`.

## 3. Cấu trúc thư mục

```
ex23/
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
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex23` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Hiển thị 6 danh thắng Việt Nam trên lưới 3 cột × 2 hàng: *Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*, *Fansipan*, *Đồng bằng sông Cửu Long* và *Động Phong Nha*.
- Mỗi ô ảnh bo góc `12px`, đổ bóng mềm, ảnh cao đồng đều `180px` không bị méo hình.
- Lớp phủ gradient đen mờ ở đáy mỗi ảnh hiển thị rõ tên địa danh bằng chữ trắng.
- Rê chuột vào từng ô (hoặc focus bằng bàn phím) làm ảnh phóng to mượt `1.12` lần nhưng vẫn gọn trong khung bo góc.

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML5 và CSS3 (không sử dụng JavaScript).
- Sáu ảnh danh thắng dùng chung bộ ảnh chuẩn từ bài 11, đã khai báo đầy đủ `width`, `height` và `alt`.
