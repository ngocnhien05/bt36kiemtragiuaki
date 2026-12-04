# Bài tập 35b – Đồng hồ đếm ngược

- **Họ tên:** Nguyễn Hoà Ngọc Nhiên
- **MSSV:** 231A010265
- **Môn:** Lập trình Web cơ bản (INT326)

## Mô tả
Đồng hồ đếm ngược **10 phút**, hiển thị dạng **MM:SS**, có 3 nút: Bắt đầu / Tạm dừng / Đặt lại.
- JavaScript dùng `setInterval` để cập nhật thời gian thực.
- Khi còn **dưới 1 phút**: số chuyển đỏ và có animation nhấp nháy phóng to (`@keyframes pulse`), nền thẻ chuyển hồng.
- Khi **hết giờ**: hiện **modal** "Hết thời gian!" (có hiệu ứng bật lên, chuông lắc), đóng bằng nút Đóng, bấm ra ngoài hoặc phím Esc.
- Thời gian còn lại cũng hiện trên tiêu đề tab trình duyệt.

## Giải thích logic tư duy

### 1. Xử lý interval để tránh memory leak
- **Chỉ có 1 interval tại một thời điểm.** ID của interval lưu trong biến `intervalId`. Hàm `start()` kiểm tra `if (intervalId !== null) return;` nên bấm "Bắt đầu" nhiều lần cũng không tạo thêm interval chạy song song (lỗi hay gặp làm đồng hồ chạy nhanh gấp đôi và tốn bộ nhớ).
- **Luôn dọn interval** bằng hàm `stopInterval()`: gọi `clearInterval(intervalId)` rồi gán `intervalId = null`. Hàm này được gọi ở mọi chỗ dừng: tạm dừng, đặt lại, hết giờ, và khi rời trang (sự kiện `pagehide`).
- **Không đếm bằng cách trừ 1 mỗi giây.** Lúc bắt đầu, lưu mốc `endTime = now() + remaining * 1000`; mỗi lần `tick()` tính lại `remaining = ceil((endTime - now()) / 1000)`. `setInterval` không chính xác tuyệt đối và bị trình duyệt làm chậm khi tab bị ẩn, nhưng vì luôn tính từ mốc kết thúc nên đồng hồ **không bị lệch**. Khi quay lại tab (`visibilitychange`) thì cập nhật ngay.
- Interval chạy mỗi 250ms để con số đổi đúng lúc, mỗi lần chỉ làm phép trừ và gán `textContent` nên rất nhẹ.

### 2. Tích hợp với Domain/Hosting – đồng bộ thời gian server
- Giờ trên máy người dùng có thể sai. Khi trang đã deploy (Netlify / GitHub Pages), hàm `syncServerTime()` gửi một request `HEAD` tới chính trang đó và đọc header **`Date`** mà server trả về.
- Tính độ lệch: `serverOffset = (giờ server + nửa thời gian request) - giờ máy`. Hàm `now()` trả về `Date.now() + serverOffset`, nên mọi phép tính đều theo giờ server.
- Nếu người dùng bấm Bắt đầu trước khi đồng bộ xong, mốc `endTime` được dời theo độ lệch mới, đồng hồ không bị nhảy sai.
- Request `HEAD` không tải lại nội dung trang, `cache: "no-store"` để luôn lấy giờ mới. Cùng tên miền nên không bị lỗi CORS.
- Mở file trực tiếp trên máy (`file://`) hoặc request lỗi thì dùng giờ máy (`serverOffset = 0`), trang vẫn chạy bình thường.
- Dòng chữ nhỏ cuối thẻ cho biết đã đồng bộ và lệch bao nhiêu giây.

## Deploy lên Netlify
1. Đưa 4 file lên một repo GitHub **public**.
2. Vào https://app.netlify.com → **Add new site → Import an existing project → GitHub** → chọn repo.
3. **Build command:** để trống · **Publish directory:** `/`
4. Bấm **Deploy** → nhận link `ten-site.netlify.app`.

**Link:** _(dán link sau khi deploy)_
