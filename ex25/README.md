# Bài tập 25 – CSE.TLU Travel

## Description
Xây dựng trang web **CSE.TLU Travel** giới thiệu các địa điểm du lịch nổi bật của Việt Nam bằng Bootstrap 6 (6.0.0-alpha.2). Trang web gồm thanh điều hướng Navbar kết hợp Drawer, khối giới thiệu Hero Banner, danh sách ba địa điểm du lịch được trình bày bằng hệ thống Grid 12 cột và Card, cùng phần chân trang Footer. Giao diện sử dụng Bootstrap để bố trí nội dung và CSS riêng để thiết lập chiều cao, cách hiển thị hình ảnh trong các Card.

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
### 1. HTML – Tạo thanh điều hướng Navbar và Drawer
Sử dụng các thẻ nav, a, button và dialog để tạo thanh điều hướng và menu.

```html
<nav class="navbar lg:navbar-expand bg-primary">
    <div class="container">
        <a class="navbar-brand fw-bold" href="#">CSE.TLU Travel</a>
        <button class="btn-icon navbar-toggler" data-bs-toggle="drawer"
                data-bs-target="#menu">
            <span class="navbar-toggler-icon"></span>
        </button>
    </div>
</nav>
```

### 2. CHTML – Tạo danh sách địa điểm du lịch

Sử dụng Grid và Card để hiển thị hình ảnh, tên và mô tả địa điểm.

```html
<article class="card h-100 shadow-sm">
    <img src="images/1-vinh-ha-long.jpg" class="card-img-top"
         alt="Vịnh Hạ Long">
    <div class="card-body">
        <h5 class="card-title">Vịnh Hạ Long</h5>
        <p class="card-text fg-3">
            Kỳ quan thiên nhiên thế giới với hàng nghìn đảo đá vôi.
        </p>
    </div>
</article>
```

### 3. CSS – Định dạng giao diện Card
Sử dụng object-fit: cover để hình ảnh hiển thị vừa khung và không bị méo.

```css
.card-img-top {
    height: 180px;
    object-fit: cover;
}
```
### 4.CSS – Thiết kế giao diện Responsive

Sử dụng Media Query để điều chỉnh giao diện trên màn hình điện thoại.
```css
@media (max-width: 767.98px) {
    .hero { padding: 1rem; }
    .hero-title { font-size: 1.75rem; }
    .card-img-top { height: 220px; }
}
```
### 5.CSS – Hỗ trợ chế độ tối

Sử dụng prefers-color-scheme: dark để thay đổi màu sắc khi thiết bị bật chế độ tối.
```css
@media (prefers-color-scheme: dark) {
    :root {
        --primary-color: #0a58ca;
        --page-background: #0f1115;
        --surface-background: #1b1f27;
        --text-color: #e6e8eb;
    }
}
```
## Screenshot

![Giao diện thư viện ảnh Việt Nam](screenshot.png)

## Author

- Họ tên: thaolee0307
- MSSV: 2551160822
- Môn học: CSE122 – Lập trình Web
