# Bài tập 36 – Mini game Hứng táo

- **Họ tên:** Nguyễn Hoà Ngọc Nhiên
- **MSSV:** 231A010265
- **Môn:** Lập trình Web cơ bản (INT326)

## Giao diện
- `#game-container`: rộng **500px**, cao **400px**, `border-radius: 16px`, nền sáng (trời xanh nhạt → cỏ), `position: relative`, `overflow: hidden`.
- `#basket`: hình chữ nhật **màu nâu** đan sọc, `position: absolute` ở đáy khung, di chuyển bằng thuộc tính `left`.
- `#apple`: quả táo 🍎, `position: absolute`, rơi bằng cách tăng `top`.
- Thanh thông tin: **Điểm** (`#score`), **Mạng** (`#lives`, bắt đầu 3, kèm biểu tượng trái tim) và nút **Bắt đầu**.
- Hiệu ứng: giỏ nảy khi hứng được táo, khung loé đỏ khi để rơi, chữ "Game Over" phóng to.

## Chức năng JavaScript

### 1. Điều khiển giỏ
- Bắt `keydown` / `keyup` cho `ArrowLeft` và `ArrowRight`, lưu vào object `keys` (đang giữ phím hay không). Vòng lặp di chuyển giỏ mỗi khung hình theo trạng thái phím, nên giữ phím thì giỏ chạy mượt, không bị khựng như khi chỉ dùng `keydown`.
- **Không cho ra khỏi khung:** `basketX = Math.max(0, Math.min(GAME_W - BASKET_W, basketX))`, tức luôn nằm trong khoảng từ 0 đến 500 − chiều rộng giỏ.
- `preventDefault()` khi đang chơi để phím mũi tên không làm cuộn trang.

### 2. Táo rơi tự động
- `resetApple()` đặt `left` ngẫu nhiên: `Math.random() * (500 - kích thước táo)` và `top` ở trên đỉnh.
- Mỗi khung hình `appleY += fallSpeed`.
- Khi `appleY > 400` (chạm đáy mà không được hứng) → `lives - 1`, táo reset lên đỉnh.

### 3. Va chạm (Collision Detection)
Coi táo và giỏ là 2 hình chữ nhật, va chạm khi **chồng lên nhau theo cả 2 trục**:
- Trục ngang: `appleX + size > basketX` và `appleX < basketX + basketWidth`
- Trục dọc: đáy táo `>=` mặt trên giỏ và đỉnh táo `<=` đáy giỏ

Va chạm → **điểm + 1**, `fallSpeed += 0.25` (**rơi nhanh dần**), táo hồi sinh ngẫu nhiên ở đỉnh.

### 4. Vòng lặp game và kết thúc
- Dùng `requestAnimationFrame(gameLoop)` (khoảng 60 lần/giây, mượt hơn `setInterval` và tự tạm dừng khi chuyển tab).
- Khi `lives` về 0 → `gameOver()`: `cancelAnimationFrame()` **dừng vòng lặp**, hiện lớp phủ **"Game Over"** kèm số điểm.
- `startGame()` luôn `cancelAnimationFrame` trước khi chạy, nên bấm "Bắt đầu" nhiều lần cũng không tạo 2 vòng lặp song song.
