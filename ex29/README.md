# Bài 29 - Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## 1. Giới thiệu

Bài tập xây dựng giao diện **"Bảng kết quả học tập"** theo phong cách quản trị bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp các thành phần **Tables** (bảng đáp ứng có đầu bảng tối, tô xen kẽ và nổi dòng khi di chuột), **Badges** (huy hiệu học kỳ và trạng thái Đạt / Thi lại) và **Pagination** (thanh phân trang tương tác).

## 2. Công nghệ sử dụng

- **Bootstrap 6 (`6.0.0-alpha.2`) qua CDN:**
  - Nạp CSS từ jsDelivr và JS dạng ES module (`type="module"`).
  - Bố cục khung: `body.bg-1` → `.container` → `.card.shadow-sm` → `.card-body.p-7`.
  - Thanh tiêu đề: `.d-flex.justify-content-between.align-items-center.mb-5`, tiêu đề `h4.fw-bold.mb-0` và huy hiệu `span.badge.badge-lg.theme-primary`.
  - Bảng dữ liệu đáp ứng: `.table-responsive > table.table.table-striped.table-hover.align-middle`, đầu bảng `<thead data-bs-theme="dark">` (thay cho `.table-dark` ở v5), huy hiệu trạng thái `.badge.theme-success` và `.badge.theme-warning`.
  - Phân trang: `nav[aria-label] > ul.pagination.justify-content-center.mb-0` với `li.page-item > a.page-link`.
- **JavaScript ES Module:** Lắng nghe sự kiện `click` trên thanh phân trang để chuyển lớp `.active`, cập nhật `aria-current="page"` và bật/tắt trạng thái `.disabled` cho hai nút *Trước* / *Sau*.
- **CSS tùy chỉnh (`css/style.css`):** Giới hạn độ rộng khung `.result-card { max-width: 900px; }` và `white-space: nowrap` để bảng cuộn ngang gọn gàng trên màn hình hẹp (`375px`).

## 3. Cấu trúc thư mục

```
ex29/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex29` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server). Cần kết nối Internet để nạp Bootstrap 6 từ CDN.

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Thanh tiêu đề *"Bảng kết quả học tập"* kèm huy hiệu màu xanh *"Học kỳ 2 - 2026"*.
- Bảng 6 cột (`#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`) có đầu bảng nền tối, 5 dòng dữ liệu sinh viên tô sọc xen kẽ và nổi sáng khi di chuột.
- Huy hiệu trạng thái tự chọn màu chữ tương phản: **Đạt** (xanh lá `.theme-success`) và **Thi lại** (vàng `.theme-warning`).
- Thanh phân trang căn giữa (*Trước*, *1*, *2*, *3*, *Sau*) chuyển trang `.active` mượt mà khi bấm.
- Tự động xuất hiện thanh cuộn ngang khi thu hẹp xuống màn hình điện thoại (`375px`).

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành Bootstrap 6 (Tables, Badges & Pagination).
- Bài không dùng ảnh ngoài trong giao diện; thư mục `images/` chỉ chứa ảnh chụp kết quả cho README.
