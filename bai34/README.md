# Bài tập 34 & 35 – Danh sách sản phẩm

- **Họ tên:** Nguyễn Hoà Ngọc Nhiên
- **MSSV:** 231A010265
- **Môn:** Lập trình Web cơ bản (INT326)

## Mô tả
Trang web hiển thị danh sách 8 sản phẩm công nghệ lấy từ một mảng JavaScript, có ô tìm kiếm theo tên (không phân biệt hoa thường, không phân biệt dấu). Nếu không tìm thấy sẽ hiện thông báo lỗi màu đỏ.

| File | Vai trò |
|---|---|
| `index.html` | Cấu trúc trang: header, ô tìm kiếm, vùng thông báo, vùng danh sách |
| `style.css` | Giao diện, dùng **CSS Grid** (`auto-fill, minmax`) + media query để responsive |
| `script.js` | Mảng sản phẩm, hiển thị danh sách, xử lý tìm kiếm |

## Giải thích logic tư duy

### 1. Xử lý input người dùng để tránh lỗi injection
- **Không dùng `innerHTML` để chèn dữ liệu.** Mỗi thẻ sản phẩm được tạo bằng `document.createElement()` và gán nội dung bằng `textContent`. Nếu người dùng gõ `<script>alert(1)</script>` hay `<img src=x onerror=...>`, trình duyệt chỉ hiển thị nó như chữ bình thường, không chạy mã → chống **XSS (HTML/JS injection)**.
- **Thông báo lỗi** có chứa từ khoá người dùng nhập cũng được gán bằng `textContent`, nên an toàn.
- **Không dùng `RegExp` với input**: tìm kiếm bằng `String.includes()` là so sánh chuỗi thuần, nên các ký tự đặc biệt như `( [ * ? \` không làm lỗi chương trình.
- **Giới hạn độ dài**: `maxlength="50"` trên ô input và `.slice(0, 50)` trong JS (phòng trường hợp ai đó sửa HTML).
- **Chuẩn hoá**: `trim()` bỏ khoảng trắng thừa, chuỗi rỗng thì hiện lại toàn bộ sản phẩm.

### 2. Tìm kiếm không phân biệt hoa thường
Cả tên sản phẩm và từ khoá đều đi qua hàm `normalize()`:
`toLowerCase()` → `normalize("NFD")` + xoá dấu → đổi `đ` thành `d` → `trim()`.
Nhờ vậy gõ `TAI NGHE`, `tai nghe` hay `tai nghé` đều ra "Tai nghe Bluetooth Sony".

### 3. Tối ưu tìm kiếm
- **Tính sẵn** tên đã chuẩn hoá (`searchName`) một lần khi tải trang, không phải chuẩn hoá lại mỗi lần gõ.
- **Debounce 300ms**: chỉ lọc khi người dùng ngừng gõ 300ms, tránh lọc và vẽ lại liên tục sau từng phím.
- Dùng `filter()` một vòng duyệt O(n) – đủ nhanh cho danh sách nhỏ, code dễ đọc.

## Cách chạy
Mở file `index.html` bằng trình duyệt (không cần cài gì).

## Bài 35 – Deploy lên Netlify
1. Đưa thư mục này lên GitHub (repo **public**).
2. Vào https://app.netlify.com → **Add new site → Import an existing project** → **GitHub** → chọn repo.
3. **Build command:** để trống · **Publish directory:** `/`
4. Bấm **Deploy** → nhận link dạng `ten-site.netlify.app`.

**Link:** _(dán link sau khi deploy)_
