// Bài tập 35 - Form đăng ký
// Nguyễn Hoà Ngọc Nhiên - MSSV: 231A010265

const form = document.getElementById("registerForm");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const agree = document.getElementById("agree");
const submitBtn = document.getElementById("submitBtn");
const successBox = document.getElementById("successBox");

const STORAGE_KEY = "bai35_users";

// ===== Các biểu thức kiểm tra =====
// Email: có phần tên, 1 dấu @, tên miền có dấu chấm, không có khoảng trắng
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Mật khẩu: ít nhất 8 ký tự, có chữ thường, chữ hoa và số
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

// Hiện / xoá lỗi cho từng ô (dùng textContent để an toàn)
function setError(input, errorId, msg) {
  document.getElementById(errorId).textContent = msg;
  if (input) {
    input.classList.toggle("invalid", msg !== "");
    input.classList.toggle("valid", msg === "");
  }
  return msg === "";
}

// ===== Hàm kiểm tra từng trường =====
function checkName() {
  const value = fullname.value.trim();
  if (value === "") return setError(fullname, "fullnameError", "Vui lòng nhập họ tên.");
  if (value.length < 2) return setError(fullname, "fullnameError", "Họ tên phải có ít nhất 2 ký tự.");
  if (/[<>]/.test(value)) return setError(fullname, "fullnameError", "Họ tên không được chứa ký tự < hoặc >.");
  return setError(fullname, "fullnameError", "");
}

function checkEmail() {
  const value = email.value.trim();
  if (value === "") return setError(email, "emailError", "Vui lòng nhập email.");
  if (!EMAIL_REGEX.test(value)) return setError(email, "emailError", "Email không hợp lệ (ví dụ: ten@gmail.com).");
  return setError(email, "emailError", "");
}

function checkPassword() {
  const value = password.value;
  if (value === "") return setError(password, "passwordError", "Vui lòng nhập mật khẩu.");
  if (!PASSWORD_REGEX.test(value)) {
    return setError(password, "passwordError", "Mật khẩu cần ít nhất 8 ký tự, có chữ hoa, chữ thường và số.");
  }
  return setError(password, "passwordError", "");
}

function checkAgree() {
  return setError(null, "agreeError", agree.checked ? "" : "Bạn cần đồng ý với điều khoản.");
}

// Kiểm tra ngay khi người dùng rời khỏi ô (blur)
fullname.addEventListener("blur", checkName);
email.addEventListener("blur", checkEmail);
password.addEventListener("blur", checkPassword);
agree.addEventListener("change", checkAgree);

// ===== Mã hoá mật khẩu bằng SHA-256 (KHÔNG lưu mật khẩu gốc) =====
async function hashPassword(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map(function (b) { return b.toString(16).padStart(2, "0"); })
    .join("");
}

// Đọc danh sách người dùng từ LocalStorage (có try/catch phòng dữ liệu hỏng)
function loadUsers() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

// ===== Xử lý sự kiện submit =====
form.addEventListener("submit", async function (event) {
  event.preventDefault(); // chặn trình duyệt gửi form và tải lại trang
  successBox.hidden = true;

  // Gọi tất cả hàm kiểm tra (không dừng ở lỗi đầu tiên để hiện đủ lỗi)
  const ok = [checkName(), checkEmail(), checkPassword(), checkAgree()].every(Boolean);
  if (!ok) return;

  const emailValue = email.value.trim().toLowerCase();
  const users = loadUsers();

  // Không cho đăng ký trùng email
  if (users.some(function (u) { return u.email === emailValue; })) {
    setError(email, "emailError", "Email này đã được đăng ký.");
    return;
  }

  submitBtn.disabled = true; // chống bấm nhiều lần

  try {
    const user = {
      name: fullname.value.trim(),
      email: emailValue,
      passwordHash: await hashPassword(password.value),
      createdAt: new Date().toISOString()
    };

    users.push(user);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));

    // Thông báo thành công - dùng textContent để tên người dùng không bị hiểu là HTML
    successBox.textContent = "🎉 Đăng ký thành công! Chào mừng " + user.name +
      ". Tài khoản " + user.email + " đã được lưu.";
    successBox.hidden = false;

    form.reset();
    [fullname, email, password].forEach(function (i) { i.classList.remove("valid"); });
  } catch (e) {
    successBox.textContent = "Không thể lưu dữ liệu trên trình duyệt này. Vui lòng thử lại.";
    successBox.hidden = false;
  } finally {
    submitBtn.disabled = false;
  }
});
