# Bài tập 10 – Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

## Description
Xây dựng trang biểu mẫu liên hệ khách hàng bằng HTML5 và CSS3. Giao diện gồm thẻ form (`.the-form`) có phần đầu nền xanh đậm `#0f766e`, chữ trắng với tiêu đề "Liên hệ với chúng tôi" và mô tả phản hồi trong 24 giờ. Các trường nhập liệu được bố trí bằng lưới 2 cột cho thông tin ngắn (Họ và tên, Email, Số điện thoại, Chủ đề), ô nội dung nhiều dòng chiếm toàn chiều rộng, hộp kiểm đồng ý nhận email và cặp nút Gửi liên hệ / Nhập lại. Giao diện được tối ưu responsive: dưới 600px các cột tự xếp chồng và nút bấm giãn toàn chiều rộng.

## Technologies used
- HTML5
- CSS3: Flexbox, CSS Variables, media query responsive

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
### 1. Liên kết `<label>` với `<input>` và bố cục 2 cột

Mỗi nhãn dùng thuộc tính `for` trỏ tới `id` tương ứng của ô nhập, giúp nhấp vào nhãn sẽ focus vào ô nhập và hỗ trợ trình đọc màn hình:

```html
<div class="dong-2-cot">
    <div class="nhom-truong">
        <label for="ho-ten">Họ và tên</label>
        <input type="text" id="ho-ten" name="ho-ten" value="Nguyễn Văn An" required>
    </div>

    <div class="nhom-truong">
        <label for="email">Email</label>
        <input type="email" id="email" name="email" value="an.nv@tlu.edu.vn" required>
    </div>
</div>
```

### 2. Lưới 2 cột bằng CSS Grid

```css
.dong-2-cot {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 0;
    margin-bottom: 14px;
}
```

### 3. Responsive với media query

Dưới 600px, lưới 2 cột chuyển thành 1 cột và hai nút bấm xếp dọc, giãn toàn chiều rộng:

```css
@media screen and (max-width: 600px) {
    .dong-2-cot {
        grid-template-columns: 1fr;
    }

    .nhom-nut {
        flex-direction: column;
    }

    .nhom-nut button {
        width: 100%;
    }
}
```

### 4. Các thành phần biểu mẫu khác

```html
<select id="chu-de" name="chu-de">
    <option value="hoi-khoa-hoc">Hỏi về khóa học</option>
    <option value="ho-tro-ky-thuat">Hỗ trợ kỹ thuật</option>
    <option value="khac">Khác</option>
</select>

<div class="nhom-nhap">
    <label for="noi-dung">Nội dung</label>
    <textarea id="noi-dung" name="noi-dung" rows="4">Em muốn hỏi về lịch nộp bài tập môn Lập trình Web ạ.</textarea>
</div>

<div class="dong-checkbox">
    <input type="checkbox" id="dong-y" name="dong-y" checked>
    <label for="dong-y">Tôi đồng ý nhận email phản hồi.</label>
</div>

<div class="nhom-nut">
    <button type="submit">Gửi liên hệ</button>
    <button type="reset">Nhập lại</button>
</div>

```

## Screenshot

![Giao diện biểu mẫu liên hệ khách hàng](screenshot.png)

## Author

- Họ tên: thaolee0307
- MSSV: 2551160822
- Môn học: CSE122 – Lập trình Web
