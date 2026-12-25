# CSE122 — Thực hành Lập trình Web cơ bản

## Mô tả

Mã nguồn 30 bài thực hành môn **CSE122**, đặt độc lập trong `ex01/`–`ex30/` theo chuẩn KTZSmartLMS.

## Công nghệ sử dụng

HTML5 Semantic · CSS3 (`:root`, Grid/Flex, Responsive, Dark Mode) · JS ES6+ (`defer`/module) · Bootstrap 6 (`6.0.0-alpha.2` CDN).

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

Mở `http://localhost:8000/exXX/` (`ex01`–`ex30`).

| Nhóm | Liên kết |
| --- | --- |
| 01–06 | [ex01](ex01/index.html) · [ex02](ex02/index.html) · [ex03](ex03/index.html) · [ex04](ex04/index.html) · [ex05](ex05/index.html) · [ex06](ex06/index.html) |
| 07–12 | [ex07](ex07/index.html) · [ex08](ex08/index.html) · [ex09](ex09/index.html) · [ex10](ex10/index.html) · [ex11](ex11/index.html) · [ex12](ex12/index.html) |
| 13–18 | [ex13](ex13/index.html) · [ex14](ex14/index.html) · [ex15](ex15/index.html) · [ex16](ex16/index.html) · [ex17](ex17/index.html) · [ex18](ex18/index.html) |
| 19–25 | [ex19](ex19/index.html) · [ex20](ex20/index.html) · [ex21](ex21/index.html) · [ex22](ex22/index.html) · [ex23](ex23/index.html) · [ex24](ex24/index.html) · [ex25](ex25/index.html) |

Demo 20–25: [20](docs/demos/ex20.png) · [21](docs/demos/ex21.png) · [22](docs/demos/ex22.png) · [23](docs/demos/ex23.png) · [24](docs/demos/ex24.png) · [25](docs/demos/ex25.png)

## Chi tiết Bài 26–30 (Bootstrap 6)

### Bài 26 — Form đăng ký CLB Lập trình Web
- **Tệp:** `ex26/{index.html,css/style.css,js/script.js}` (`defer`).
- **Tính năng:** `.club-card` `720px`, `form.row.g-5`, `data-bs-validate`, `select.form-control`, `.radio`/`.check`, ES6+ validate, đếm `0/300`, `#ketQua` (`role="alert"`), reset, Dark Mode.
- **Responsive:** `1440`/`768`/`390px` (0 tràn ngang, giữ `p-7`/`py-7`).
- ![Demo 26](docs/demos/ex26.png)

### Bài 27 — Danh lam thắng cảnh (Card, Dialog & Accordion)
- **Tệp:** `ex27/{index.html,css/style.css,js/script.js,images/}` (3 ảnh gốc).
- **Tính năng:** `sm:col-6 lg:col-4`, ảnh cố định `175px`, `<dialog id="md">` (`show.bs.dialog`, ARIA, focus return), Accordion `<details name="ac">`, Dark Mode.
- **Responsive:** `1440` (3 cột) · `768` (2 cột) · `390px` (1 cột, ảnh `175px`, 0 tràn).
- ![Demo 27](docs/demos/ex27.png)

### Bài 28 — Khám phá điểm đến (Carousel & Tabs)
- **Tệp:** `ex28/{index.html,css/style.css,js/script.js,images/}` (3 ảnh gốc).
- **Tính năng:** Khung `900px`, Carousel `#trinh` `360px` (`bg-black bg-opacity-50`, `#slideCounter`, `aria-controls`), Nav Pills + `#t1`–`#t3`, phím mũi tên, Dark Mode giữ `#0d6efd`.
- **Responsive:** `1440`/`768`/`390px` (ảnh `360px`, pills xuống dòng, 0 tràn).
- ![Demo 28](docs/demos/ex28.png)

### Bài 29 — Bảng kết quả học tập & Phân trang
- **Tệp:** `ex29/{index.html,css/style.css,js/script.js}` (module).
- **Tính năng:** `.table-responsive`, `thead data-bs-theme="dark"`, badge `Học kỳ 2 - 2026`, 3 trang/15 SV, `aria-current="page"`, phím mũi tên/`Home`/`End`, Dark Mode.
- **Responsive:** `1440`/`768`/`390px` (cuộn bảng nội bộ, 0 tràn trang).
- ![Demo 29](docs/demos/ex29.png)

### Bài 30 — Admin Dashboard
- **Tệp:** `ex30/{index.html,css/style.css,js/script.js}` (module).
- **Tính năng:** Sidebar `230px`, 4 KPI `border-0` (`.progress` `6px`), `list-group-flush` (header `bg-white`), `<dialog id="addAssignmentDialog">`, notice đóng được, Dark Mode.
- **Responsive:** `1440`/`768px` (sidebar `230px`, 4 KPI) · `390px` (menu 2×2, 0 tràn).
- ![Demo 30](docs/demos/ex30.png)
