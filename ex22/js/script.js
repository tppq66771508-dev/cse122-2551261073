"use strict";

const congGat = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");
const KHOA_LUU = "ex22-che-do";

function apDungCheDo(laToi) {
    document.body.classList.toggle("toi", laToi);
    congGat.setAttribute("aria-checked", String(laToi));
    trangThai.textContent = laToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

function luuCheDo(laToi) {
    try {
        localStorage.setItem(KHOA_LUU, laToi ? "toi" : "sang");
    } catch (loi) {
        // Bỏ qua nếu trình duyệt chặn localStorage
    }
}

function docCheDoDaLuu() {
    try {
        return localStorage.getItem(KHOA_LUU);
    } catch (loi) {
        return null;
    }
}

congGat.addEventListener("click", function () {
    const laToiMoi = !document.body.classList.contains("toi");
    apDungCheDo(laToiMoi);
    luuCheDo(laToiMoi);
});

// Khởi tạo: dùng chế độ đã lưu nếu có, mặc định chế độ Tối giống mẫu
const daLuu = docCheDoDaLuu();
if (daLuu === "sang") {
    apDungCheDo(false);
} else {
    apDungCheDo(true);
}
