// Bài tập 34 - Danh sách sản phẩm
// Nguyễn Hoà Ngọc Nhiên - MSSV: 231A010265

// 1. Mảng dữ liệu sản phẩm
const products = [
  { id: 1, name: "Laptop Dell Inspiron 15", category: "Laptop", price: 15990000, icon: "💻" },
  { id: 2, name: "Chuột không dây Logitech", category: "Phụ kiện", price: 350000, icon: "🖱️" },
  { id: 3, name: "Bàn phím cơ Akko", category: "Phụ kiện", price: 1290000, icon: "⌨️" },
  { id: 4, name: "Tai nghe Bluetooth Sony", category: "Âm thanh", price: 2490000, icon: "🎧" },
  { id: 5, name: "Màn hình LG 24 inch", category: "Màn hình", price: 3190000, icon: "🖥️" },
  { id: 6, name: "Loa Bluetooth JBL Go", category: "Âm thanh", price: 890000, icon: "🔊" },
  { id: 7, name: "Ổ cứng SSD Samsung 512GB", category: "Lưu trữ", price: 1150000, icon: "💾" },
  { id: 8, name: "Webcam Logitech C270", category: "Phụ kiện", price: 590000, icon: "📷" }
];

// 2. Hàm chuẩn hoá chuỗi: chữ thường + bỏ dấu tiếng Việt
//    -> "Tai Nghe", "tai nghe", "tai nghé" đều tìm ra cùng kết quả
function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

// 3. Tính sẵn tên đã chuẩn hoá MỘT LẦN (tối ưu: không phải chuẩn hoá lại mỗi lần gõ)
products.forEach(function (p) {
  p.searchName = normalize(p.name);
});

// Lấy các phần tử HTML
const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");
const resultInfo = document.getElementById("resultInfo");

// Định dạng giá tiền kiểu Việt Nam
function formatPrice(price) {
  return price.toLocaleString("vi-VN") + " ₫";
}

// 4. Hiển thị danh sách sản phẩm
//    Dùng createElement + textContent (KHÔNG dùng innerHTML với dữ liệu)
//    -> trình duyệt coi mọi thứ là chữ thường, không chạy được mã độc
function renderProducts(list) {
  productList.innerHTML = ""; // xoá danh sách cũ (chuỗi rỗng, an toàn)

  list.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "card";

    const icon = document.createElement("div");
    icon.className = "icon";
    icon.textContent = p.icon;

    const name = document.createElement("h3");
    name.textContent = p.name;

    const category = document.createElement("p");
    category.className = "category";
    category.textContent = p.category;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatPrice(p.price);

    card.append(icon, name, category, price);
    productList.appendChild(card);
  });
}

// 5. Xử lý tìm kiếm
function handleSearch() {
  // Giới hạn độ dài + chuẩn hoá input người dùng
  const keyword = normalize(searchInput.value.slice(0, 50));

  // Ô tìm kiếm trống -> hiện tất cả
  if (keyword === "") {
    message.classList.add("hidden");
    resultInfo.textContent = "Đang hiển thị tất cả " + products.length + " sản phẩm";
    renderProducts(products);
    return;
  }

  // Dùng includes() (so sánh chuỗi thuần) thay vì RegExp
  // -> người dùng gõ ký tự đặc biệt như ( [ * ? cũng không gây lỗi
  const result = products.filter(function (p) {
    return p.searchName.includes(keyword);
  });

  if (result.length === 0) {
    // Không tìm thấy -> hiển thị thông báo lỗi
    // textContent để từ khoá người dùng nhập chỉ hiện ra dưới dạng chữ
    message.textContent = 'Không tìm thấy sản phẩm nào có tên chứa "' + searchInput.value.trim() + '". Vui lòng thử từ khoá khác!';
    message.classList.remove("hidden");
    resultInfo.textContent = "";
  } else {
    message.classList.add("hidden");
    resultInfo.textContent = "Tìm thấy " + result.length + " sản phẩm";
  }

  renderProducts(result);
}

// 6. Debounce: chỉ tìm khi người dùng ngừng gõ 300ms
//    -> tránh lọc lại liên tục sau từng phím bấm
let timer;
searchInput.addEventListener("input", function () {
  clearTimeout(timer);
  timer = setTimeout(handleSearch, 300);
});

// Hiển thị lần đầu khi mở trang
handleSearch();
