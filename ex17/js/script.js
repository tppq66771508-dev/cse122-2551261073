"use strict";

const formDk = document.getElementById("form-dk");
const inputHoTen = document.getElementById("ho-ten");
const inputEmail = document.getElementById("email");
const inputMatKhau = document.getElementById("mat-khau");
const inputXacNhan = document.getElementById("xac-nhan");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const ketQuaDk = document.getElementById("ket-qua-dk");

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datLoi(input, tb, noiDung) {
    input.classList.remove("ok");
    input.classList.add("loi");
    input.setAttribute("aria-invalid", "true");
    tb.className = "tb loi";
    tb.textContent = "✗ " + noiDung;
}

function datHopLe(input, tb) {
    input.classList.remove("loi");
    input.classList.add("ok");
    input.setAttribute("aria-invalid", "false");
    tb.className = "tb ok";
    tb.textContent = "✓ Hợp lệ";
}

function anKetQua() {
    ketQuaDk.classList.remove("hien");
    ketQuaDk.textContent = "";
}

function kiemTraHoTen() {
    const giaTri = inputHoTen.value.trim();
    if (giaTri === "") {
        datLoi(inputHoTen, tbHoTen, "Họ và tên không được để trống");
        return false;
    }
    if (giaTri.length < 2) {
        datLoi(inputHoTen, tbHoTen, "Họ và tên phải có ít nhất 2 ký tự");
        return false;
    }
    datHopLe(inputHoTen, tbHoTen);
    return true;
}

function kiemTraEmail() {
    const giaTri = inputEmail.value.trim();
    if (giaTri === "") {
        datLoi(inputEmail, tbEmail, "Email không được để trống");
        return false;
    }
    if (!giaTri.includes("@")) {
        datLoi(inputEmail, tbEmail, "Email không hợp lệ (thiếu ký tự @)");
        return false;
    }
    const phan = giaTri.split("@");
    if (phan.length !== 2 || phan[0] === "") {
        datLoi(inputEmail, tbEmail, "Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)");
        return false;
    }
    if (phan[1] === "" || !phan[1].includes(".")) {
        datLoi(inputEmail, tbEmail, "Email không hợp lệ (thiếu tên miền)");
        return false;
    }
    if (!REGEX_EMAIL.test(giaTri)) {
        datLoi(inputEmail, tbEmail, "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)");
        return false;
    }
    datHopLe(inputEmail, tbEmail);
    return true;
}

function kiemTraMatKhau() {
    const giaTri = inputMatKhau.value;
    if (giaTri === "") {
        datLoi(inputMatKhau, tbMatKhau, "Mật khẩu không được để trống");
        return false;
    }
    if (giaTri.length < 6) {
        datLoi(inputMatKhau, tbMatKhau, "Mật khẩu phải có ít nhất 6 ký tự");
        return false;
    }
    datHopLe(inputMatKhau, tbMatKhau);
    return true;
}

function kiemTraXacNhan() {
    const giaTri = inputXacNhan.value;
    if (giaTri === "") {
        datLoi(inputXacNhan, tbXacNhan, "Vui lòng xác nhận mật khẩu");
        return false;
    }
    if (giaTri !== inputMatKhau.value) {
        datLoi(inputXacNhan, tbXacNhan, "Mật khẩu xác nhận không khớp");
        return false;
    }
    datHopLe(inputXacNhan, tbXacNhan);
    return true;
}

/* Kiểm tra trực tiếp khi người dùng gõ sửa (input event) */
inputHoTen.addEventListener("input", function () {
    anKetQua();
    kiemTraHoTen();
});

inputEmail.addEventListener("input", function () {
    anKetQua();
    kiemTraEmail();
});

inputMatKhau.addEventListener("input", function () {
    anKetQua();
    kiemTraMatKhau();
    if (inputXacNhan.value !== "" || inputXacNhan.classList.contains("loi") || inputXacNhan.classList.contains("ok")) {
        kiemTraXacNhan();
    }
});

inputXacNhan.addEventListener("input", function () {
    anKetQua();
    kiemTraXacNhan();
});

/* Kiểm tra toàn bộ khi bấm nút Đăng ký */
formDk.addEventListener("submit", function (event) {
    event.preventDefault();

    const okHoTen = kiemTraHoTen();
    const okEmail = kiemTraEmail();
    const okMatKhau = kiemTraMatKhau();
    const okXacNhan = kiemTraXacNhan();

    if (okHoTen && okEmail && okMatKhau && okXacNhan) {
        ketQuaDk.textContent = "✓ Đăng ký tài khoản thành công cho " + inputHoTen.value.trim() + "!";
        ketQuaDk.classList.add("hien");
        return;
    }

    anKetQua();
    const oLoiDauTien = formDk.querySelector("input.loi");
    if (oLoiDauTien) {
        oLoiDauTien.focus();
    }
});
