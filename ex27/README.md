# Bài 27 - Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)

## 1. Giới thiệu

Bài tập xây dựng trang **"Danh lam thắng cảnh"** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: lưới **Card** đồng chiều cao, hộp thoại **Dialog** (dựa trên thẻ `<dialog>` gốc của trình duyệt) và **Accordion** (dựa trên cặp thẻ `<details>` / `<summary>` gốc không cần JavaScript).

## 2. Công nghệ sử dụng

- **Bootstrap 6 (`6.0.0-alpha.2`) qua CDN:**
  - Nạp CSS từ jsDelivr và JS dạng ES module (`type="module"`).
  - Lưới 3 thẻ đáp ứng: `row g-7` kết hợp `sm:col-6 lg:col-4` (1 cột trên điện thoại, 2 cột từ `576px`, 3 cột từ `1024px`).
  - Thẻ đồng chiều cao: `card h-100 shadow-sm`, ảnh `.card-img-top { height: 175px; object-fit: cover; }` trong `css/style.css`, nút `btn-solid theme-danger mt-auto w-100` gắn `data-bs-toggle="dialog"`, `data-bs-target="#md"`, `data-title`, `data-info`.
  - Accordion: `div.accordion.theme-primary#ac` gồm 2 thẻ `<details class="accordion-item" name="ac">` (cùng `name="ac"` nên mở mục này thì mục kia tự đóng) kèm `summary.accordion-header`, `svg.accordion-icon` và `div.accordion-body`.
  - Hộp thoại Dialog: `<dialog class="dialog" id="md">` gồm `.dialog-header` (`#mdTitle` + `.btn-close`), `.dialog-body#mdBody` và `.dialog-footer` (nút Đóng `data-bs-dismiss="dialog"`).
- **JavaScript ES Module:** Lắng nghe sự kiện `show.bs.dialog` trên `#md`, đọc `data-title` và `data-info` từ `event.relatedTarget` để cập nhật nội dung hộp thoại bằng `textContent`.

## 3. Cấu trúc thư mục

```
ex27/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex27` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server). Cần kết nối Internet để nạp Bootstrap 6 từ CDN.

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Tiêu đề *"Danh lam thắng cảnh"* căn giữa, chữ đỏ (`text-center fg-danger`) trên nền xám nhạt `bg-1`.
- 3 thẻ địa danh đồng chiều cao: **Hang Sơn Đoòng**, **Đồng bằng sông Cửu Long** và **Động Phong Nha**, ảnh cao đều `175px` và nút đỏ **Chi tiết** nằm thẳng hàng ở đáy thẻ.
- Bấm nút **Chi tiết** trên từng thẻ mở hộp thoại `<dialog>` hiển thị đúng tên, lịch trình và giá vé tham khảo của địa danh đó; đóng được bằng nút Đóng, dấu `×` hoặc phím `Esc`.
- Khối Accordion gồm 2 mục (*Kinh nghiệm du lịch* mặc định mở, *Chi phí dự kiến* mặc định đóng); mở mục thứ hai sẽ tự động đóng mục thứ nhất.

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành Bootstrap 6 Interactive Components (Card, Dialog & Accordion).
- Ba ảnh danh thắng được sao chép từ bộ ảnh chuẩn và khai báo đầy đủ `width`, `height`, `alt`.
