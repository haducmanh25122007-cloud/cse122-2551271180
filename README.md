# CSE122 — Thực hành Lập trình Web cơ bản

## Mô tả

Mã nguồn 30 bài thực hành môn **CSE122**, tổ chức độc lập trong `ex01/`–`ex30/` theo chuẩn KTZSmartLMS.

## Công nghệ sử dụng

HTML5 Semantic · CSS3 (`:root`, Grid/Flex, Responsive, Dark Mode) · JS ES6+ (`defer`/ES module) · Bootstrap 6 (`6.0.0-alpha.2` CDN).

## Cài đặt & Chạy

```sh
python -m http.server 8000
```

hoặc `npm start`

## Tác giả & Liên hệ

- **Họ tên:** Hà Đức Mạnh · **MSV:** `2551271180`
- **GitHub:** <a href="https://github.com/haducmanh25122007-cloud/cse122-2551271180" target="_blank" rel="noopener noreferrer">haducmanh25122007-cloud/cse122-2551271180</a>
- **Email:** `haducmanh25122007@gmail.com`

## Cách sử dụng

Mở `http://localhost:8000/exXX/` (với `exXX` từ `ex01` đến `ex30`).

| Nhóm | Thư mục bài tập |
| --- | --- |
| 01–10 | `ex01/`–`ex10/` (HTML/CSS cơ bản, biểu mẫu, bố cục) |
| 11–20 | `ex11/`–`ex20/` (JavaScript DOM, sự kiện, CSS3/SVG) |
| 21–25 | `ex21/`–`ex25/` (Grid Areas, Sáng/Tối, Hover Zoom, Pricing, Travel) |
| 26–30 | `ex26/`–`ex30/` (Bootstrap `6.0.0-alpha.2`, đồng bộ `data-bs-theme`) |

## Chi tiết Bài 26–30 (Bootstrap 6)

### Bài 26 — Form đăng ký CLB Lập trình Web
- **Tệp:** `ex26/index.html`, `ex26/css/style.css`, `ex26/js/script.js` (`defer`).
- **Tính năng:** `.club-card` `max-width: 720px`, `form.row.g-5`, `novalidate` + `.invalid-feedback`, `find()` kiểm tra trường lỗi, đếm `0/300`, `#ketQua` (`role="alert" aria-live="polite"`), reset, đồng bộ `data-bs-theme`.
- **Responsive:** `1440`/`768`/`390px` (0 tràn ngang).
- ![Demo 26](https://raw.githubusercontent.com/haducmanh25122007-cloud/cse122-2551271180/main/docs/demos/ex26.png)

### Bài 27 — Danh lam thắng cảnh (Card, Dialog & Accordion)
- **Tệp:** `ex27/index.html`, `ex27/css/style.css`, `ex27/js/script.js` (`<script type="module" src="js/script.js"></script>`), `ex27/images/` (3 ảnh gốc).
- **Tính năng:** `sm:col-6 lg:col-4`, ảnh `175px`, `<dialog id="md">` cập nhật `#mdTitle`/`#mdBody` qua `show.bs.dialog`, Accordion `<details name="ac">` (Chrome 120+/Safari 17.2+/Firefox 130+, kèm fallback JS), đồng bộ `data-bs-theme`.
- **Responsive:** `1440` (3 cột) · `768` (2 cột) · `390px` (1 cột).
- ![Demo 27](https://raw.githubusercontent.com/haducmanh25122007-cloud/cse122-2551271180/main/docs/demos/ex27.png)

### Bài 28 — Khám phá điểm đến (Carousel & Tabs)
- **Tệp:** `ex28/index.html`, `ex28/css/style.css`, `ex28/js/script.js` (`type="module"`), `ex28/images/` (3 ảnh gốc).
- **Tính năng:** `.container` `900px`, Carousel `#trinh` ảnh `360px` (`bg-black bg-opacity-50`, `#slideCounter`, `aria-controls="trinh"`), Nav Pills + `#t1`–`#t3`, phím mũi tên, đồng bộ `data-bs-theme`.
- **Responsive:** `1440`/`768`/`390px` (giữ ảnh `360px`, pills xuống dòng, 0 tràn).
- ![Demo 28](https://raw.githubusercontent.com/haducmanh25122007-cloud/cse122-2551271180/main/docs/demos/ex28.png)

### Bài 29 — Bảng kết quả học tập & Phân trang
- **Tệp:** `ex29/index.html`, `ex29/css/style.css`, `ex29/js/script.js` (`type="module"`).
- **Tính năng:** `.table-responsive`, `thead data-bs-theme="dark"`, badge `Học kỳ 2 - 2026`, 3 trang/15 SV, `aria-current="page"`, phím mũi tên/`Home`/`End`, đồng bộ `data-bs-theme`.
- **Responsive:** `1440`/`768`/`390px` (cuộn bảng nội bộ, 0 tràn trang).
- ![Demo 29](https://raw.githubusercontent.com/haducmanh25122007-cloud/cse122-2551271180/main/docs/demos/ex29.png)

### Bài 30 — Admin Dashboard
- **Tệp:** `ex30/index.html`, `ex30/css/style.css`, `ex30/js/script.js` (`type="module"`).
- **Tính năng:** Sidebar `230px`, 4 KPI `border-0` (`.progress` `6px`), `list-group-flush` (header `bg-white`), `<dialog id="addAssignmentDialog">` (`novalidate` + `.invalid-feedback`), notice đóng được, đồng bộ `data-bs-theme`.
- **Responsive:** `1440`/`768px` (sidebar `230px`, 4 KPI) · `390px` (menu 2×2, 0 tràn).
- ![Demo 30](https://raw.githubusercontent.com/haducmanh25122007-cloud/cse122-2551271180/main/docs/demos/ex30.png)
