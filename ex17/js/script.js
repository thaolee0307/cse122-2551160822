const form = document.getElementById("formDk");
const hoten = document.getElementById("hoten");
const email = document.getElementById("email");
const matkhau = document.getElementById("matkhau");
const xacnhan = document.getElementById("xacnhan");

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function kiemTraHoTen(giaTri) {
    if (giaTri.trim().length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
    return "";
}

function kiemTraEmail(giaTri) {
    if (giaTri.trim() === "") return "Email không được để trống";
    if (!giaTri.includes("@")) return "Email không hợp lệ (thiếu @)";
    if (!regexEmail.test(giaTri)) return "Email không hợp lệ (thiếu tên miền)";
    return "";
}

function kiemTraMatKhau(giaTri) {
    if (giaTri.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
    return "";
}

function kiemTraXacNhan(giaTri) {
    if (giaTri === "") return "Vui lòng nhập lại mật khẩu";
    if (giaTri !== matkhau.value) return "Mật khẩu xác nhận không khớp";
    return "";
}

function hienThiKetQua(input, hamKiemTra) {
    const tb = document.getElementById("tb-" + input.id);
    const loi = hamKiemTra(input.value);

    if (loi) {
        input.classList.add("loi");
        input.classList.remove("ok");
        tb.className = "tb loi";
        tb.textContent = "✗ " + loi;
        return false;
    }

    input.classList.add("ok");
    input.classList.remove("loi");
    tb.className = "tb ok";
    tb.textContent = "✓ Hợp lệ";
    return true;
}

hoten.addEventListener("input", () => hienThiKetQua(hoten, kiemTraHoTen));
email.addEventListener("input", () => hienThiKetQua(email, kiemTraEmail));
matkhau.addEventListener("input", () => {
    hienThiKetQua(matkhau, kiemTraMatKhau);
    if (xacnhan.value !== "") hienThiKetQua(xacnhan, kiemTraXacNhan);
});
xacnhan.addEventListener("input", () => hienThiKetQua(xacnhan, kiemTraXacNhan));

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const ketQua = [
        hienThiKetQua(hoten, kiemTraHoTen),
        hienThiKetQua(email, kiemTraEmail),
        hienThiKetQua(matkhau, kiemTraMatKhau),
        hienThiKetQua(xacnhan, kiemTraXacNhan),
    ];

    if (ketQua.every((x) => x === true)) {
        alert("Đăng ký thành công!");
    }
});