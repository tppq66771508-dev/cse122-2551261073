"use strict";

const elPhepTinh = document.getElementById("phep-tinh");
const elKetQua = document.getElementById("ket-qua");
const luoiPhim = document.getElementById("luoi-phim");

const TOAN_TU = ["+", "−", "×", "÷"];
let bieuThuc = "";        // biểu thức đang nhập (dùng ký hiệu + − × ÷ % ( ))
let vuaTinhXong = false;  // true khi vừa bấm "="

/* ---------- Bộ tính biểu thức (không dùng eval) ---------- */

function tachToken(chuoi) {
    const kq = [];
    let i = 0;
    while (i < chuoi.length) {
        const ch = chuoi[i];
        if (/[0-9.]/.test(ch)) {
            let so = "";
            while (i < chuoi.length && /[0-9.]/.test(chuoi[i])) {
                so += chuoi[i];
                i += 1;
            }
            if ((so.match(/\./g) || []).length > 1 || so === ".") {
                throw new Error("so khong hop le");
            }
            kq.push({ loai: "so", giaTri: parseFloat(so) });
            continue;
        }
        if ("+−×÷%()".includes(ch)) {
            kq.push({ loai: ch });
            i += 1;
            continue;
        }
        throw new Error("ky tu la");
    }
    return kq;
}

function tinhBieuThuc(chuoi) {
    // Bỏ toán tử thừa ở cuối, tự đóng ngoặc còn thiếu
    let s = chuoi;
    while (s.length > 0 && TOAN_TU.includes(s[s.length - 1])) {
        s = s.slice(0, -1);
    }
    const mo = (s.match(/\(/g) || []).length;
    const dong = (s.match(/\)/g) || []).length;
    s += ")".repeat(Math.max(0, mo - dong));

    const tokens = tachToken(s);
    let vt = 0;

    function xem() {
        return tokens[vt] ? tokens[vt].loai : null;
    }

    function bieuThucCong() {
        let giaTri = hangNhan();
        while (xem() === "+" || xem() === "−") {
            const op = tokens[vt].loai;
            vt += 1;
            const phai = hangNhan();
            giaTri = op === "+" ? giaTri + phai : giaTri - phai;
        }
        return giaTri;
    }

    function hangNhan() {
        let giaTri = donNguyen();
        while (xem() === "×" || xem() === "÷") {
            const op = tokens[vt].loai;
            vt += 1;
            const phai = donNguyen();
            giaTri = op === "×" ? giaTri * phai : giaTri / phai;
        }
        return giaTri;
    }

    function donNguyen() {
        if (xem() === "−") {
            vt += 1;
            return -donNguyen();
        }
        if (xem() === "+") {
            vt += 1;
            return donNguyen();
        }
        let giaTri = coSo();
        while (xem() === "%") {
            vt += 1;
            giaTri /= 100;
        }
        return giaTri;
    }

    function coSo() {
        const t = tokens[vt];
        if (!t) {
            throw new Error("thieu so");
        }
        if (t.loai === "so") {
            vt += 1;
            return t.giaTri;
        }
        if (t.loai === "(") {
            vt += 1;
            const giaTri = bieuThucCong();
            if (xem() !== ")") {
                throw new Error("thieu ngoac");
            }
            vt += 1;
            return giaTri;
        }
        throw new Error("sai cu phap");
    }

    const ketQua = bieuThucCong();
    if (vt !== tokens.length) {
        throw new Error("thua ky tu");
    }
    return ketQua;
}

/* ---------- Hiển thị ---------- */

// Thêm khoảng trắng quanh toán tử hai ngôi: 12+8×3 -> 12 + 8 × 3
function dinhDang(chuoi) {
    let kq = "";
    for (let i = 0; i < chuoi.length; i += 1) {
        const ch = chuoi[i];
        const truoc = i > 0 ? chuoi[i - 1] : "";
        if (TOAN_TU.includes(ch) && /[0-9.)%]/.test(truoc)) {
            kq += " " + ch + " ";
        } else {
            kq += ch;
        }
    }
    return kq;
}

function veLai() {
    elPhepTinh.textContent = dinhDang(bieuThuc);
}

function datKetQua(text) {
    elKetQua.textContent = text;
}

/* ---------- Xử lý phím ---------- */

function nhapSo(ch) {
    if (vuaTinhXong) {
        bieuThuc = "";
        vuaTinhXong = false;
    }
    const cuoi = bieuThuc.slice(-1);
    if (cuoi === ")" || cuoi === "%") {
        bieuThuc += "×";
    }
    bieuThuc += ch;
}

function nhapDauCham() {
    if (vuaTinhXong) {
        bieuThuc = "";
        vuaTinhXong = false;
    }
    const doan = bieuThuc.match(/[0-9.]*$/)[0];
    if (doan.includes(".")) {
        return;
    }
    const cuoi = bieuThuc.slice(-1);
    if (cuoi === ")" || cuoi === "%") {
        bieuThuc += "×";
    }
    bieuThuc += doan === "" ? "0." : ".";
}

