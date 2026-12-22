# Bài 10 - Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

## 1. Giới thiệu

Bài tập xây dựng trang biểu mẫu liên hệ "Liên hệ với chúng tôi". Biểu mẫu gồm các ô nhập họ tên, email, số điện thoại, danh sách chọn chủ đề, ô nội dung nhiều dòng, hộp kiểm đồng ý nhận email phản hồi và hai nút Gửi liên hệ / Nhập lại. Bố cục lưới 2 cột cho các trường ngắn.

## 2. Công nghệ sử dụng

- **HTML5 Form:** `<form>`, `<label for="...">` liên kết với `<input id="...">`, các kiểu nhập `text`, `email`, `tel`, `<select>`, `<textarea rows="4">`, `<input type="checkbox">`, nút `submit` và `reset`.
- **Kiểm tra dữ liệu có sẵn của HTML5:** thuộc tính `required`, `autocomplete`, `pattern` cho số điện thoại.
- **CSS3:** Khung thẻ form rộng tối đa `660px`, bo góc `12px`, `overflow: hidden`, đổ bóng; đầu thẻ nền `#0f766e` chữ trắng.
- **CSS Grid:** Hàng 2 cột `display: grid; grid-template-columns: 1fr 1fr; gap: 16px`.
- **Flexbox:** Căn hộp kiểm với nhãn và xếp hai nút bấm.
- **CSS variables:** Khai báo màu trong `:root`.
- **Responsive Design:** `@media (max-width: 600px)`: các hàng chuyển thành 1 cột, nút xếp dọc.

## 3. Cấu trúc thư mục

```
ex10/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── result.png
```

## 4. Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex10` bằng Visual Studio Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng extension Live Server (Open with Live Server).

## 5. Kết quả thực hiện

Trang web hoàn thành với các chức năng và đặc điểm:

- Đầu thẻ nền xanh cổ vịt `#0f766e` gồm tiêu đề "Liên hệ với chúng tôi" và mô tả phản hồi trong 24 giờ.
- Hàng 1: Họ và tên (`type="text"`) và Email (`type="email"`).
- Hàng 2: Số điện thoại (`type="tel"`) và Chủ đề (`<select>`: Hỏi về khoá học, Hỗ trợ kỹ thuật, Khác).
- Hàng 3: Nội dung (`<textarea rows="4">`) rộng toàn chiều ngang.
- Hàng 4: Hộp kiểm "Tôi đồng ý nhận email phản hồi."
- Hàng 5: Nút **Gửi liên hệ** (`submit`, nền `#0f766e`) và **Nhập lại** (`reset`, nền `#e2e8f0`).
- Mọi `<label>` đều gắn với ô nhập qua `for`/`id`, bấm vào nhãn sẽ focus vào ô tương ứng.
- Tên class, thư mục và tệp đặt bằng tiếng Anh, không dấu (riêng các class cấu trúc `the-form`, `dong-2-cot` giữ theo đặc tả đề bài).

### Ảnh kết quả

![Ảnh kết quả](images/result.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Tạ Phùng Phú Quang
- **Mã sinh viên:** 2551261073
- **Lớp:** 67TTNT2
- **Môn học:** CSE122

## 7. Ghi chú

- Đây là bài tập thực hành HTML và CSS cơ bản, không dùng JavaScript và không dùng ảnh ngoài.
- Biểu mẫu chưa có máy chủ xử lý nên `action="#"`; dữ liệu chỉ được kiểm tra phía trình duyệt.
- Thư mục `images/` chỉ chứa ảnh chụp kết quả cho README (thêm sau khi chạy bằng Live Server).