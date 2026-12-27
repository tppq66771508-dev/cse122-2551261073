# Bài 28 - Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## 1. Giới thiệu

Bài tập xây dựng trang giới thiệu hành trình du lịch **"Khám phá điểm đến"** kết hợp hai thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: **Carousel** (trình chiếu 3 ảnh dựng trên CSS `scroll-snap` kèm hộp chú thích bán trong suốt) và **Nav Pills / Tab Content** (chuyển đổi 3 tab *Giới thiệu*, *Lịch trình*, *Chi phí*).

## 2. Công nghệ sử dụng

- **Bootstrap 6 (`6.0.0-alpha.2`) qua CDN:**
  - Nạp CSS từ jsDelivr và JS dạng ES module (`type="module"`).
  - Bộ trình chiếu: `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` kèm `data-bs-autoplay="true"`.
  - Hộp chú thích tự dựng bằng tiện ích v6 trên từng `.carousel-item.position-relative`: `position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white text-center rounded px-7 py-3`.
  - Hàng điều khiển `.carousel-overlay-controls`: nút lùi/tiến `btn-icon btn-subtle theme-secondary` (`carousel-icon-prev` / `carousel-icon-next`) và 3 chỉ mục `.carousel-indicators`.
  - Chuyển đổi tab: `ul.nav.nav-pills` căn giữa bằng `d-flex justify-content-center mt-9`, các nút `button.nav-link` dùng `data-bs-toggle="tab"` và khung nội dung `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm`.
- **CSS tùy chỉnh (`css/style.css`):** Giới hạn `.container { max-width: 900px; }` và đồng bộ chiều cao ảnh slide `.carousel-item img { height: 360px; object-fit: cover; }`.

## 3. Cấu trúc thư mục

```
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex28` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server). Cần kết nối Internet để nạp Bootstrap 6 từ CDN.

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Tiêu đề *"Khám phá điểm đến"* căn giữa, chữ xanh đậm (`fg-primary fw-bold`) trong khung tối đa `900px` trên nền `.bg-1`.
- Carousel trình chiếu 3 địa danh (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*) với ảnh cao đồng đều `360px`, hộp chú thích nền đen mờ 50%, nút lùi/tiến, 3 chấm chỉ mục và tự động chạy.
- Thanh chuyển đổi 3 tab dạng viên thuốc (*Giới thiệu*, *Lịch trình*, *Chi phí*) căn giữa phía dưới Carousel; bấm từng tab sẽ chuyển đổi nội dung tương ứng trong khung `.tab-content`.

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành Bootstrap 6 Carousel & Tabs (chỉ dùng HTML, CSS và JS module từ CDN Bootstrap 6).
- Ba ảnh slide dùng chung bộ ảnh danh thắng chuẩn và đã khai báo đầy đủ `width`, `height`, `alt`.
