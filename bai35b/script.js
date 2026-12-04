// Bài tập 35b - Đồng hồ đếm ngược 10 phút
// Nguyễn Hoà Ngọc Nhiên - MSSV: 231A010265

const TOTAL_SECONDS = 10 * 60; // 10 phút
const WARNING_SECONDS = 60;    // dưới 1 phút thì bật animation

const timeDisplay = document.getElementById("timeDisplay");
const statusText = document.getElementById("statusText");
const timerCard = document.getElementById("timerCard");
const btnStart = document.getElementById("btnStart");
const btnPause = document.getElementById("btnPause");
const btnReset = document.getElementById("btnReset");
const modal = document.getElementById("modal");
const btnClose = document.getElementById("btnClose");
const syncInfo = document.getElementById("syncInfo");

let intervalId = null;            // CHỈ lưu 1 interval duy nhất
let endTime = 0;                  // thời điểm kết thúc (mili giây)
let remaining = TOTAL_SECONDS;    // số giây còn lại
let serverOffset = 0;             // chênh lệch giờ server - giờ máy (ms)

// Giờ hiện tại đã hiệu chỉnh theo server
function now() {
  return Date.now() + serverOffset;
}

// Đổi số giây thành dạng MM:SS
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

// Cập nhật giao diện
function render() {
  timeDisplay.textContent = formatTime(remaining);
  document.title = formatTime(remaining) + " - Đồng hồ đếm ngược";
  timerCard.classList.toggle("warning", remaining > 0 && remaining < WARNING_SECONDS);
}

// Dừng interval: luôn clearInterval và gán lại null
function stopInterval() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

// Hàm chạy mỗi lần interval gọi
function tick() {
  // Tính lại từ thời điểm kết thúc -> không bị lệch dù tab bị chậm
  remaining = Math.max(0, Math.ceil((endTime - now()) / 1000));
  render();

  if (remaining === 0) {
    stopInterval();
    finish();
  }
}

function start() {
  if (intervalId !== null || remaining === 0) return; // đang chạy rồi thì không tạo thêm

  endTime = now() + remaining * 1000;
  intervalId = setInterval(tick, 250); // 250ms để số giây đổi đúng lúc
  tick();

  btnStart.disabled = true;
  btnPause.disabled = false;
  statusText.textContent = "Đang đếm ngược...";
}

function pause() {
  if (intervalId === null) return;
  stopInterval();
  remaining = Math.max(0, Math.ceil((endTime - now()) / 1000));
  render();

  btnStart.disabled = false;
  btnStart.textContent = "Tiếp tục";
  btnPause.disabled = true;
  statusText.textContent = "Đã tạm dừng";
}

function reset() {
  stopInterval();
  remaining = TOTAL_SECONDS;
  render();

  btnStart.disabled = false;
  btnStart.textContent = "Bắt đầu";
  btnPause.disabled = true;
  statusText.textContent = 'Nhấn "Bắt đầu" để đếm ngược 10 phút';
  closeModal();
}

// Hết giờ -> hiện modal
function finish() {
  btnStart.disabled = true;
  btnPause.disabled = true;
  statusText.textContent = "Hết giờ!";
  modal.hidden = false;
  btnClose.focus();
}

function closeModal() {
  modal.hidden = true;
}

btnStart.addEventListener("click", start);
btnPause.addEventListener("click", pause);
btnReset.addEventListener("click", reset);
btnClose.addEventListener("click", closeModal);
// Bấm ra ngoài hoặc nhấn Esc để đóng modal
modal.addEventListener("click", function (e) {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// Khi quay lại tab, cập nhật ngay (trình duyệt làm chậm interval ở tab ẩn)
document.addEventListener("visibilitychange", function () {
  if (!document.hidden && intervalId !== null) tick();
});

// Rời trang -> dọn interval, tránh rò rỉ bộ nhớ
window.addEventListener("pagehide", stopInterval);

// ===== Đồng bộ thời gian với server (khi đã deploy lên hosting) =====
// Đọc header "Date" mà server (Netlify / GitHub Pages) trả về
async function syncServerTime() {
  if (location.protocol === "file:") {
    syncInfo.textContent = "Đang chạy trên máy: dùng giờ của máy tính.";
    return;
  }
  try {
    const t0 = Date.now();
    const res = await fetch(location.href, { method: "HEAD", cache: "no-store" });
    const t1 = Date.now();
    const serverDate = res.headers.get("Date");
    if (!serverDate) throw new Error("Không có header Date");

    // Giờ server lúc nhận phản hồi ≈ giờ trong header + nửa thời gian đi về
    const serverTime = new Date(serverDate).getTime() + (t1 - t0) / 2;
    const oldOffset = serverOffset;
    serverOffset = serverTime - t1;
    // Nếu người dùng đã bấm Bắt đầu trước khi đồng bộ xong thì dời mốc kết thúc theo
    if (intervalId !== null) endTime += serverOffset - oldOffset;

    const diff = Math.round(serverOffset / 1000);
    syncInfo.textContent = "Đã đồng bộ giờ với server (lệch " + diff + " giây so với máy).";
  } catch (err) {
    serverOffset = 0;
    syncInfo.textContent = "Không đồng bộ được với server, dùng giờ của máy.";
  }
}

render();
syncServerTime();
