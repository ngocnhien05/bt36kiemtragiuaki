# Bài tập 35a – Game lật thẻ tìm cặp hình giống nhau

- **Họ tên:** Nguyễn Hoà Ngọc Nhiên
- **MSSV:** 231A010265
- **Môn:** Lập trình Web cơ bản (INT326)
- **Link Netlify:** _(dán link sau khi deploy)_

## Giao diện
- **Lưới 4×4 bằng CSS Grid** (`grid-template-columns: repeat(4, 1fr)`): 8 cặp trái cây, tổng cộng 16 thẻ. Thẻ vuông nhờ `aspect-ratio: 1/1`, tự co giãn theo màn hình.
- Thanh thông tin hiển thị **Số lượt lật**, **Cặp đã tìm** và nút **Chơi lại**.
- **Hiệu ứng lật 3D:**
  - `.card` có `perspective: 800px` tạo chiều sâu.
  - `.card-inner` có `transform-style: preserve-3d` và `transition: transform 0.5s`.
  - Hai mặt `.card-back` (úp) và `.card-front` (ngửa) chồng lên nhau, dùng `backface-visibility: hidden`; mặt ngửa xoay sẵn `rotateY(180deg)`.
  - Khi thẻ có class `flipped` → `.card-inner` xoay `rotateY(180deg)`, mặt ngửa hiện ra.
- Cặp đã khớp có viền xanh và hiệu ứng nảy; chiến thắng hiện bảng chúc mừng phóng to.

## Chức năng JavaScript

### 1. Trộn ngẫu nhiên (Shuffle)
- Mảng `ICONS` có 8 trái cây, nhân đôi bằng `ICONS.concat(ICONS)` thành 16 phần tử.
- Trộn bằng thuật toán **Fisher–Yates**: duyệt từ cuối mảng, đổi chỗ mỗi phần tử với một vị trí ngẫu nhiên phía trước. Mọi cách sắp xếp có xác suất như nhau (cách `sort(() => Math.random() - 0.5)` thì bị lệch).
- Mỗi lần gọi `startGame()` (mở trang, bấm Chơi lại) đều trộn lại.

### 2. Logic lật thẻ
- Hai biến `firstCard`, `secondCard` lưu 2 thẻ đang lật → **tối đa 2 thẻ**.
- Biến `lockBoard = true` trong 1 giây chờ úp lại → không cho lật thẻ thứ 3.
- Bỏ qua click nếu bấm lại đúng thẻ vừa lật hoặc thẻ đã khớp (tránh tự ghép thẻ với chính nó).
- So sánh `dataset.icon`:
  - **Giống nhau** → thêm class `matched`, giữ thẻ mở, `disabled` không cho bấm nữa.
  - **Khác nhau** → `setTimeout(..., 1000)` bỏ class `flipped`, **sau 1 giây tự úp lại**.
- Mỗi lần lật đủ 2 thẻ tính là **1 lượt**.

### 3. Điều kiện chiến thắng
- Đếm `matchedPairs`; khi bằng 8 (`TOTAL_PAIRS`) → hiện **bảng chúc mừng** kèm **số lượt lật** (chờ 0,6 giây cho hiệu ứng lật xong).
- Nút "Chơi ván mới" / "Chơi lại" gọi `startGame()`: `clearTimeout` lần úp thẻ đang chờ, đặt lại bộ đếm, trộn và vẽ lại bàn.

### An toàn
- Thẻ được tạo bằng `createElement` + `textContent`, không dùng `innerHTML`.
- Thẻ là thẻ `<button>` nên dùng được bàn phím (Tab + Enter).

## Deploy lên Netlify
1. Đưa 4 file lên một repo GitHub **public**.
2. https://app.netlify.com → **Add new site → Import an existing project → GitHub** → chọn repo.
3. **Build command:** để trống · **Publish directory:** `/`
4. **Deploy** → nhận link `ten-site.netlify.app`.