function nhapToanTu(op) {
    vuaTinhXong = false;
    const cuoi = bieuThuc.slice(-1);
    if (bieuThuc === "" || cuoi === "(") {
        if (op === "−") {
            bieuThuc += op;
        }
        return;
    }
    if (TOAN_TU.includes(cuoi)) {
        // đổi toán tử vừa nhập (không đổi nếu chỉ là dấu âm đứng đầu)
        const truocNua = bieuThuc.slice(-2, -1);
        if (truocNua === "" || truocNua === "(") {
            if (op === "−") {
                return;
            }
            bieuThuc = bieuThuc.slice(0, -1);
            return;
        }
        bieuThuc = bieuThuc.slice(0, -1) + op;
        return;
    }
    bieuThuc += op;
}

function nhapPhanTram() {
    vuaTinhXong = false;
    if (/[0-9)%]$/.test(bieuThuc)) {
        bieuThuc += "%";
    }
}

function nhapNgoacMo() {
    if (vuaTinhXong) {
        bieuThuc = "";
        vuaTinhXong = false;
    }
    if (/[0-9)%]$/.test(bieuThuc)) {
        bieuThuc += "×";
    }
    bieuThuc += "(";
}

function nhapNgoacDong() {
    vuaTinhXong = false;
    const mo = (bieuThuc.match(/\(/g) || []).length;
    const dong = (bieuThuc.match(/\)/g) || []).length;
    if (mo > dong && /[0-9)%]$/.test(bieuThuc)) {
        bieuThuc += ")";
    }
}

function xoaMotKyTu() {
    if (vuaTinhXong) {
        return;
    }
    bieuThuc = bieuThuc.slice(0, -1);
}

function xoaHet() {
    bieuThuc = "";
    vuaTinhXong = false;
    datKetQua("0");
}

function tinhKetQua() {
    if (bieuThuc === "") {
        return;
    }
    let ketQua;
    try {
        ketQua = tinhBieuThuc(bieuThuc);
    } catch (loi) {
        datKetQua("Lỗi");
        return;
    }
    if (!Number.isFinite(ketQua)) {
        datKetQua("Lỗi"); // chia cho 0
        return;
    }
    ketQua = parseFloat(ketQua.toPrecision(12)); // tránh 0.1 + 0.2 = 0.30000000000000004
    const chuoiKq = String(ketQua).replace("-", "−");
    elPhepTinh.textContent = dinhDang(bieuThuc) + " =";
    datKetQua(chuoiKq);
    bieuThuc = chuoiKq.includes("e") ? "" : chuoiKq;
    vuaTinhXong = true;
}

// Cập nhật kết quả tạm thời khi đang nhập (nếu biểu thức hợp lệ)
function xemTruocKetQua() {
    if (bieuThuc === "") {
        datKetQua("0");
        return;
    }
    try {
        const kq = parseFloat(tinhBieuThuc(bieuThuc).toPrecision(12));
        if (Number.isFinite(kq)) {
            datKetQua(String(kq).replace("-", "−"));
        }
    } catch (loi) {
        // biểu thức chưa hoàn chỉnh: giữ nguyên kết quả cũ
    }
}

function xuLyPhim(phim) {
    if (phim === "C") {
        xoaHet();
        veLai();
        return;
    }
    if (phim === "=") {
        tinhKetQua();
        return;
    }
    if (/^[0-9]$/.test(phim)) {
        nhapSo(phim);
    } else if (phim === ".") {
        nhapDauCham();
    } else if (TOAN_TU.includes(phim)) {
        nhapToanTu(phim);
    } else if (phim === "%") {
        nhapPhanTram();
    } else if (phim === "(") {
        nhapNgoacMo();
    } else if (phim === ")") {
        nhapNgoacDong();
    } else if (phim === "Backspace") {
        xoaMotKyTu();
    }
    veLai();
    xemTruocKetQua();
}

/* ---------- Gắn sự kiện ---------- */

luoiPhim.addEventListener("click", function (event) {
    const nut = event.target.closest("button[data-key]");
    if (nut) {
        xuLyPhim(nut.dataset.key);
    }
});

document.addEventListener("keydown", function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }
    const mapPhim = { "*": "×", "/": "÷", "-": "−", "x": "×", "X": "×" };
    let phim = event.key;
    if (phim === "Enter" || phim === "=") {
        event.preventDefault(); // tránh kích hoạt nút đang focus
        xuLyPhim("=");
        return;
    }
    if (phim === "Escape" || phim === "c" || phim === "C") {
        xuLyPhim("C");
        return;
    }
    if (mapPhim[phim]) {
        phim = mapPhim[phim];
    }
    if (/^[0-9.+−×÷%()]$/.test(phim) || phim === "Backspace") {
        if (phim === "/" ) {
            event.preventDefault();
        }
        xuLyPhim(phim);
    }
});