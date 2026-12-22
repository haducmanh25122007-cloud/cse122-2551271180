# CSE122 — Bài tập thực hành Lập trình Web cơ bản

## Mô tả

Repository lưu trữ mã nguồn các bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** bằng HTML5, CSS3, JavaScript và Bootstrap 5. Mỗi bài được tổ chức độc lập trong thư mục `exXX/` theo chuẩn nộp bài của môn học.

## Cài đặt & Chạy

Không cần cài đặt thư viện ngoài hay bước biên dịch. Chạy máy chủ cục bộ tại thư mục gốc repository bằng một trong hai lệnh sau:

```sh
python -m http.server 8000
```

hoặc dùng script trong `package.json`:

```sh
npm start
```

## Cách sử dụng

Sau khi khởi động máy chủ cục bộ, mở trình duyệt tại địa chỉ `http://localhost:8000/ex24/` (thay `ex24` bằng số bài tương ứng `ex01`–`ex24` để xem từng bài).

| Bài | Nội dung | Mã nguồn |
| --- | --- | --- |
| 01 | Trang thơ Bốn mùa | [ex01](ex01/index.html) |
| 02 | Tour du lịch Hành trình Trung Hoa | [ex02](ex02/index.html) |
| 03 | Giới thiệu Vịnh Hạ Long | [ex03](ex03/index.html) |
| 04 | Giới thiệu thành phố Đà Nẵng | [ex04](ex04/index.html) |
| 05 | Công ty Hoa tươi Nhân Ái | [ex05](ex05/index.html) |
| 06 | Các món ngon Hà Nội | [ex06](ex06/index.html) |
| 07 | Khuyến mãi dầu gội Double Rich | [ex07](ex07/index.html) |
| 08 | Cổng thông tin Ai? Cái gì? Ở đâu? | [ex08](ex08/index.html) |
| 09 | Hồ sơ cá nhân trực tuyến | [ex09](ex09/index.html) |
| 10 | Biểu mẫu liên hệ HTML5 | [ex10](ex10/index.html) |
| 11 | Thư viện ảnh danh thắng Việt Nam | [ex11](ex11/index.html) |
| 12 | In lịch tờ theo ngày, tháng, năm | [ex12](ex12/index.html) |
| 13 | Đồng hồ số | [ex13](ex13/index.html) |
| 14 | 6 kỳ quan thiên nhiên Việt Nam | [ex14](ex14/index.html) |
| 15 | Máy tính bỏ túi đơn giản | [ex15](ex15/index.html) |
| 16 | Danh sách việc cần làm (To-do List) | [ex16](ex16/index.html) |
| 17 | Kiểm tra biểu mẫu đăng ký bằng JavaScript | [ex17](ex17/index.html) |
| 18 | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột | [ex18](ex18/index.html) |
| 19 | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | [ex19](ex19/index.html) |
| 20 | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter | [ex20](ex20/index.html) |
| 21 | Bố cục cổng thông tin 4 vùng với CSS Grid Areas | [ex21](ex21/index.html) |
| 22 | Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS | [ex22](ex22/index.html) |
| 23 | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom | [ex23](ex23/index.html) |
| 24 | Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) | [ex24](ex24/index.html) |

## Ảnh chụp demo

### Bài 12 — In lịch tờ theo ngày, tháng, năm

![Demo Bài 12 — In lịch tờ theo ngày, tháng, năm](ex12/images/demo.png)

### Bài 13 — Đồng hồ số

![Demo Bài 13 — Đồng hồ số](ex13/images/demo.png)

### Bài 14 — 6 kỳ quan thiên nhiên Việt Nam

![Demo Bài 14 — 6 kỳ quan thiên nhiên Việt Nam](ex14/images/demo.png)

### Bài 15 — Máy tính bỏ túi đơn giản

![Demo Bài 15 — Máy tính bỏ túi đơn giản](ex15/images/demo.png)

### Bài 16 — Danh sách việc cần làm (To-do List)

Ứng dụng quản lý công việc bằng JavaScript: hỗ trợ thêm việc mới (nút **Thêm** hoặc phím `Enter`), bật/tắt trạng thái hoàn thành (`done`), xoá từng mục và tự động cập nhật bộ đếm số việc chưa hoàn thành.

![Demo Bài 16 — Danh sách việc cần làm](ex16/images/demo.png)

### Bài 17 — Kiểm tra biểu mẫu đăng ký bằng JavaScript (Form Validation)

Biểu mẫu đăng ký tài khoản kiểm tra dữ liệu phía trình duyệt theo thời gian thực (`input`) và khi gửi (`submit`): kiểm tra Họ và tên (≥ 2 ký tự), Email bằng biểu thức chính quy, Mật khẩu (≥ 6 ký tự) và Xác nhận mật khẩu trùng khớp; phản hồi trực quan bằng viền xanh/đỏ và chặn gửi khi dữ liệu sai.

![Demo Bài 17 — Kiểm tra biểu mẫu đăng ký bằng JavaScript](ex17/images/demo.png)

### Bài 18 — Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

Trang bài báo ẩm thực dùng CSS Grid 2 cột (`2fr 1fr`, `gap: 24px`), tiêu đề chính 2 dòng màu cam đậm `#E65100`, chữ cái đầu rơi (`p:first-of-type::first-letter`, `3rem`) cho đoạn văn đầu tiên, ảnh `images/Diendien.jpg` bo góc `8px` và hộp `<aside>` “Hương vị miền Nam” viền xanh `#2E7D32` nền `#f4fbf4` chia danh sách 7 đặc sản thành 2 cột bằng `columns: 2`, hỗ trợ Responsive và Dark Mode.

