// Bài tập 35a - Game lật thẻ tìm cặp
// Nguyễn Hoà Ngọc Nhiên - MSSV: 231A010265

// 8 biểu tượng trái cây -> nhân đôi thành 8 cặp (16 thẻ)
const ICONS = ["🍎", "🍌", "🍇", "🍉", "🍓", "🍍", "🥝", "🍒"];
const TOTAL_PAIRS = ICONS.length;

const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
const pairsEl = document.getElementById("pairs");
const btnRestart = document.getElementById("btnRestart");
const winModal = document.getElementById("winModal");
const finalMoves = document.getElementById("finalMoves");
const btnPlayAgain = document.getElementById("btnPlayAgain");

let firstCard = null;    // thẻ lật thứ nhất
let secondCard = null;   // thẻ lật thứ hai
let lockBoard = false;   // khoá bàn khi đang chờ úp lại
let moves = 0;           // số lượt lật (mỗi lần lật 2 thẻ = 1 lượt)
let matchedPairs = 0;
let flipBackTimer = null;

// ===== Trộn mảng bằng thuật toán Fisher–Yates =====
function shuffle(array) {
  const arr = array.slice(); // tạo bản sao, không sửa mảng gốc
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Tạo 1 thẻ bài
function createCard(icon) {
  const card = document.createElement("button");
  card.className = "card";
  card.type = "button";
  card.dataset.icon = icon;
  card.setAttribute("aria-label", "Thẻ úp");

  const inner = document.createElement("div");
  inner.className = "card-inner";

  const back = document.createElement("div");
  back.className = "card-face card-back";
  back.textContent = "?";

  const front = document.createElement("div");
  front.className = "card-face card-front";
  front.textContent = icon;

  inner.append(back, front);
  card.appendChild(inner);
  card.addEventListener("click", function () {
    flipCard(card);
  });
  return card;
}

// ===== Logic lật thẻ =====
function flipCard(card) {
  // Bỏ qua nếu: bàn đang khoá, bấm lại đúng thẻ vừa lật, hoặc thẻ đã khớp
  if (lockBoard) return;
  if (card === firstCard) return;
  if (card.classList.contains("matched")) return;

  card.classList.add("flipped");
  card.setAttribute("aria-label", "Thẻ " + card.dataset.icon);

  if (!firstCard) {
    firstCard = card;   // thẻ đầu tiên -> chờ thẻ thứ 2
    return;
  }

  secondCard = card;    // đã đủ 2 thẻ
  moves++;
  movesEl.textContent = moves;
  checkMatch();
}

function checkMatch() {
  const isMatch = firstCard.dataset.icon === secondCard.dataset.icon;
  if (isMatch) {
    keepOpen();
  } else {
    flipBack();
  }
}

// Giống nhau -> giữ nguyên trạng thái mở
function keepOpen() {
  firstCard.classList.add("matched");
  secondCard.classList.add("matched");
  firstCard.disabled = true;
  secondCard.disabled = true;

  matchedPairs++;
  pairsEl.textContent = matchedPairs;
  resetTurn();

  if (matchedPairs === TOTAL_PAIRS) {
    setTimeout(showWin, 600); // chờ hiệu ứng lật xong rồi hiện bảng
  }
}

// Khác nhau -> khoá bàn, sau 1 giây úp lại
function flipBack() {
  lockBoard = true;
  flipBackTimer = setTimeout(function () {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    firstCard.setAttribute("aria-label", "Thẻ úp");
    secondCard.setAttribute("aria-label", "Thẻ úp");
    resetTurn();
  }, 1000);
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  flipBackTimer = null;
}

// ===== Chiến thắng =====
function showWin() {
  finalMoves.textContent = moves;
  winModal.hidden = false;
  btnPlayAgain.focus();
}

// ===== Bắt đầu / Chơi lại =====
function startGame() {
  clearTimeout(flipBackTimer); // huỷ lần úp thẻ đang chờ (nếu có)
  resetTurn();
  moves = 0;
  matchedPairs = 0;
  movesEl.textContent = "0";
  pairsEl.textContent = "0";
  winModal.hidden = true;

  // Nhân đôi mảng rồi trộn ngẫu nhiên
  const deck = shuffle(ICONS.concat(ICONS));

  const fragment = document.createDocumentFragment();
  deck.forEach(function (icon) {
    fragment.appendChild(createCard(icon));
  });
  board.replaceChildren(fragment);
}

btnRestart.addEventListener("click", startGame);
btnPlayAgain.addEventListener("click", startGame);

startGame();
