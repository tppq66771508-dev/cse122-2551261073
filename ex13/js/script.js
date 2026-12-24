"use strict";

const khungDongHo = document.getElementById("dong-ho");
const loiChao = document.getElementById("loi-chao");

// Thứ tự 8 ảnh: giờ (2), :, phút (2), :, giây (2)
const CAU_TRUC = ["so", "so", "dau", "so", "so", "dau", "so", "so"];
const anh = CAU_TRUC.map(function (loai) {
    const img = document.createElement("img");
    if (loai === "dau") {
        img.src = "images/haicham.gif";
        img.alt = ":";
    }
    khungDongHo.appendChild(img);
    return img;
});

// Ghép chuỗi hhmmss thành 6 ảnh số, bỏ qua 2 ảnh dấu hai chấm
function datAnhSo(chuoiSo) {
    let viTri = 0;
    anh.forEach(function (img, i) {
        if (CAU_TRUC[i] === "so") {
            const chuSo = chuoiSo.charAt(viTri);
            img.src = "images/0" + chuSo + ".gif";
            img.alt = chuSo;
            viTri += 1;
        }
    });
}

function hai(n) {
    // Tách chục (Math.floor(n / 10)) và đơn vị (n % 10)
    return String(Math.floor(n / 10)) + String(n % 10);
}

function layLoiChao(gio) {
    if (gio < 12) {
        return "Chào buổi sáng";
    }
    if (gio < 18) {
        return "Chào buổi chiều";
    }
    return "Chào buổi tối";
}

function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    datAnhSo(hai(gio) + hai(bayGio.getMinutes()) + hai(bayGio.getSeconds()));
    loiChao.textContent = layLoiChao(gio);
}

capNhat();                    // hiển thị ngay khi mở trang
setInterval(capNhat, 1000);   // sau đó tự nhảy mỗi giây