![Demo Bài 18 — Bài viết Bông điên điển và danh sách ẩm thực 2 cột](ex18/images/demo.png)

### Bài 19 — Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

Trang giới thiệu địa danh bố cục CSS Grid 2 cột (`300px 1fr`, ảnh trái – chữ phải): ảnh `images/muine.jpg` bo góc `8px` có bóng đổ, tiêu đề vàng đồng `#C9A227` cỡ `28px` với hiệu ứng `text-shadow` nổi khối, khung nội dung viền nét đứt cam `2px dashed #E07B00` bo góc `8px`, tô đậm nghiêng màu đỏ đậm `#C62828` cho từ khóa địa danh *Phan Thiết* và *Hòn Rơm*, hỗ trợ Responsive và Dark Mode.

![Demo Bài 19 — Trang địa danh Mũi Né Huyền bí và quyến rũ](ex19/images/demo.png)

### Bài 20 — Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

Ứng dụng thử nghiệm 13 hiệu ứng ảnh (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`) bằng CSS3 `filter`/`transform` và `<svg><filter id="song">`, khung trưng bày `.khung-anh` nền `#1c2226` bo góc `12px`, ảnh `images/hoahong.gif`, dòng chữ nghệ thuật in nghiêng vàng ánh kim *Special For You* (`background-clip: text`), nút active màu `#0d6efd` và chuyển động mượt bằng `transition`.

![Demo Bài 20 — Phòng thí nghiệm hiệu ứng ảnh CSS3 và SVG Filter](ex20/images/demo.png)

### Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas

Cổng thông tin 4 vùng xây dựng bằng `grid-template-areas: "banner banner banner" "menu main qc"`: Banner trên cùng nền đỏ `#C62828` kết hợp `images/Nen_banner.jpg` và `images/LogoTT.gif`, menu dọc trái rộng `200px` chuyển sắc `#C62828 → #8E0000`, vùng nội dung chính với thanh submenu vàng `#FFE082` và khung bài tập, cột quảng cáo phải `160px` hiển thị `images/Qcao01.gif` và `images/Qcao02.gif`, tự động gộp về 1 cột trên di động.

![Demo Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas](ex21/images/demo.png)

### Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Trang chuyển đổi giao diện Sáng / Tối định nghĩa hệ thống biến màu CSS trong `:root` (chế độ Sáng: nền `#ffffff`, chữ `#0f172a`, thẻ `#f8fafc`, điểm nhấn `#2563eb`) và ghi đè trong `body.toi` (chế độ Tối mặc định: nền `#0f172a`, chữ `#f1f5f9`, thẻ `#1e293b`, điểm nhấn `#60a5fa`). JavaScript (`js/script.js`) xử lý công tắc gạt `#themeToggle` bật/tắt class `.toi`, cập nhật thuộc tính trợ năng `aria-checked`, dòng trạng thái `#themeStatus`, hiệu ứng chuyển màu mượt bằng `transition` và lưu lựa chọn vào `localStorage`.

![Demo Bài 22 — Chuyển đổi giao diện Sáng Tối với CSS Variables và JS](ex22/images/demo.png)

### Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Thư viện ảnh 6 danh thắng Việt Nam (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*, *Fansipan*, *Đồng bằng sông Cửu Long*, *Động Phong Nha*) dàn lưới CSS Grid 3 cột (`repeat(3, minmax(0, 1fr))`). Mỗi ô `.o-anh` bo góc `12px`, đổ bóng mềm, cắt tràn bằng `overflow: hidden`; ảnh cao `180px` dùng `object-fit: cover`, phóng to mượt `transform: scale(1.12)` khi rê chuột hoặc focus bàn phím (`transition: 0.4s ease`) cùng lớp phủ `.lop-phu` chuyển sắc `linear-gradient` ở đáy ảnh, tự động chuyển 2 cột (Tablet) và 1 cột (Mobile), hỗ trợ Dark Mode và `prefers-reduced-motion`.

![Demo Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom](ex23/images/demo.png)

### Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Bảng giá khoá học 3 gói (**Starter** — `0 đ`, **Pro** — `499 k/tháng`, **Team** — `1.2 tr/tháng`) xây dựng hoàn toàn bằng CSS thuần (không nạp Bootstrap) với lưới 3 cột (`repeat(3, minmax(0, 1fr))`) và Flexbox dọc trong từng thẻ (`flex: 1` cho danh sách quyền lợi) giúp 3 thẻ cao bằng nhau và các nút CTA thẳng hàng ở đáy. Gói phổ biến `.plan.hot` (có quyền lợi *Bootstrap 6* theo cập nhật 10/12/2026) được nhấn nổi bằng viền `2px solid #4f46e5`, nâng cao `transform: translateY(-10px)`, đổ bóng `rgba(79, 70, 229, 0.22)` và nút `#4f46e5`; tự động chuyển 1 cột và bỏ `translateY` ở `≤ 768px`, hỗ trợ Dark Mode.

![Demo Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp Pricing Table](ex24/images/demo.png)

## Tác giả & Liên hệ

- **Mã sinh viên:** `2551271180`
- **GitHub:** [haducmanh25122007-cloud](https://github.com/haducmanh25122007-cloud/cse122-2551271180)
- **Email:** `haducmanh25122007@gmail.com`
