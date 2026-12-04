// Bài tập 36 - Mini game Hứng táo
// Nguyễn Hoà Ngọc Nhiên - MSSV: 231A010265

const container = document.getElementById("game-container");
const basket = document.getElementById("basket");
const apple = document.getElementById("apple");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const heartsEl = document.getElementById("hearts");
const btnStart = document.getElementById("btnStart");
const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlayText = document.getElementById("overlayText");

// Kích thước lấy từ CSS
const GAME_W = container.clientWidth;   // 500
const GAME_H = container.clientHeight;  // 400
const BASKET_W = basket.offsetWidth;
const BASKET_H = basket.offsetHeight;
const BASKET_BOTTOM = 8;
const APPLE_SIZE = apple.offsetWidth;

const BASKET_SPEED = 6;      // px mỗi khung hình
const START_SPEED = 2;       // tốc độ rơi ban đầu (px mỗi khung hình)
const SPEED_UP = 0.25;       // mỗi lần hứng được thì rơi nhanh hơn

// Trạng thái game
let score = 0;
let lives = 3;
let basketX = (GAME_W - BASKET_W) / 2;
let appleX = 0;
let appleY = -APPLE_SIZE;
let fallSpeed = START_SPEED;
let running = false;
let loopId = null;           // id của requestAnimationFrame
const keys = { left: false, right: false };

// ===== Điều khiển bằng phím mũi tên =====
document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") keys.left = true;
  if (e.key === "ArrowRight") keys.right = true;
  // Không cho trang cuộn khi chơi
  if (running && (e.key === "ArrowLeft" || e.key === "ArrowRight")) e.preventDefault();
});

document.addEventListener("keyup", function (e) {
  if (e.key === "ArrowLeft") keys.left = false;
  if (e.key === "ArrowRight") keys.right = false;
});

// ===== Các hàm phụ =====
function updateInfo() {
  scoreEl.textContent = score;
  livesEl.textContent = lives;
  heartsEl.textContent = "❤️".repeat(lives) + "🤍".repeat(3 - lives);
}

function draw() {
  basket.style.left = basketX + "px";
  apple.style.left = appleX + "px";
  apple.style.top = appleY + "px";
}

// Táo xuất hiện lại ở đỉnh, vị trí ngang (left) ngẫu nhiên
function resetApple() {
  appleX = Math.random() * (GAME_W - APPLE_SIZE);
  appleY = -APPLE_SIZE;
}

// Kiểm tra va chạm giữa 2 hình chữ nhật (táo và giỏ)
function isColliding() {
  const basketTop = GAME_H - BASKET_BOTTOM - BASKET_H;
  const appleBottom = appleY + APPLE_SIZE;

  const overlapY = appleBottom >= basketTop && appleY <= basketTop + BASKET_H;
  const overlapX = appleX + APPLE_SIZE > basketX && appleX < basketX + BASKET_W;
  return overlapX && overlapY;
}

function playEffect(element, className) {
  element.classList.remove(className);
  void element.offsetWidth; // ép trình duyệt chạy lại animation
  element.classList.add(className);
}

// ===== Vòng lặp game =====
function gameLoop() {
  // 1. Di chuyển giỏ, giới hạn trong khung
  if (keys.left) basketX -= BASKET_SPEED;
  if (keys.right) basketX += BASKET_SPEED;
  basketX = Math.max(0, Math.min(GAME_W - BASKET_W, basketX));

  // 2. Táo rơi xuống
  appleY += fallSpeed;

  // 3. Hứng được táo
  if (isColliding()) {
    score++;
    fallSpeed += SPEED_UP;   // tăng tốc nhẹ
    updateInfo();
    playEffect(basket, "catch");
    resetApple();
  }
  // 4. Táo chạm đáy mà không hứng được
  else if (appleY > GAME_H) {
    lives--;
    updateInfo();
    playEffect(container, "miss");
    if (lives <= 0) {
      gameOver();
      return; // dừng, không gọi khung hình tiếp theo
    }
    resetApple();
  }

  draw();
  loopId = requestAnimationFrame(gameLoop);
}

// ===== Bắt đầu / kết thúc =====
function startGame() {
  cancelAnimationFrame(loopId); // chắc chắn không có 2 vòng lặp cùng chạy
  score = 0;
  lives = 3;
  fallSpeed = START_SPEED;
  basketX = (GAME_W - BASKET_W) / 2;
  resetApple();
  updateInfo();
  draw();

  overlay.hidden = true;
  overlay.classList.remove("game-over");
  btnStart.textContent = "Chơi lại";
  btnStart.blur(); // bỏ focus để phím Space/Enter không bấm lại nút
  running = true;
  loopId = requestAnimationFrame(gameLoop);
}

function gameOver() {
  running = false;
  cancelAnimationFrame(loopId);
  loopId = null;

  overlayTitle.textContent = "Game Over";
  overlayText.textContent = "Bạn hứng được " + score + " quả táo. Bấm \"Chơi lại\" để thử lần nữa!";
  overlay.classList.add("game-over");
  overlay.hidden = false;
}

btnStart.addEventListener("click", startGame);

updateInfo();
draw();
