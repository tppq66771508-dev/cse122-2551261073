# Bài 19 - Trang địa danh "Mũi Né – Huyền bí và quyến rũ"

## 1. Giới thiệu

Bài tập xây dựng trang giới thiệu địa danh **"Mũi Né – Huyền bí và quyến rũ"** theo bố cục 2 cột ảnh trái – chữ phải (`300px 1fr`). Trang làm nổi bật tiêu đề màu vàng đồng có bóng đổ kép (`text-shadow`), khung nội dung viền nét đứt màu cam và các từ khóa địa danh in đậm màu đỏ.

## 2. Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa `<main>`, `<article class="bai-viet">`, `<figure>`, `<section>`, `<header>`, `<span class="nhan-do">`.
- **CSS3 & CSS Grid:**
  - Khung 2 cột `.bai-viet`: rộng tối đa `880px`, `display: grid; grid-template-columns: 300px 1fr; gap: 28px;`.
  - Ảnh đồi cát `.bai-viet img`: rộng `100%`, bo góc `8px`, đổ bóng `0 8px 20px rgba(0, 0, 0, 0.2)`.
  - Tiêu đề `<h1>`: chữ `#C9A227`, cỡ `28px`, bóng đổ kép `text-shadow: 1px 1px 0 #ffffff, 2px 2px 4px rgba(0, 0, 0, 0.25)`.
  - Khung nội dung `.noi-dung`: viền `2px dashed #E07B00`, bo góc `8px`, `padding: 20px`.
  - Từ khóa `.nhan-do`: chữ `#C62828`, `font-weight: 700`.
- **CSS variables:** Khai báo bảng màu tập trung trong `:root`.
- **Responsive Design:** `@media (max-width: 720px)` chuyển bố cục từ 2 cột sang 1 cột trên màn hình nhỏ.

## 3. Cấu trúc thư mục

```
ex19/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── muine.jpg
    └── result.jpg
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex19` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Cột trái rộng `300px` hiển thị ảnh đồi cát Mũi Né bo góc `8px`, đổ bóng nổi khối.
- Cột phải gồm tiêu đề vàng đồng đổ bóng kép "Mũi Né – Huyền bí và quyến rũ" và khung viền nét đứt màu cam chứa 2 đoạn văn giới thiệu.
- Hai địa danh **Phan Thiết** (lần đầu) và **Hòn Rơm** được in đậm màu đỏ `#C62828`.
- Giao diện tự động chuyển về 1 cột gọn gàng trên màn hình nhỏ dưới `720px`.

### Ảnh kết quả

![Ảnh kết quả](images/result.jpg)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML5 và CSS3 (không sử dụng JavaScript).
- Các hình ảnh được lưu trực tiếp trong thư mục `images/`.
