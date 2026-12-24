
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
// Tính thứ trong tuần
function tinhThu(ngay, thang, nam) {
    let ngayCanTinh = new Date(0);

    ngayCanTinh.setFullYear(nam, thang - 1, ngay);

    let soThu = ngayCanTinh.getDay();

    let danhSachThu = [
        "Chủ nhật",
        "Thứ Hai",
        "Thứ Ba",
        "Thứ Tư",
        "Thứ Năm",
        "Thứ Sáu",
        "Thứ Bảy"
    ];

    return danhSachThu[soThu];
}

// Cập nhật tờ lịch
function capNhatLich(ngayMoi, thangMoi, namMoi) {
    nam.textContent = namMoi;
    thang.textContent = "Tháng " + thangMoi;
    ngay.textContent = ngayMoi;
    thu.textContent = tinhThu(ngayMoi, thangMoi, namMoi);
}
// Xử lý nút In lịch
formLich.addEventListener("submit", function(event) {

    event.preventDefault();

    let ngayMoi = Number(ngayNhap.value);
    let thangMoi = Number(thangNhap.value);
    let namMoi = Number(namNhap.value);

    // Kiểm tra dữ liệu nhập
    if (
        !Number.isInteger(ngayMoi) ||
        !Number.isInteger(thangMoi) ||
        !Number.isInteger(namMoi) ||
        namMoi < 1 ||
        thangMoi < 1 ||
        thangMoi > 12 ||
        ngayMoi < 1
    ) {
        alert("Vui lòng nhập ngày tháng năm hợp lệ!");
        return;
    }

    // Xác định ngày cuối cùng của tháng
    let ngayCuoiThang = new Date(0);
    ngayCuoiThang.setFullYear(namMoi, thangMoi, 0);

    // Kiểm tra ngày có hợp lệ không
    if (ngayMoi > ngayCuoiThang.getDate()) {
        alert("Ngày không hợp lệ trong tháng đã chọn!");
        return;
    }

    // Cập nhật lịch
    capNhatLich(ngayMoi, thangMoi, namMoi);

});
// Khởi chạy khi mở trang
hienThiLoiChao();

capNhatLich(
    Number(ngayNhap.value),
    Number(thangNhap.value),
    Number(namNhap.value)
);