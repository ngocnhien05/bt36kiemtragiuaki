# Bài tập 35 – Form đăng ký người dùng

- **Họ tên:** Nguyễn Hoà Ngọc Nhiên
- **MSSV:** 231A010265
- **Môn:** Lập trình Web cơ bản (INT326)

## Mô tả
Form đăng ký gồm: Họ tên, Email, Mật khẩu (ô `type="password"` nên ký tự bị ẩn) và checkbox "Đồng ý điều khoản". JavaScript kiểm tra dữ liệu; nếu hợp lệ thì lưu vào **LocalStorage** và hiện thông báo thành công màu xanh. Form dùng `max-width` + `width: 100%` + media query nên hiển thị tốt trên cả máy tính và điện thoại.

| Trường | Quy tắc kiểm tra |
|---|---|
| Họ tên | Không trống, ít nhất 2 ký tự, không chứa `<` `>` |
| Email | Đúng dạng `ten@tenmien.com` (regex `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`), không trùng email đã đăng ký |
| Mật khẩu | Ít nhất 8 ký tự, có chữ hoa, chữ thường, số (regex `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/`) |
| Điều khoản | Phải được tick |

## Giải thích logic tư duy

### 1. Xử lý sự kiện submit
1. Gắn `addEventListener("submit", ...)` cho form, không dùng `onclick` cho nút → bấm nút hay nhấn **Enter** đều chạy cùng một hàm.
2. Gọi `event.preventDefault()` đầu tiên để trình duyệt **không gửi form và không tải lại trang**, JavaScript tự xử lý.
3. Form có thuộc tính `novalidate` để tắt kiểm tra mặc định của trình duyệt, dùng thông báo lỗi tiếng Việt do mình viết, hiển thị thống nhất trên mọi trình duyệt.
4. Chạy **tất cả** hàm kiểm tra (`checkName`, `checkEmail`, `checkPassword`, `checkAgree`) rồi mới dùng `.every()`, để người dùng thấy hết lỗi một lần thay vì sửa từng lỗi.
5. Ngoài lúc submit, mỗi ô còn được kiểm tra khi người dùng rời ô (sự kiện `blur`) → báo lỗi sớm, viền đỏ/xanh.
6. Trong lúc lưu, nút Đăng ký bị **disable** để tránh bấm nhiều lần tạo dữ liệu trùng; xong thì `form.reset()` và hiện thông báo.

### 2. Bảo mật dữ liệu cục bộ
- **Không lưu mật khẩu gốc.** Mật khẩu được băm bằng **SHA-256** (`crypto.subtle.digest`, API có sẵn của trình duyệt) và chỉ lưu chuỗi băm `passwordHash`. Ai mở DevTools → Application → Local Storage cũng không đọc được mật khẩu thật.
- **Chống XSS:** tên/email người dùng được hiển thị bằng `textContent` chứ không dùng `innerHTML`, nên nhập `<script>` cũng chỉ hiện như chữ. Họ tên còn bị chặn ký tự `<` `>` ngay từ bước kiểm tra.
- **Chuẩn hoá dữ liệu trước khi lưu:** `trim()` bỏ khoảng trắng, email đổi về chữ thường để kiểm tra trùng chính xác; có `maxlength` giới hạn độ dài.
- **Đọc LocalStorage an toàn:** `JSON.parse` đặt trong `try/catch`, nếu dữ liệu bị sửa hỏng thì trả về mảng rỗng thay vì làm lỗi trang.
- **Giới hạn của LocalStorage:** dữ liệu chỉ nằm trên trình duyệt của máy đó, không mã hoá và JavaScript cùng trang đều đọc được. Vì vậy trong thực tế, đăng ký phải gửi lên **server qua HTTPS** và server băm mật khẩu bằng thuật toán có "salt" như bcrypt; bài này dùng LocalStorage chỉ để minh hoạ theo yêu cầu.

## Kiểm tra dữ liệu đã lưu
Mở trang → F12 → tab **Application** → **Local Storage** → khoá `bai35_users`.

## Deploy lên Netlify (Bài 35a)
1. Đưa thư mục này lên GitHub (repo **public**).
2. Vào https://app.netlify.com → **Add new site → Import an existing project → GitHub** → chọn repo.
3. **Build command:** để trống · **Publish directory:** `/`
4. Bấm **Deploy** → nhận link `ten-site.netlify.app`.

**Link:** _(dán link sau khi deploy)_
