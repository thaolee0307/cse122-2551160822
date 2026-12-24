
// Lấy các phần tử HTML
const nam = document.getElementById("nam");
const thang = document.getElementById("thang");
const ngay = document.getElementById("ngay");
const thu = document.getElementById("thu");

const loiChao = document.getElementById("loi-chao");

const formLich = document.getElementById("form-lich");

const ngayNhap = document.getElementById("ngay-nhap");
const thangNhap = document.getElementById("thang-nhap");
const namNhap = document.getElementById("nam-nhap");

// Hiển thị lời chào theo giờ
function hienThiLoiChao() {
    let gio = new Date().getHours();

    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChao.textContent = "Chào buổi chiều!";
    } else {
        loiChao.textContent = "Chào buổi tối!";
    }
}