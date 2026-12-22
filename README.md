# CSE122 — Bài tập thực hành Lập trình Web cơ bản

## Mô tả

Repository lưu trữ mã nguồn các bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** bằng HTML5, CSS3, JavaScript và Bootstrap 5. Mỗi bài tập là một dự án độc lập trong thư mục `exXX/` đúng quy chuẩn nộp bài KTZSmartLMS.

## Cài đặt & Chạy

Không cần cài đặt thư viện ngoài. Chạy máy chủ cục bộ tại thư mục gốc repository:

```sh
python -m http.server 8000
```

hoặc dùng script trong `package.json`:

```sh
npm start
```

## Tác giả & Liên hệ

- **Họ và tên:** Hà Đức Mạnh
- **Mã sinh viên:** `2551271180`
- **GitHub:** [haducmanh25122007-cloud/cse122-2551271180](https://github.com/haducmanh25122007-cloud/cse122-2551271180)
- **Email:** `haducmanh25122007@gmail.com`

## Cách sử dụng

Sau khi khởi động máy chủ cục bộ, mở trình duyệt tại `http://localhost:8000/ex24/` (thay `ex24` bằng `ex01`–`ex24` để xem từng bài).

| Bài | Nội dung | Mã nguồn |
| --- | --- | --- |
| 01–05 | [ex01](ex01/index.html) Thơ Bốn mùa · [ex02](ex02/index.html) Hành trình Trung Hoa · [ex03](ex03/index.html) Vịnh Hạ Long · [ex04](ex04/index.html) Đà Nẵng · [ex05](ex05/index.html) Hoa tươi Nhân Ái | `ex01`–`ex05` |
| 06–10 | [ex06](ex06/index.html) Món ngon Hà Nội · [ex07](ex07/index.html) Double Rich · [ex08](ex08/index.html) Cổng thông tin · [ex09](ex09/index.html) Hồ sơ cá nhân · [ex10](ex10/index.html) Form liên hệ | `ex06`–`ex10` |
| 11–15 | [ex11](ex11/index.html) Thư viện ảnh · [ex12](ex12/index.html) Lịch tờ · [ex13](ex13/index.html) Đồng hồ số · [ex14](ex14/index.html) 6 kỳ quan VN · [ex15](ex15/index.html) Máy tính | `ex11`–`ex15` |
| 16–19 | [ex16](ex16/index.html) To-do List · [ex17](ex17/index.html) Form Validation · [ex18](ex18/index.html) Bông điên điển · [ex19](ex19/index.html) Mũi Né | `ex16`–`ex19` |
| 20 | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter | [ex20/index.html](ex20/index.html) |
| 21 | Bố cục cổng thông tin 4 vùng với CSS Grid Areas | [ex21/index.html](ex21/index.html) |
| 22 | Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS | [ex22/index.html](ex22/index.html) |
| 23 | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom | [ex23/index.html](ex23/index.html) |
| 24 | Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) | [ex24/index.html](ex24/index.html) |

## Ảnh chụp demo & Thông số thiết kế (Bài 20–24)

| Bài | Thông số kỹ thuật & Kiểm tra QA |
| --- | --- |
| **ex20** | Khung `.khung-anh` `#1c2226` bo `12px`, 13 hiệu ứng CSS3 + SVG filter `#song`, nút active `#0d6efd`, chữ vàng *Special For You*, Responsive `768px/560px` |
| **ex21** | CSS Grid Areas `"banner banner banner" "menu main qc"`, menu `200px` `#C62828→#8E0000`, submenu `#FFE082`, cột QC `160px`, Responsive `900px/640px` |
| **ex22** | CSS Variables `:root` + `body.toi` (Sáng `#ffffff/#0f172a/#2563eb`, Tối `#0f172a/#e2e8f0/#60a5fa`), công tắc JS + `localStorage`, `transition` mượt |
| **ex23** | Lưới 3 cột, `.o-anh` bo `12px`, ảnh cao `180px` (`object-fit: cover`), Hover Zoom `scale(1.12)`, lớp phủ `.lop-phu` gradient, Responsive `768px/520px` |
| **ex24** | CSS thuần (không Bootstrap), lưới 3 cột bằng chiều cao (`flex: 1`), gói Pro `.plan.hot` (`Bootstrap 6`) viền `2px solid #4f46e5`, `translateY(-10px)`, `≤768px` về 1 cột |

### Bài 20 — Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter
![Demo Bài 20](docs/demos/ex20.png)

### Bài 21 — Bố cục cổng thông tin 4 vùng CSS Grid Areas
![Demo Bài 21](docs/demos/ex21.png)

### Bài 22 — Chuyển đổi giao diện Sáng / Tối (CSS Variables & JS)
![Demo Bài 22](docs/demos/ex22.png)

### Bài 23 — Thư viện ảnh nghệ thuật Hover Zoom
![Demo Bài 23](docs/demos/ex23.png)

### Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp
![Demo Bài 24](docs/demos/ex24.png)
