# Bài tập 11 – Thư viện ảnh Việt Nam

## Description
xây dựng trang web Thư viện ảnh Việt Nam, giới thiệu 6 danh lam thắng cảnh tiêu biểu của Việt Nam thông qua hình ảnh và chú thích. Trang web sử dụng HTML5 để tổ chức nội dung với các thẻ ngữ nghĩa như header, main, section, figure và figcaption. CSS3 được sử dụng để thiết kế giao diện tối, sắp xếp hình ảnh bằng CSS Grid và tạo bố cục responsive phù hợp với máy tính, máy tính bảng và điện thoại.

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
### 1. HTML – Tạo thẻ hiển thị hình ảnh

Sử dụng figure để chứa hình ảnh và figcaption để tạo chú thích cho từng ảnh.

```html
<figure>
    <img src="images/1-vinh-ha-long.jpg" alt="Vịnh Hạ Long">
    <figcaption>Hình 1. Vịnh Hạ Long</figcaption>
</figure>
```

### 2. CSS – Tạo bố cục lưới ảnh

Sử dụng CSS Grid để sắp xếp các hình ảnh thành 3 cột trên màn hình lớn.

```css
.luoi-anh {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
}
```

### 3. CSS – Điều chỉnh kích thước hình ảnh

Sử dụng object-fit: cover để hình ảnh vừa với khung mà không bị méo.

```css
figure img {
    width: 100%;
    height: 170px;
    object-fit: cover;
}
```
### 4. CSS – Thiết kế giao diện responsive

```css
@media (max-width: 768px) {
    .luoi-anh {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 480px) {
    .luoi-anh {
        grid-template-columns: 1fr;
    }
}
```

## Screenshot

![Giao diện thư viện ảnh Việt Nam](screenshot.png)

## Author

- Họ tên: thaolee0307
- MSSV: 2551160822
- Môn học: CSE122 – Lập trình Web
