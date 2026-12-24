"use strict";

// Dữ liệu 6 kỳ quan thiên nhiên Việt Nam
const kyQuan = [
    {
        ten: "Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        anh: "images/1-vinh-ha-long.jpg",
        alt: "Toàn cảnh Vịnh Hạ Long"
    },
    {
        ten: "Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        anh: "images/2-son-doong.jpg",
        alt: "Hang Sơn Đoòng"
    },
    {
        ten: "Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        anh: "images/3-thac-ban-gioc.jpg",
        alt: "Thác Bản Giốc"
    },
    {
        ten: "Fansipan",
        moTa: "\"Mái nhà Đông Dương\", cao 3.147 m, thuộc Lào Cai.",
        anh: "images/4-fansipan.jpg",
        alt: "Đỉnh Fansipan trên biển mây"
    },
    {
        ten: "Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        anh: "images/5-mekong.jpg",
        alt: "Đồng bằng sông Cửu Long nhìn từ trên cao"
    },
    {
        ten: "Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        anh: "images/6-phong-nha.jpg",
        alt: "Động Phong Nha"
    }
];

const luoi = document.getElementById("luoi-ky-quan");

// Tạo một thẻ <article class="the"> cho mỗi kỳ quan
function taoThe(item, viTri) {
    const the = document.createElement("article");
    the.className = "the";

    const img = document.createElement("img");
    img.src = item.anh;
    img.alt = item.alt;
    img.loading = "lazy";

    const noiDung = document.createElement("div");
    noiDung.className = "the-noi-dung";

    const tieuDe = document.createElement("h2");
    tieuDe.textContent = (viTri + 1) + ". " + item.ten;

    const moTa = document.createElement("p");
    moTa.textContent = item.moTa;

    noiDung.append(tieuDe, moTa);
    the.append(img, noiDung);
    return the;
}

luoi.replaceChildren(...kyQuan.map(taoThe));