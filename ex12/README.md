# Bài tập 11 – Thư viện ảnh Việt Nam

## Description
Xây dựng ứng dụng in lịch vạn niên, hiển thị thông tin năm, tháng, ngày và thứ tương ứng. Ứng dụng sử dụng HTML5 để tổ chức nội dung với các thành phần như khung lịch, lời chào và biểu mẫu nhập ngày tháng năm. CSS3 được sử dụng để thiết kế giao diện, định dạng màu sắc, căn chỉnh bố cục và tạo giao diện responsive phù hợp với các kích thước màn hình. JavaScript được sử dụng để xử lý ngày tháng năm, tự động xác định thứ trong tuần, cập nhật thông tin lịch theo ngày người dùng nhập và hiển thị lời chào dựa trên giờ hiện tại của máy tính.

## Technologies used
- HTML5
- CSS3: CSS Variables, Flexbox, media query responsive
- JavaScript: Date Object, DOM Manipulation, Event Handling

## Installation
1. Tải hoặc clone repository về máy tính.
2. Giải nén thư mục nếu tải dưới dạng ZIP.
3. Mở thư mục bài tập bằng Visual Studio Code.
4. Kiểm tra các file HTML, CSS và tài nguyên hình ảnh.


## Usage
1. Tải hoặc clone repository về máy.
2. Mở tệp HTML bằng trình duyệt bất kỳ (Chrome, Edge, Firefox...).
3. Không cần cài đặt thêm công cụ hay chạy server.

## Ví dụ mã nguồn
### 1. HTML – Tạo khung hiển thị lịch
Sử dụng các thẻ div để hiển thị năm, tháng, ngày và thứ trong tuần.

```html
<div class="tolich" id="ketqua">
    <div class="nam" id="nam">2026</div>
    <div class="thang" id="thang">Tháng 12</div>
    <div class="ngay" id="ngay">24</div>
    <div class="thu" id="thu">Thứ Năm</div>
</div>
```

### 2. CSS – Thiết kế giao diện khung lịch

Sử dụng CSS để định dạng màu sắc, kích thước chữ và căn giữa nội dung lịch.

```css
.tolich {
    background-color: var(--mau-trang);
    border: 1px solid var(--mau-vien);
    border-radius: var(--bo-goc);
    padding: 20px;
    text-align: center;
}

.ngay {
    color: var(--mau-do);
    font-size: 52px;
    font-weight: bold;
}
```

### 3. JavaScript – Xác định thứ trong tuần
Sử dụng đối tượng Date và phương thức getDay() để xác định thứ tương ứng với ngày, tháng, năm được nhập.

```js
function tinhThu(ngay, thang, nam) {
    let ngayCanTinh = new Date(0);
    ngayCanTinh.setFullYear(nam, thang - 1, ngay);

    let soThu = ngayCanTinh.getDay();

    let danhSachThu = [
        "Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư",
        "Thứ Năm", "Thứ Sáu", "Thứ Bảy"
    ];

    return danhSachThu[soThu];
}
```
### 4. JavaScript – Hiển thị lời chào theo thời gian

Sử dụng getHours() để lấy giờ hiện tại của máy tính và hiển thị lời chào tương ứng.
```js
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
```
### 5. JavaScript – Cập nhật lịch khi nhấn nút
Sử dụng sự kiện submit để lấy dữ liệu từ biểu mẫu và cập nhật thông tin lịch mà không cần tải lại trang.
```js
formLich.addEventListener("submit", function(event) {
    event.preventDefault();

    let ngayMoi = Number(ngayNhap.value);
    let thangMoi = Number(thangNhap.value);
    let namMoi = Number(namNhap.value);

    capNhatLich(ngayMoi, thangMoi, namMoi);
});
```
## Screenshot

![Giao diện thư viện ảnh Việt Nam](screenshot.png)

## Author

- Họ tên: thaolee0307
- MSSV: 2551160822
- Môn học: CSE122 – Lập trình Web
