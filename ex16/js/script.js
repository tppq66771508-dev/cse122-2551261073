"use strict";

const formThem = document.getElementById("form-them");
const oNhapViec = document.getElementById("o-nhap-viec");
const danhSach = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");

// Mảng trạng thái công việc khởi tạo theo giao diện mẫu
let nextId = 4;
let congViec = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, ten: "Làm bài tập CSS Grid", done: false },
    { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

function taoMucViec(item) {
    const li = document.createElement("li");
    li.dataset.id = String(item.id);
    if (item.done) {
        li.className = "done";
    }

    const oKiem = document.createElement("button");
    oKiem.type = "button";
    oKiem.className = "o-kiem";
    oKiem.setAttribute("role", "checkbox");
    oKiem.setAttribute("aria-checked", String(item.done));
    oKiem.setAttribute("aria-label", "Đánh dấu hoàn thành: " + item.ten);

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = item.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.setAttribute("aria-label", "Xoá công việc: " + item.ten);

    li.append(oKiem, tenViec, nutXoa);
    return li;
}

function capNhatThongKe() {
    const chuaHoanThanh = congViec.filter(function (item) {
        return !item.done;
    }).length;
    chanTrang.textContent = "Còn " + chuaHoanThanh + " việc chưa hoàn thành";
}

function veDanhSach() {
    if (congViec.length === 0) {
        const trong = document.createElement("li");
        trong.className = "trong";
        trong.textContent = "Chưa có công việc nào. Hãy thêm việc mới ở trên.";
        danhSach.replaceChildren(trong);
    } else {
        danhSach.replaceChildren(...congViec.map(taoMucViec));
    }
    capNhatThongKe();
}

function themViec(ten) {
    congViec.push({
        id: nextId,
        ten: ten,
        done: false
    });
    nextId += 1;
    veDanhSach();
}

function doiTrangThai(id) {
    const muc = congViec.find(function (item) {
        return item.id === id;
    });
    if (muc) {
        muc.done = !muc.done;
        veDanhSach();
    }
}

function xoaViec(id) {
    congViec = congViec.filter(function (item) {
        return item.id !== id;
    });
    veDanhSach();
}

formThem.addEventListener("submit", function (event) {
    event.preventDefault();
    const ten = oNhapViec.value.trim();
    if (ten === "") {
        oNhapViec.focus();
        return;
    }
    themViec(ten);
    oNhapViec.value = "";
    oNhapViec.focus();
});

danhSach.addEventListener("click", function (event) {
    const li = event.target.closest("li[data-id]");
    if (!li) {
        return;
    }
    const id = Number(li.dataset.id);
    if (event.target.closest(".nut-xoa")) {
        xoaViec(id);
        return;
    }
    doiTrangThai(id);
});

veDanhSach();
