"use strict";

const frmClb = document.getElementById("frmClb");
const inputHoTen = document.getElementById("hoTen");
const inputMaSv = document.getElementById("maSv");
const selectLop = document.getElementById("lop");
const ketQua = document.getElementById("ketQua");

function anThongBao() {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";
}

frmClb.addEventListener("submit", function (e) {
    e.preventDefault();

    // Chuẩn hóa khoảng trắng đầu/cuối cho các ô văn bản bắt buộc
    inputHoTen.value = inputHoTen.value.trim();
    inputMaSv.value = inputMaSv.value.trim();

    if (!frmClb.checkValidity()) {
        anThongBao();
        frmClb.reportValidity();
        return;
    }

    const hoTen = inputHoTen.value;
    const maSv = inputMaSv.value;
    const lop = selectLop.value;
    const radioChon = frmClb.querySelector('input[name="kn"]:checked');
    const kyNang = radioChon ? radioChon.value : "";

    ketQua.textContent =
        "Đăng ký thành công: " + hoTen + " (" + maSv + " - " + lop + ") | Kỹ năng: " + kyNang;
    ketQua.classList.remove("d-none");
});

frmClb.addEventListener("reset", function () {
    anThongBao();
});
