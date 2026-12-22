"use strict";

const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");
const loiChao = document.getElementById("loi-chao");
const thongBaoLoi = document.getElementById("thong-bao-loi");

const elNam = document.querySelector("#ket-qua .nam");
const elThang = document.querySelector("#ket-qua .thang");
const elNgay = document.querySelector("#ket-qua .ngay");
const elThu = document.querySelector("#ket-qua .thu");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

// Lời chào theo giờ thực tế của máy tính
function layLoiChao() {
    const gio = new Date().getHours();
    if (gio < 12) {
        return "Chào buổi sáng!";
    }
    if (gio < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

// Tạo Date hợp lệ; trả về null nếu ngày không tồn tại (ví dụ 31/02)
function taoNgay(nam, thang, ngay) {
    const date = new Date(2000, 0, 1);
    date.setFullYear(nam, thang - 1, ngay); // setFullYear để hỗ trợ năm < 100
    const hopLe = date.getFullYear() === nam
        && date.getMonth() === thang - 1
        && date.getDate() === ngay;
    return hopLe ? date : null;
}

function hienThiLich(date) {
    elNam.textContent = date.getFullYear();
    elThang.textContent = "Tháng " + (date.getMonth() + 1);
    elNgay.textContent = date.getDate();
    elThu.textContent = dinhDangThu.format(date);
}

formLich.addEventListener("submit", function (event) {
    event.preventDefault(); // không tải lại trang

    const ngay = Number(inputNgay.value);
    const thang = Number(inputThang.value);
    const nam = Number(inputNam.value);

    if (![ngay, thang, nam].every(Number.isInteger)
        || inputNgay.value === "" || inputThang.value === "" || inputNam.value === "") {
        thongBaoLoi.textContent = "Vui lòng nhập đủ Ngày, Tháng, Năm bằng số nguyên.";
        return;
    }

    if (nam < 1 || nam > 9999) {
        thongBaoLoi.textContent = "Năm phải nằm trong khoảng từ 1 đến 9999.";
        return;
    }

    const date = taoNgay(nam, thang, ngay);
    if (date === null) {
        thongBaoLoi.textContent = "Ngày " + ngay + "/" + thang + "/" + nam + " không tồn tại. Vui lòng kiểm tra lại.";
        return;
    }

    thongBaoLoi.textContent = "";
    hienThiLich(date);
    loiChao.textContent = layLoiChao();
});

