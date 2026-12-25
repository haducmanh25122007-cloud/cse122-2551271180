# CSE122 — Bài tập thực hành Lập trình Web cơ bản

## Mô tả

Repository lưu trữ mã nguồn các bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**, mỗi bài đặt độc lập trong `exXX/` theo chuẩn nộp KTZSmartLMS.

## Công nghệ sử dụng

HTML5 Semantic · CSS3 (`:root`, Grid/Flexbox, Responsive, Dark Mode, `prefers-reduced-motion`) · JavaScript ES6+ · Bootstrap 6 (`6.0.0-alpha.2` CDN, ES module).

## Cài đặt & Chạy

Không cần cài thư viện ngoài. Chạy máy chủ cục bộ tại gốc repo:

```sh
python -m http.server 8000
```

hoặc: `npm start`

## Tác giả & Liên hệ

- **Họ và tên:** Hà Đức Mạnh
- **Mã sinh viên:** `2551271180`
- **GitHub:** <a href="https://github.com/haducmanh25122007-cloud/cse122-2551271180" target="_blank" rel="noopener noreferrer">haducmanh25122007-cloud/cse122-2551271180</a>
- **Email:** `haducmanh25122007@gmail.com`

## Cách sử dụng

Mở trình duyệt tại `http://localhost:8000/ex30/` (thay `ex30` bằng `ex01`–`ex30` để xem từng bài).

| Bài | Nội dung | Mã nguồn |
| --- | --- | --- |
| 01–05 | [ex01](ex01/index.html) Thơ · [ex02](ex02/index.html) TQ · [ex03](ex03/index.html) Hạ Long · [ex04](ex04/index.html) Đà Nẵng · [ex05](ex05/index.html) Hoa tươi | `ex01`–`ex05` |
| 06–10 | [ex06](ex06/index.html) Ẩm thực · [ex07](ex07/index.html) Double Rich · [ex08](ex08/index.html) Portal · [ex09](ex09/index.html) Hồ sơ · [ex10](ex10/index.html) Liên hệ | `ex06`–`ex10` |
| 11–15 | [ex11](ex11/index.html) Gallery · [ex12](ex12/index.html) Lịch · [ex13](ex13/index.html) Đồng hồ · [ex14](ex14/index.html) 6 kỳ quan · [ex15](ex15/index.html) Máy tính | `ex11`–`ex15` |
| 16–19 | [ex16](ex16/index.html) To-do · [ex17](ex17/index.html) Form JS · [ex18](ex18/index.html) Điên điển · [ex19](ex19/index.html) Mũi Né | `ex16`–`ex19` |
| 20–24 | [ex20](ex20/index.html) CSS3/SVG · [ex21](ex21/index.html) Grid Areas · [ex22](ex22/index.html) Sáng/Tối · [ex23](ex23/index.html) Hover Zoom · [ex24](ex24/index.html) Pricing | `ex20`–`ex24` |
| 25 | Trang du lịch với Navbar Drawer & Grid | [ex25/index.html](ex25/index.html) |
| 26 | Form đăng ký CLB Lập trình Web | [ex26/index.html](ex26/index.html) |
| 27 | Danh lam thắng cảnh (Modal & Accordion) | [ex27/index.html](ex27/index.html) |
| 28 | Khám phá điểm đến (Carousel & Tabs) | [ex28/index.html](ex28/index.html) |
| 29 | Bảng kết quả học tập & Phân trang | [ex29/index.html](ex29/index.html) |
| 30 | Bảng điều khiển quản trị Admin Dashboard | [ex30/index.html](ex30/index.html) |

- **Ảnh demo Bài 20–24:** [ex20](docs/demos/ex20.png) · [ex21](docs/demos/ex21.png) · [ex22](docs/demos/ex22.png) · [ex23](docs/demos/ex23.png) · [ex24](docs/demos/ex24.png)

## Thông số thiết kế & Demo (Bài 25–30)

| Bài | Trọng tâm Bootstrap 6 & Tương tác |
| --- | --- |
| **ex25** | Navbar `lg:navbar-expand bg-primary` + Drawer `#menu`, Hero `.p-7.rounded-5`, lưới 3 cột `.md:col-4`, ảnh `180px`, xem nhanh `#destinationPreview` + `Escape`, hover zoom |
| **ex26** | Card `.club-card` rộng `720px`, `#frmClb` (`row g-5`), `select.form-control`, `.radio`/`.check`, ES6+ `js/script.js` (`defer`), đếm `0/300`, `#ketQua` + reset |
| **ex27** | Lưới `sm:col-6 lg:col-4`, ảnh `175px`, `<dialog id="md">` (`show.bs.dialog`, `#mdDuration`, Esc/backdrop), Accordion `#ac` |
| **ex28** | Khung `900px`, Carousel `#trinh` ảnh `360px` (`#slideCounter`, phím mũi tên), Pills + Tabs `#t1`–`#t3`, 3 ảnh gốc |
| **ex29** | `.table-responsive`, `thead` tối, Badge `Học kỳ 2 - 2026`, phân trang 3 trang/15 SV (`#paginationSummary`, phím mũi tên) |
| **ex30** | Sidebar `230px`, 4 KPI (`.progress` `6px`), `list-group-flush` 4 chương, `<dialog id="addAssignmentDialog">` thêm bài tập |

### Bài 25 — CSE.TLU Travel
![Demo Bài 25](docs/demos/ex25.png)

### Bài 26 — Đăng ký CLB Lập trình Web
![Demo Bài 26](docs/demos/ex26.png)

### Bài 27 — Danh lam thắng cảnh
![Demo Bài 27](docs/demos/ex27.png)

### Bài 28 — Khám phá điểm đến
![Demo Bài 28](docs/demos/ex28.png)

### Bài 29 — Bảng kết quả học tập
![Demo Bài 29](docs/demos/ex29.png)

### Bài 30 — Admin Dashboard
![Demo Bài 30](docs/demos/ex30.png)
